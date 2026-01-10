import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBlogPostSchema } from "@shared/schema";
import { z } from "zod";
import { setupAuth } from "./auth";

function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
}

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);

  // Work Routes
  app.get("/api/work", async (req, res) => {
    try {
      const work = await storage.getAllWork();
      res.json(work);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch work items" });
    }
  });

  app.post("/api/work", isAuthenticated, async (req, res) => {
    try {
      const work = await storage.createWork(req.body);
      res.status(201).json(work);
    } catch (error) {
      res.status(400).json({ message: "Failed to create work item" });
    }
  });

  app.put("/api/work/:id", isAuthenticated, async (req, res) => {
    try {
      const work = await storage.updateWork(req.params.id, req.body);
      if (!work) return res.status(404).json({ message: "Work items not found" });
      res.json(work);
    } catch (error) {
      res.status(400).json({ message: "Failed to update work item" });
    }
  });

  app.delete("/api/work/:id", isAuthenticated, async (req, res) => {
    try {
      const success = await storage.deleteWork(req.params.id);
      if (!success) return res.status(404).json({ message: "Work item not found" });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete work item" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);

      // Here you would typically send an email notification
      // For now, we'll just return success
      res.json({
        success: true,
        message: "Thank you for your message! I'll get back to you soon.",
        contactId: contact.id
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error"
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch contacts"
      });
    }
  });

  // Blog routes
  app.get('/api/blog', async (req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      res.status(500).json({ error: 'Failed to fetch blog posts' });
    }
  });

  app.get('/api/blog/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);

      if (!post || !post.published) {
        return res.status(404).json({ error: 'Blog post not found' });
      }

      res.json(post);
    } catch (error) {
      console.error('Error fetching blog post:', error);
      res.status(500).json({ error: 'Failed to fetch blog post' });
    }
  });

  app.post('/api/blog', async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      console.error('Error creating blog post:', error);
      res.status(400).json({ error: 'Failed to create blog post' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
