import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import createMemoryStore from "memorystore";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { IAdmin } from "./models/Admin";

const scryptAsync = promisify(scrypt);
const MemoryStore = createMemoryStore(session);

async function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;
    return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
    const [hashed, salt] = stored.split(".");
    const hashedPasswordBuf = Buffer.from(hashed, "hex");
    const suppliedPasswordBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
    return timingSafeEqual(hashedPasswordBuf, suppliedPasswordBuf);
}

export function setupAuth(app: Express) {
    const sessionSettings: session.SessionOptions = {
        secret: process.env.SESSION_SECRET || "vrunda_portfolio_secret_key",
        resave: false,
        saveUninitialized: false,
        store: new MemoryStore({
            checkPeriod: 86400000 // prune expired entries every 24h
        }),
        cookie: {
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            secure: process.env.NODE_ENV === "production"
        }
    };

    app.use(session(sessionSettings));
    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(
        new LocalStrategy(async (username, password, done) => {
            try {
                const admin = await storage.getAdmin(username);
                if (!admin) {
                    // If no admin exists at all, create one? 
                    // Better logic: If it's the very first login ever (no admins in DB), create this user.
                    // Or just predefined. The prompt implies "user will add admin credentials to log in".
                    // This usually refers to a signup or a seed.
                    // For security, I'll log failure. Admin creation should probably be a seed script or a specific route.
                    // Let's check if the Admin collection is empty.
                    const admins = await import("./models/Admin").then(m => m.Admin.countDocuments());
                    if (admins === 0) {
                        const hashedPassword = await hashPassword(password);
                        const newAdmin = await storage.createAdmin(username, hashedPassword);
                        return done(null, newAdmin);
                    }
                    return done(null, false, { message: "Invalid username." });
                }

                const isValid = await comparePasswords(password, admin.passwordHash);
                if (!isValid) {
                    return done(null, false, { message: "Invalid password." });
                }

                return done(null, admin);
            } catch (err) {
                return done(err);
            }
        }),
    );

    passport.serializeUser((user, done) => {
        done(null, (user as any)._id);
    });

    passport.deserializeUser(async (id: string, done) => {
        try {
            // We need to fetch from Admin model directly or via storage if available
            // storage.getAdmin expects username. We need getAdminById in storage.
            // Or just use the model directly here. I'll stick to storage for cleanliness but I need to add getAdminById?
            // Or just query the model since storage is "MongoStorage" and I have access.
            const { Admin } = await import("./models/Admin");
            const admin = await Admin.findById(id);
            done(null, admin);
        } catch (err) {
            done(err);
        }
    });

    app.post("/api/login", passport.authenticate("local"), (req, res) => {
        res.json({ success: true, user: req.user });
    });

    app.post("/api/logout", (req, res, next) => {
        req.logout((err) => {
            if (err) return next(err);
            res.json({ success: true });
        });
    });

    app.get("/api/me", (req, res) => {
        if (req.isAuthenticated()) {
            res.json(req.user);
        } else {
            res.status(401).json({ message: "Unauthorized" });
        }
    });
}
