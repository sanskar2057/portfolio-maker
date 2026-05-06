import { db } from "./firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export type Blog = {
    id: string;
    title: string;
    slug: string;
    category: string;
    content: string;
    published: boolean;
};

export type Experience = {
    id: string;
    role: string;
    company: string;
    date: string;
    location: string;
    points: string[];
};

export type EducationItem = {
    id: string;
    school: string;
    degree: string;
    year: string;
};

export type ProjectItem = {
    id: string;
    title: string;
    desc: string;
};

export type PortfolioData = {
    name: string;
    role: string;
    badge: string;
    subtitle: string;
    about: string;
    email: string;
    phone: string;
    location: string;
    linkedinUrl: string;
    resumeUrl: string;
    profileImageUrl: string;
    primaryColor: string;
    secondaryColor: string;
    blogs: Blog[];
    experiences: Experience[];
    skills: string[];
    certifications: string[];
    projects: ProjectItem[];
    education: EducationItem[];
};

export const defaultPortfolioData: PortfolioData = {
    name: "Madhusudan Pokharel",
    role: "QA Executive & Sr. Production Officer",
    badge: "Food Technology • QA/QC • Production",
    subtitle:
        "Food QC, QA, and production professional experienced in GMP, HACCP, ISO 22000 systems, audits, SOP development, CCP monitoring, and audit-ready documentation for safe and efficient food processing.",
    about:
        "Madhusudan Pokharel is a Food Technology graduate with practical experience in quality control, quality assurance, laboratory testing, production supervision, hygiene monitoring, and regulatory compliance. He works closely with production, procurement, logistics, and QA teams to maintain safe, traceable, and efficient food operations.",
    email: "msnpkrl@gmail.com",
    phone: "+977-9848683601",
    location: "Kathmandu, Bagmati",
    linkedinUrl: "https://www.linkedin.com/in/madhusudan-p-60b0082a5/",
    resumeUrl: "/madhusudan-resume.pdf",
    profileImageUrl: "/madhusudan.jpeg",
    primaryColor: "#10291d",
    secondaryColor: "#1f5f3b",
    blogs: [],
    experiences: [
        {
            id: crypto.randomUUID(),
            role: "QA Executive, Sr. Production Officer",
            company: "Meat Makers",
            date: "Apr 2026 – Present",
            location: "Kathmandu",
            points: [
                "Oversee QA/QC activities and production operations in food processing.",
                "Monitor hygiene, food safety, and production standards across daily operations.",
                "Support process improvements, documentation, and team coordination.",
                "Ensure production efficiency while maintaining quality and safety compliance.",
            ],
        },
    ],

    skills: [
        "GMP",
        "HACCP",
        "ISO 22000",
        "ISO/IEC 17025",
        "Food Safety",
        "Quality Control",
    ],

    certifications: [
        "FSMS Internal Auditor — Quality Excel",
        "Industry Expectations and Basic Lean Six Sigma — Globus Certification",
    ],

    projects: [
        {
            id: crypto.randomUUID(),
            title: "Inspecting Officer",
            desc: "Worked as a quality inspecting officer for Baltic Control Nepal.",
        },
    ],

    education: [
        {
            id: crypto.randomUUID(),
            school: "National College of Food Science and Technology",
            degree: "Bachelor's in Food Technology",
            year: "2023",
        },
    ],
};

const portfolioRef = doc(db, "portfolio", "main");

export async function seedPortfolio() {
    const snap = await getDoc(portfolioRef);

    if (!snap.exists()) {
        await setDoc(portfolioRef, defaultPortfolioData);
    }
}

export async function getPortfolio() {
    const snap = await getDoc(portfolioRef);

    if (!snap.exists()) {
        await setDoc(portfolioRef, defaultPortfolioData);
        return defaultPortfolioData;
    }

    return {
        ...defaultPortfolioData,
        ...snap.data(),
    } as PortfolioData;
}

export async function updatePortfolio(data: Partial<PortfolioData>) {
    await updateDoc(portfolioRef, data);
}