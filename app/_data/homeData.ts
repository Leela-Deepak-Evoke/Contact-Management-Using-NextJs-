import {
    FiUsers,
    FiSearch,
    FiEdit3,
    FiShield,
    FiZap,
    FiDownload,
    FiShare2,
    FiTrendingUp,
    FiPhone,
    FiMail,
    FiAward,
    FiArrowRight,
    FiDatabase
} from "react-icons/fi";


import { FaStar, FaCheckCircle, FaFile } from "react-icons/fa";
import { ROUTES } from "../_lib/routes";

export const features = [
    {
        title: "Contact Organization",
        description:
            "Keep all your contacts organized and accessible in one place.",
        icon: FiUsers,
        bg: "bg-blue-100",
        color: "text-blue-600",
    },
    {
        title: "Quick Search",
        description:
            "Find any contact instantly with fast and efficient search.",
        icon: FiSearch,
        bg: "bg-purple-100",
        color: "text-purple-600",
    },
    {
        title: "Easy Updates",
        description:
            "Edit and manage contact details with a clean interface.",
        icon: FiEdit3,
        bg: "bg-green-100",
        color: "text-green-600",
    },
    {
        title: "Secure Access",
        description:
            "Protect your contact information with secure authentication.",
        icon: FiShield,
        bg: "bg-red-100",
        color: "text-red-600",
    },
];

export const advancedFeatures = [
    {
        title: "Lightning Fast",
        description:
            "Experience blazing fast performance with optimized search.",
        icon: FiZap,
        bg: "bg-yellow-100",
        color: "text-yellow-600",
    },
    {
        title: "Easy Export",
        description:
            "Download your contacts in multiple formats.",
        icon: FiDownload,
        bg: "bg-indigo-100",
        color: "text-indigo-600",
    },
    {
        title: "Share Contacts",
        description:
            "Share contacts securely with team members.",
        icon: FiShare2,
        bg: "bg-pink-100",
        color: "text-pink-600",
    },
];

export const metrics = [
    {
        title: "Top Rated",
        description: "4.9/5 stars from 2000+ users",
        icon: FaStar,
        bg: "bg-green-100",
        color: "text-green-600",
    },
    {
        title: "Growing Fast",
        description: "500K+ contacts managed daily",
        icon: FiTrendingUp,
        bg: "bg-blue-100",
        color: "text-blue-600",
    },
    {
        title: "Verified Safe",
        description: "Enterprise-grade security",
        icon: FaCheckCircle,
        bg: "bg-purple-100",
        color: "text-purple-600",
    },
    {
        title: "Award Winner",
        description: "Best Contact Manager 2024",
        icon: FiAward,
        bg: "bg-orange-100",
        color: "text-orange-600",
    },
];

export const supportData = [
    {
        title: "Phone Support",
        description: "+1 (555) 123-4567",
        subtitle: "Available 24/7",
        icon: FiPhone,
        bg: "bg-red-100",
        color: "text-red-600",
    },
    {
        title: "Email Support",
        description: "support@contactcenter.com",
        subtitle: "Response within 2 hours",
        icon: FiMail,
        bg: "bg-cyan-100",
        color: "text-cyan-600",
    },
];



export const ctaData = {
    title: "Ready to Organize Your Contacts?",
    description:
        "Join now and simplify the way you manage your personal and professional network.",
    buttonText: "Start Managing Contacts",
    buttonLink: "/register",
    icon: FiArrowRight,
};

export const dbData ={
    title: "Want to store in DB?",
    description: "Store the data in database by connecting with the db.json into your system and run the command as npm run server by running the db in the port no 3001.",
    buttonLink: ROUTES.DB_CONNECT,
    buttonText: "Database Connect",
    icon: FiDatabase
};

export const heroData = {
    badgeText: "Smart Contact Management",
    badgeIcon: FaFile,

    title: "Manage Your",
    highlightedTitle: "Contacts Effortlessly",

    description:
        "Store, organize, update and access your contacts from one centralized platform. Built for speed, simplicity, and productivity.",

    imageUrl: process.env.NEXT_PUBLIC_BACKGROUND_IMG_URL,

    loggedInButton: {
        text: "View Contacts",
        href: "/contact",
    },

    loginButton: {
        text: "Get Started",
        href: "/login",
    },

    registerButton: {
        text: "Create Account",
        href: "/register",
    },

    actionIcon: FiArrowRight,
};