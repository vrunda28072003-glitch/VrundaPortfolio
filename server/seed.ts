
import mongoose from "mongoose";
import { Work } from "./models/Work";
import { Admin } from "./models/Admin";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI must be set");
    process.exit(1);
}

// Maps of asset names to their likely served URLs
// Based on the imports in original work.tsx
const assets = {
    nightShiftPoster: "/assets/poster_1753948710814.jpeg",
    writingImage1: "/assets/IMG-20250730-WA0181_1753946886344.jpg",
    writingImage2: "/assets/IMG-20250730-WA0183_1753946886349.jpg",
    writingImage3: "/assets/IMG-20250730-WA0185_1753946886350.jpg",
    keepItInMindImage: "/assets/WhatsApp Image 2025-07-31 at 18.58.48_efd197d1_1753968750819.jpg",
    surrealHandImage: "/assets/WhatsApp Image 2025-07-31 at 18.58.50_7aac5522_1753968750882.jpg",
    artComfortImage: "/assets/WhatsApp Image 2025-07-31 at 18.58.49_0f453904_1753968750897.jpg"
};

const workCategories = [
    {
        title: "SHORT FILM",
        description: "\"The Night Shift\" was a group collaboration for a college project. I wrote the script and co-directed the film with my peers. Neo-noir was the allotted genre and we hoped to do justice to it.",
        order: 1,
        projects: [
            {
                title: "The Night Shift",
                videoUrl: "https://youtu.be/mfqwNWA2X1A?si=oLHD2mGSp8sm07i7",
                thumbnail: assets.nightShiftPoster,
                type: "video"
            }
        ]
    },
    {
        title: "YOUTUBE SCRIPTS FOR KOTAK 811",
        description: "During my tenure as a Copywriting Trainee at Schbang, I had the opportunity to work on various projects, including creating content for Kotak 811. I was responsible for writing scripts for several of their campaigns. This experience allowed me to develop my scriptwriting skills and contribute to impactful brand storytelling.",
        order: 2,
        projects: [
            {
                title: "Kotak 811 Campaign Script 1",
                videoUrl: "https://youtu.be/CY3zOtCc7ls?si=HBOcuirosm20prg2",
                thumbnail: "https://img.youtube.com/vi/CY3zOtCc7ls/maxresdefault.jpg",
                type: "video"
            },
            {
                title: "Kotak 811 Campaign Script 2",
                videoUrl: "https://youtu.be/t-p6X6FNwQQ?si=Arf1OLr3OywQRdzD",
                thumbnail: "https://img.youtube.com/vi/t-p6X6FNwQQ/maxresdefault.jpg",
                type: "video"
            },
            {
                title: "Kotak 811 Campaign Script 3",
                videoUrl: "https://youtu.be/wvrjm0n_j7w?si=3NBuDPSelghjXWkr",
                thumbnail: "https://img.youtube.com/vi/wvrjm0n_j7w/maxresdefault.jpg",
                type: "video"
            }
        ]
    },
    {
        title: "STORIES FOR THE SOUL (FIRST DRAFTS)",
        description: "Hum mein kayi kahaniya chhipi hai. Kuch humara hissa hai aur kuch ka hum banna chahte hai. In kahaniyo ke bal, maine bhi likhi hai kuch.",
        order: 3,
        projects: [
            {
                title: "Stories Collection",
                driveUrl: "https://drive.google.com/drive/folders/1OpjFq_AV2F10rdPImYyaqbcYiLoVq-H_?usp=sharing",
                type: "folder",
                thumbnail: assets.writingImage1
            }
        ]
    },
    {
        title: "SCRIPTWRITING",
        description: "Visual storytelling through scripts for various media formats and digital content.",
        order: 4,
        projects: [
            {
                title: "AD Script for Macbook Pro",
                driveUrl: "https://drive.google.com/file/d/1sYMvXaoEqE-MfPKjkmuI9TrzFvfXoTYm/view?usp=sharing",
                type: "document",
                thumbnail: assets.writingImage2
            }
        ]
    },
    {
        title: "POETRY",
        description: "This is where it all began for me. My truest reflection often mirrors my writings, and I hope it resonates with you.",
        order: 5,
        projects: [
            {
                title: "Poetry Collection",
                driveUrl: "https://drive.google.com/drive/folders/1iRsRhuj5e1mBbyI1OVWLuYAtqAaRL5K7?usp=sharing",
                type: "folder",
                thumbnail: assets.writingImage3
            }
        ]
    },
    {
        title: "PRESS RELEASE ARTICLES",
        description: "During my writing internship at ARtmeTech, I had the privilege to write two press releases for their esteemed company along with other projects.",
        order: 6,
        projects: [
            {
                title: "AR Advertising: A Bold Bet for Brand Success",
                articleUrl: "https://archive.adgully.com/ar-advertising-a-bold-bet-for-brand-success-nirvi-jain-133036.html",
                thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/AdGully_Logo.png/1200px-AdGully_Logo.png",
                type: "article",
                publication: "AdGully"
            },
            {
                title: "Harnessing the Power of AI: Transforming Marketing Efforts for Success",
                articleUrl: "https://timesofindia.indiatimes.com/blogs/voices/harnessing-the-power-of-ai-transforming-marketing-efforts-for-success/?source=app&frmapp=yes",
                thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/The_Times_of_India.svg/1200px-The_Times_of_India.svg.png",
                type: "article",
                publication: "Times of India"
            }
        ]
    },
    {
        title: "BLOGS AND ARTICLES",
        description: "A collection of blogs, articles and written content showcasing various topics and writing styles.",
        order: 7,
        projects: [
            {
                title: "Article Collection",
                driveUrl: "https://drive.google.com/drive/folders/10Ydad-dmWgJkoMtVFEeTuIIQCSXR-j9k?usp=sharing",
                type: "folder",
                thumbnail: assets.keepItInMindImage
            }
        ]
    },
    {
        title: "MAGAZINE",
        description: "I designed this magazine on InDesign for a third-year college project.",
        order: 8,
        projects: [
            {
                title: "College Magazine Project",
                driveUrl: "https://drive.google.com/drive/folders/1ONICeV1TFp4BXx4cuE4AdXdUaIK6C6QZ?usp=drive_link",
                type: "folder",
                thumbnail: assets.surrealHandImage
            }
        ]
    },
    {
        title: "RADIO PROJECT",
        description: "We made a 15-min radio project in the third-year of our college. I conceptualized the idea, wrote the script and co-hosted the show.",
        order: 9,
        projects: [
            {
                title: "College Radio Show",
                driveUrl: "https://drive.google.com/drive/folders/1K96qYOtl0uJz-zt5EM36Ix-KpJ0vPpdg?usp=sharing",
                type: "folder",
                thumbnail: assets.artComfortImage
            }
        ]
    }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI as string);
        console.log("Connected to MongoDB");

        // Clear existing work items to avoid duplicates
        await Work.deleteMany({});
        console.log("Cleared existing work items");

        // Insert new items
        for (const category of workCategories) {
            await Work.create(category);
            console.log(`Created category: ${category.title}`);
        }

        console.log("Seeding complete!");
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
}

seed();
