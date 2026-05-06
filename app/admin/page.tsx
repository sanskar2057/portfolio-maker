"use client";

import { EducationItem, Experience, getPortfolio, ProjectItem, updatePortfolio, type Blog, type PortfolioData } from "@/lib/portfolio";
import { uploadToCloudinary } from "@/lib/cloudinary";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { useRouter } from "next/navigation";
import Image from "next/image";
const RichTextEditor = dynamic(() => import("./rich-text-editor"), {
    ssr: false,
});

type Tab = "profile" | "theme" | "blogs" | "content";

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<Tab>("profile");
    const [form, setForm] = useState<PortfolioData | null>(null);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (!currentUser) {
                router.push("/admin/login");
                return;
            }

            setUser(currentUser);
            setCheckingAuth(false);
        });

        return () => unsubscribe();
    }, [router]);



    useEffect(() => {
        async function load() {
            const data = await getPortfolio();
            setForm(data);
        }

        load();
    }, []);
    if (checkingAuth) {
        return <main className="p-8">Checking authentication...</main>;
    }
    if (!form) {
        return <main className="p-8">Loading CMS...</main>;
    }

    function validate() {
        if (!form) return false;

        const nextErrors: Record<string, string> = {};

        if (!form.name.trim()) nextErrors.name = "Name is required";
        if (!form.role.trim()) nextErrors.role = "Role is required";
        if (!form.email.trim()) nextErrors.email = "Email is required";
        if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            nextErrors.email = "Enter valid email";
        }
        if (!form.secondaryColor.match(/^#[0-9A-Fa-f]{6}$/)) {
            nextErrors.secondaryColor = "Use valid hex color";
        }
        if (!form.phone.trim()) nextErrors.phone = "Phone is required";
        if (!form.primaryColor.match(/^#[0-9A-Fa-f]{6}$/)) {
            nextErrors.primaryColor = "Use valid hex color";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    }

    async function handleSave() {
        if (!form) return;
        if (!validate()) return;

        setSaving(true);
        try {
            await updatePortfolio(form);
            alert("Portfolio updated!");
        } finally {
            setSaving(false);
        }
    }

    async function handleImageUpload(file: File) {
        if (!file.type.startsWith("image/")) {
            setErrors((prev) => ({
                ...prev,
                profileImageUrl: "Only image files are allowed.",
            }));
            return;
        }

        setSaving(true);

        try {
            const url = await uploadToCloudinary(file, "image");

            setForm((prev) =>
                prev
                    ? {
                        ...prev,
                        profileImageUrl: url,
                    }
                    : prev
            );

            setErrors((prev) => ({
                ...prev,
                profileImageUrl: "",
            }));
        } finally {
            setSaving(false);
        }
    }

    async function handleResumeUpload(file: File) {
        const isPdf =
            file.type === "application/pdf" ||
            file.name.toLowerCase().endsWith(".pdf");

        if (!isPdf) {
            setErrors((prev) => ({
                ...prev,
                resumeUrl: "Only PDF files are allowed.",
            }));
            return;
        }

        setSaving(true);

        try {
            const url = await uploadToCloudinary(file, "raw");

            setForm((prev) =>
                prev
                    ? {
                        ...prev,
                        resumeUrl: url,
                    }
                    : prev
            );

            setErrors((prev) => ({
                ...prev,
                resumeUrl: "",
            }));
        } finally {
            setSaving(false);
        }
    }
    function addBlog() {
        const blog: Blog = {
            id: crypto.randomUUID(),
            title: "",
            slug: "",
            category: "",
            content: "",
            published: false,
        };

        setForm((prev) => {
            if (!prev) return prev;

            return {
                ...prev,
                blogs: [...(prev.blogs || []), blog],
            };
        });
    }

    function updateBlog(id: string, data: Partial<Blog>) {
        setForm((prev) => {
            if (!prev) return prev;

            return {
                ...prev,
                blogs: prev.blogs.map((blog) =>
                    blog.id === id ? { ...blog, ...data } : blog
                ),
            };
        });
    }

    function removeBlog(id: string) {
        setForm((prev) => {
            if (!prev) return prev;

            return {
                ...prev,
                blogs: prev.blogs.filter((blog) => blog.id !== id),
            };
        });
    }

    function addExperience() {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: [
                        ...(prev.experiences || []),
                        {
                            id: crypto.randomUUID(),
                            role: "",
                            company: "",
                            date: "",
                            location: "",
                            points: [""],
                        },
                    ],
                }
                : prev
        );
    }

    function updateExperience(id: string, data: Partial<Experience>) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: prev.experiences.map((item) =>
                        item.id === id ? { ...item, ...data } : item
                    ),
                }
                : prev
        );
    }

    function removeExperience(id: string) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: prev.experiences.filter((item) => item.id !== id),
                }
                : prev
        );
    }

    function updateExperiencePoint(id: string, index: number, value: string) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: prev.experiences.map((item) =>
                        item.id === id
                            ? {
                                ...item,
                                points: item.points.map((point, i) =>
                                    i === index ? value : point
                                ),
                            }
                            : item
                    ),
                }
                : prev
        );
    }

    function addExperiencePoint(id: string) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: prev.experiences.map((item) =>
                        item.id === id
                            ? { ...item, points: [...item.points, ""] }
                            : item
                    ),
                }
                : prev
        );
    }

    function removeExperiencePoint(id: string, index: number) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    experiences: prev.experiences.map((item) =>
                        item.id === id
                            ? {
                                ...item,
                                points: item.points.filter((_, i) => i !== index),
                            }
                            : item
                    ),
                }
                : prev
        );
    }

    function addSkill() {
        setForm((prev) =>
            prev ? { ...prev, skills: [...(prev.skills || []), ""] } : prev
        );
    }

    function updateSkill(index: number, value: string) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    skills: prev.skills.map((item, i) => (i === index ? value : item)),
                }
                : prev
        );
    }

    function removeSkill(index: number) {
        setForm((prev) =>
            prev
                ? { ...prev, skills: prev.skills.filter((_, i) => i !== index) }
                : prev
        );
    }

    function addCertification() {
        setForm((prev) =>
            prev
                ? { ...prev, certifications: [...(prev.certifications || []), ""] }
                : prev
        );
    }

    function updateCertification(index: number, value: string) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    certifications: prev.certifications.map((item, i) =>
                        i === index ? value : item
                    ),
                }
                : prev
        );
    }

    function removeCertification(index: number) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    certifications: prev.certifications.filter((_, i) => i !== index),
                }
                : prev
        );
    }

    function addProject() {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    projects: [
                        ...(prev.projects || []),
                        { id: crypto.randomUUID(), title: "", desc: "" },
                    ],
                }
                : prev
        );
    }

    function updateProject(id: string, data: Partial<ProjectItem>) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    projects: prev.projects.map((item) =>
                        item.id === id ? { ...item, ...data } : item
                    ),
                }
                : prev
        );
    }

    function removeProject(id: string) {
        setForm((prev) =>
            prev
                ? { ...prev, projects: prev.projects.filter((item) => item.id !== id) }
                : prev
        );
    }

    function addEducation() {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    education: [
                        ...(prev.education || []),
                        { id: crypto.randomUUID(), school: "", degree: "", year: "" },
                    ],
                }
                : prev
        );
    }

    function updateEducation(id: string, data: Partial<EducationItem>) {
        setForm((prev) =>
            prev
                ? {
                    ...prev,
                    education: prev.education.map((item) =>
                        item.id === id ? { ...item, ...data } : item
                    ),
                }
                : prev
        );
    }

    function removeEducation(id: string) {
        setForm((prev) =>
            prev
                ? { ...prev, education: prev.education.filter((item) => item.id !== id) }
                : prev
        );
    }

    return (
        <main className="min-h-screen bg-[#f7faf5] p-6">
            <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-xl">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-[#10291d]">Portfolio CMS</h1>
                        <p className="mt-1 text-sm text-gray-500">{user?.email}</p>
                    </div>

                    <button
                        onClick={async () => {
                            await signOut(auth);
                            router.push("/admin/login");
                        }}
                        className="w-fit rounded-xl bg-red-600 px-5 py-3 font-semibold text-white"
                    >
                        Logout
                    </button>
                </div>

                <div className="mt-6 flex gap-3 border-b pb-4">
                    <TabButton label="Profile" active={activeTab === "profile"} onClick={() => setActiveTab("profile")} />
                    <TabButton label="Theme" active={activeTab === "theme"} onClick={() => setActiveTab("theme")} />
                    <TabButton label="Blogs" active={activeTab === "blogs"} onClick={() => setActiveTab("blogs")} />
                    <TabButton label="Content" active={activeTab === "content"} onClick={() => setActiveTab("content")}
                    />
                </div>

                <div className="mt-8">
                    {activeTab === "profile" && (
                        <div className="grid gap-6">
                            <Input label="Name" value={form.name} error={errors.name} onChange={(v) => setForm({ ...form, name: v })} />
                            <Input label="Role" value={form.role} error={errors.role} onChange={(v) => setForm({ ...form, role: v })} />
                            <Input label="Badge" value={form.badge} onChange={(v) => setForm({ ...form, badge: v })} />
                            <Input label="Email" value={form.email} error={errors.email} onChange={(v) => setForm({ ...form, email: v })} />
                            <Input label="Phone" value={form.phone} error={errors.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                            <Input label="Location" value={form.location} onChange={(v) => setForm({ ...form, location: v })} />
                            <Input label="LinkedIn URL" value={form.linkedinUrl} onChange={(v) => setForm({ ...form, linkedinUrl: v })} />

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                                        Profile Image
                                    </label>

                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                        <div className="h-24 w-24 overflow-hidden rounded-2xl border border-gray-200 bg-white relative">
                                            {form.profileImageUrl ? (
                                                <Image
                                                    src={form.profileImageUrl}
                                                    alt="Profile preview"
                                                    fill
                                                    className="object-cover"
                                                    sizes="96px"       
                                                    priority={false}
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                                                    No image
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) handleImageUpload(file);
                                                }}
                                                className="block w-full cursor-pointer rounded-xl border border-gray-200 bg-white text-sm file:mr-4 file:border-0 file:bg-[#10291d] file:px-4 file:py-3 file:font-semibold file:text-white"
                                            />

                                            <p className="mt-2 text-xs text-gray-500">
                                                Upload JPG, PNG, WEBP, or any valid image file.
                                            </p>

                                            {errors.profileImageUrl && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors.profileImageUrl}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                                        Resume PDF
                                    </label>

                                    <input
                                        type="file"
                                        accept="application/pdf,.pdf"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) handleResumeUpload(file);
                                        }}
                                        className="block w-full cursor-pointer rounded-xl border border-gray-200 bg-white text-sm file:mr-4 file:border-0 file:bg-[#10291d] file:px-4 file:py-3 file:font-semibold file:text-white"
                                    />

                                    <p className="mt-2 text-xs text-gray-500">
                                        Only PDF resume upload is allowed.
                                    </p>

                                    {errors.resumeUrl && (
                                        <p className="mt-1 text-sm text-red-600">{errors.resumeUrl}</p>
                                    )}

                                    {form.resumeUrl && (
                                        <a
                                            href={form.resumeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-3 inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#10291d] underline ring-1 ring-gray-200"
                                        >
                                            View uploaded resume
                                        </a>
                                    )}
                                </div>
                            </div>

                            <EditorField label="Subtitle" value={form.subtitle} onChange={(v) => setForm({ ...form, subtitle: v })} />
                            <EditorField label="About" value={form.about} onChange={(v) => setForm({ ...form, about: v })} />
                        </div>
                    )}

                    {activeTab === "theme" && (
                        <div className="grid gap-6">
                            <Input label="Primary Color" value={form.primaryColor} error={errors.primaryColor} onChange={(v) => setForm({ ...form, primaryColor: v })} />
                            <HexColorPicker color={form.primaryColor} onChange={(v) => setForm({ ...form, primaryColor: v })} />
                            <Input
                                label="Secondary Color"
                                value={form.secondaryColor}
                                error={errors.secondaryColor}
                                onChange={(v) => setForm({ ...form, secondaryColor: v })}
                            />

                            <HexColorPicker
                                color={form.secondaryColor}
                                onChange={(v) => setForm({ ...form, secondaryColor: v })}
                            />
                        </div>
                    )}

                    {activeTab === "blogs" && (
                        <div className="grid gap-6">
                            <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#f7faf5] p-5 md:flex-row md:items-center">
                                <div>
                                    <h2 className="text-2xl font-bold text-[#10291d]">Blog Management</h2>
                                    <p className="mt-1 text-sm text-gray-600">
                                        Add, edit, publish, or remove blogs from the portfolio.
                                    </p>
                                </div>

                                <button
                                    onClick={addBlog}
                                    className="w-fit rounded-xl bg-[#10291d] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                                >
                                    + Add Blog
                                </button>
                            </div>

                            {form.blogs.length === 0 && (
                                <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
                                    <h3 className="text-lg font-bold text-gray-800">No blogs added yet</h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        Click Add Blog to create your first portfolio blog.
                                    </p>
                                </div>
                            )}

                            {form.blogs.map((blog, index) => (
                                <div
                                    key={blog.id}
                                    className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
                                >
                                    <div className="mb-6 flex flex-col justify-between gap-4 border-b border-gray-100 pb-4 md:flex-row md:items-center">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-400">
                                                Blog #{index + 1}
                                            </p>
                                            <h3 className="mt-1 text-xl font-bold text-[#10291d]">
                                                {blog.title || "Untitled Blog"}
                                            </h3>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <label className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
                                                <input
                                                    type="checkbox"
                                                    checked={blog.published}
                                                    onChange={(e) =>
                                                        updateBlog(blog.id, { published: e.target.checked })
                                                    }
                                                />
                                                Published
                                            </label>

                                            <button
                                                onClick={() => removeBlog(blog.id)}
                                                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid gap-5 md:grid-cols-2">
                                        <Input
                                            label="Blog Title"
                                            value={blog.title}
                                            onChange={(v) => updateBlog(blog.id, { title: v })}
                                        />

                                        <Input
                                            label="Slug"
                                            value={blog.slug}
                                            onChange={(v) => updateBlog(blog.id, { slug: v })}
                                        />

                                        <Input
                                            label="Category"
                                            value={blog.category}
                                            onChange={(v) => updateBlog(blog.id, { category: v })}
                                        />
                                    </div>

                                    <div className="mt-6">
                                        <EditorField
                                            label="Blog Content"
                                            value={blog.content}
                                            size="large"
                                            onChange={(v) => updateBlog(blog.id, { content: v })}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === "content" && (
                        <div className="grid gap-8">
                            <CmsSection title="Experience" onAdd={addExperience}>
                                {form.experiences.map((item) => (
                                    <div key={item.id} className="rounded-2xl border border-gray-200 p-5">
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <Input label="Role" value={item.role} onChange={(v) => updateExperience(item.id, { role: v })} />
                                            <Input label="Company" value={item.company} onChange={(v) => updateExperience(item.id, { company: v })} />
                                            <Input label="Date" value={item.date} onChange={(v) => updateExperience(item.id, { date: v })} />
                                            <Input label="Location" value={item.location} onChange={(v) => updateExperience(item.id, { location: v })} />
                                        </div>

                                        <div className="mt-5 grid gap-3">
                                            <label className="text-sm font-semibold text-gray-700">Points</label>

                                            {item.points.map((point, index) => (
                                                <div key={index} className="flex gap-3">
                                                    <input
                                                        value={point}
                                                        onChange={(e) => updateExperiencePoint(item.id, index, e.target.value)}
                                                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeExperiencePoint(item.id, index)}
                                                        className="rounded-xl bg-red-600 px-4 font-semibold text-white"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}

                                            <button
                                                type="button"
                                                onClick={() => addExperiencePoint(item.id)}
                                                className="w-fit rounded-xl bg-gray-100 px-4 py-2 font-semibold text-gray-700"
                                            >
                                                + Add Point
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeExperience(item.id)}
                                            className="mt-5 rounded-xl bg-red-600 px-4 py-2 font-semibold text-white"
                                        >
                                            Remove Experience
                                        </button>
                                    </div>
                                ))}
                            </CmsSection>

                            <CmsSection title="Skills" onAdd={addSkill}>
                                {form.skills.map((skill, index) => (
                                    <div key={index} className="flex gap-3">
                                        <input
                                            value={skill}
                                            onChange={(e) => updateSkill(index, e.target.value)}
                                            className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeSkill(index)}
                                            className="rounded-xl bg-red-600 px-4 font-semibold text-white"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </CmsSection>

                            <CmsSection title="Certifications" onAdd={addCertification}>
                                {form.certifications.map((item, index) => (
                                    <div key={index} className="flex gap-3">
                                        <input
                                            value={item}
                                            onChange={(e) => updateCertification(index, e.target.value)}
                                            className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeCertification(index)}
                                            className="rounded-xl bg-red-600 px-4 font-semibold text-white"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </CmsSection>

                            <CmsSection title="Projects" onAdd={addProject}>
                                {form.projects.map((project) => (
                                    <div key={project.id} className="rounded-2xl border border-gray-200 p-5">
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <Input label="Title" value={project.title} onChange={(v) => updateProject(project.id, { title: v })} />
                                            <Input label="Description" value={project.desc} onChange={(v) => updateProject(project.id, { desc: v })} />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeProject(project.id)}
                                            className="mt-5 rounded-xl bg-red-600 px-4 py-2 font-semibold text-white"
                                        >
                                            Remove Project
                                        </button>
                                    </div>
                                ))}
                            </CmsSection>

                            <CmsSection title="Education" onAdd={addEducation}>
                                {form.education.map((item) => (
                                    <div key={item.id} className="rounded-2xl border border-gray-200 p-5">
                                        <div className="grid gap-4 md:grid-cols-3">
                                            <Input label="School" value={item.school} onChange={(v) => updateEducation(item.id, { school: v })} />
                                            <Input label="Degree" value={item.degree} onChange={(v) => updateEducation(item.id, { degree: v })} />
                                            <Input label="Year" value={item.year} onChange={(v) => updateEducation(item.id, { year: v })} />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeEducation(item.id)}
                                            className="mt-5 rounded-xl bg-red-600 px-4 py-2 font-semibold text-white"
                                        >
                                            Remove Education
                                        </button>
                                    </div>
                                ))}
                            </CmsSection>
                        </div>
                    )}
                </div>

                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="mt-8 rounded-2xl bg-[#10291d] px-6 py-4 font-semibold text-white disabled:opacity-60"
                >
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </main>
    );
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button onClick={onClick} className={`rounded-xl px-5 py-3 font-semibold ${active ? "bg-[#10291d] text-white" : "bg-gray-100 text-gray-700"}`}>
            {label}
        </button>
    );
}

function Input({ label, value, error, onChange }: { label: string; value: string; error?: string; onChange: (value: string) => void }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
            <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10291d]" />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function EditorField({
    label,
    value,
    onChange,
    size = "default",
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    size?: "default" | "large";
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </label>

            <div className={size === "large" ? "cms-editor-large" : ""}>
                <RichTextEditor value={value} onChange={onChange} />
            </div>
        </div>
    );
}

function CmsSection({
    title,
    onAdd,
    children,
}: {
    title: string;
    onAdd: () => void;
    children: React.ReactNode;
}) {
    return (
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-gray-100 pb-4 md:flex-row md:items-center">
                <h2 className="text-2xl font-bold text-[#10291d]">{title}</h2>

                <button
                    type="button"
                    onClick={onAdd}
                    className="w-fit rounded-xl bg-[#10291d] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                >
                    + Add {title}
                </button>
            </div>

            <div className="grid gap-5">{children}</div>
        </section>
    );
}