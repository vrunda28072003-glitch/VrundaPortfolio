
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, Edit, LogOut } from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useLocation } from "wouter";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

interface Project {
    title: string;
    type: 'video' | 'article' | 'folder' | 'document' | 'text';
    thumbnail?: string;
    videoUrl?: string;
    articleUrl?: string;
    driveUrl?: string;
    publication?: string;
}

interface WorkCategory {
    _id: string;
    title: string;
    description: string;
    projects: Project[];
    order?: number;
}

// Schema for Work Item
const projectSchema = z.object({
    title: z.string().min(1, "Title is required"),
    type: z.enum(["video", "article", "folder", "document", "text"]),
    thumbnail: z.string().optional(),
    videoUrl: z.string().optional(),
    articleUrl: z.string().optional(),
    driveUrl: z.string().optional(),
    publication: z.string().optional(),
});

const workSchema = z.object({
    title: z.string().min(1, "Category Title is required"),
    description: z.string().min(1, "Description is required"),
    projects: z.array(projectSchema),
    order: z.string().transform((v) => parseInt(v, 10)).or(z.number()).optional(),
});

type WorkFormValues = z.infer<typeof workSchema>;

export default function AdminDashboard() {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    const [, setLocation] = useLocation();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const { data: workItems, isLoading } = useQuery<WorkCategory[]>({
        queryKey: ["/api/work"],
    });

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await apiRequest("POST", "/api/logout");
        },
        onSuccess: () => {
            setLocation("/admin/login");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await apiRequest("DELETE", `/api/work/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/work"] });
            toast({ title: "Deleted successfully" });
        },
        onError: (error: Error) => {
            toast({ title: "Failed to delete", description: error.message, variant: "destructive" });
        },
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="text-gray-500">Manage your work portfolio</p>
                    </div>
                    <Button variant="outline" onClick={() => logoutMutation.mutate()}>
                        <LogOut className="mr-2 h-4 w-4" /> Logout
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="border-dashed flex items-center justify-center min-h-[200px] cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => {
                            setEditingId(null);
                            setIsDialogOpen(true);
                        }}>
                        <div className="text-center">
                            <Plus className="mx-auto h-8 w-8 text-gray-400" />
                            <span className="mt-2 block text-sm font-medium text-gray-900">
                                Add New Category
                            </span>
                        </div>
                    </Card>

                    {workItems?.map((work) => (
                        <Card key={work._id} className="relative group">
                            <CardHeader>
                                <CardTitle className="pr-12">{work.title}</CardTitle>
                                <CardDescription className="line-clamp-2">
                                    {work.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between items-center mb-4">
                                    <Badge variant="secondary">{work.projects.length} Projects</Badge>
                                    <span className="text-xs text-muted-foreground">Order: {work.order || 0}</span>
                                </div>

                                <Accordion type="single" collapsible className="mb-4">
                                    <AccordionItem value="projects">
                                        <AccordionTrigger>View Projects</AccordionTrigger>
                                        <AccordionContent>
                                            <ul className="space-y-2">
                                                {work.projects.map((p, i) => (
                                                    <li key={i} className="text-sm border-b pb-1 last:border-0">
                                                        <span className="font-semibold">{p.title}</span> <span className="text-gray-500 text-xs">({p.type})</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>

                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="w-full" onClick={() => {
                                        setEditingId(work._id);
                                        setIsDialogOpen(true);
                                    }}>
                                        <Edit className="h-4 w-4 mr-1" /> Edit
                                    </Button>
                                    <Button variant="destructive" size="sm" onClick={() => {
                                        if (confirm("Are you sure you want to delete this category?")) {
                                            deleteMutation.mutate(work._id);
                                        }
                                    }}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>
                                {editingId ? "Edit Category" : "Add New Category"}
                            </DialogTitle>
                        </DialogHeader>
                        <WorkForm
                            id={editingId}
                            initialData={workItems?.find((w) => w._id === editingId)}
                            onSuccess={() => setIsDialogOpen(false)}
                        />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}

function WorkForm({ id, initialData, onSuccess }: { id: string | null, initialData?: any, onSuccess: () => void }) {
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const form = useForm<WorkFormValues>({
        resolver: zodResolver(workSchema),
        defaultValues: initialData || {
            title: "",
            description: "",
            projects: [],
            order: 0,
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "projects",
    });

    const mutation = useMutation({
        mutationFn: async (data: WorkFormValues) => {
            if (id) {
                const res = await apiRequest("PUT", `/api/work/${id}`, data);
                return await res.json();
            } else {
                const res = await apiRequest("POST", "/api/work", data);
                return await res.json();
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/work"] });
            toast({ title: "Saved successfully" });
            onSuccess();
        },
        onError: (error: Error) => {
            toast({ title: "Failed to save", description: error.message, variant: "destructive" });
        },
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Category Title</FormLabel>
                                <FormControl>
                                    <Input {...field} placeholder="e.g. SHORT FILM" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="order"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Order Priority</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} placeholder="0" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea {...field} placeholder="Category description..." />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Projects</h3>
                        <Button type="button" variant="outline" size="sm" onClick={() => append({ title: "", type: "video" })}>
                            <Plus className="h-4 w-4 mr-2" /> Add Project
                        </Button>
                    </div>

                    {fields.map((field, index) => (
                        <Card key={field.id} className="p-4 border-l-4 border-l-primary">
                            <div className="flex justify-between mb-4 items-center">
                                <h4 className="font-bold text-lg">Project #{index + 1}</h4>
                                <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.title`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Title</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.type`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Type</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="video">Video (YouTube)</SelectItem>
                                                    <SelectItem value="article">Article (Link)</SelectItem>
                                                    <SelectItem value="folder">Folder (Drive)</SelectItem>
                                                    <SelectItem value="document">Document (Drive)</SelectItem>
                                                    <SelectItem value="text">Text Only</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="col-span-1 md:col-span-2">
                                    <FormField
                                        control={form.control}
                                        name={`projects.${index}.thumbnail`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Thumbnail URL (Optional)</FormLabel>
                                                <FormControl>
                                                    <Input {...field} placeholder="https://..." />
                                                </FormControl>
                                                <CardDescription>
                                                    Use a full URL or /assets/filename.jpg for local images.
                                                </CardDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.videoUrl`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Video URL</FormLabel>
                                            <FormControl>
                                                <Input {...field} placeholder="https://youtube.com/..." />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.articleUrl`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Article URL</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.driveUrl`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Drive URL</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`projects.${index}.publication`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Publication Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="flex justify-end gap-2 sticky bottom-4">
                    <Button type="submit" disabled={mutation.isPending} size="lg">
                        {mutation.isPending ? "Saving..." : "Save Category"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
