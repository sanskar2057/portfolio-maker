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
    name: "",
    role: "",
    badge: "",
    subtitle: "",
    about: "",
    email: "",
    phone: "",
    location: "",
    linkedinUrl: "",
    resumeUrl: "",
    profileImageUrl: "",
    primaryColor: "#10291d",
    secondaryColor: "#1f5f3b",

    blogs: [],

    experiences: [],

    skills: [],

    certifications: [],

    projects: [],

    education: [],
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