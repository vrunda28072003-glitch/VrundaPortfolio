import mongoose, { Schema, Document } from 'mongoose';

export interface IProject {
    title: string;
    type: 'video' | 'article' | 'folder' | 'document' | 'text';
    thumbnail?: string;
    videoUrl?: string;
    articleUrl?: string;
    driveUrl?: string;
    publication?: string; // For articles
}

export interface IWork extends Document {
    title: string;       // Category Title (e.g., "SHORT FILM")
    description: string;
    projects: IProject[];
    order: number;       // For sorting categories
}

const ProjectSchema = new Schema<IProject>({
    title: { type: String, required: true },
    type: {
        type: String,
        enum: ['video', 'article', 'folder', 'document', 'text'],
        required: true
    },
    thumbnail: { type: String },
    videoUrl: { type: String },
    articleUrl: { type: String },
    driveUrl: { type: String },
    publication: { type: String }
}, { _id: false });

const WorkSchema = new Schema<IWork>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    projects: [ProjectSchema],
    order: { type: Number, default: 0 }
}, { timestamps: true });

export const Work = mongoose.model<IWork>('Work', WorkSchema);
