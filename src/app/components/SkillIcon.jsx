import React from 'react'
import {
    CodeBracketIcon,
    CpuChipIcon,
    FilmIcon,
    MicrophoneIcon,
    ShieldCheckIcon,
    CircleStackIcon,
    CommandLineIcon
} from '@heroicons/react/24/outline'

const normalizeKey = (value = "") =>
    String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "");

const SkillIcon = ({ icon, name = "" }) => {
    // Allow users who fork the repo to pass a custom image path or URL (e.g. "/images/icons/rust.svg")
    if (typeof icon === "string" && (icon.startsWith("/") || /^https?:\/\//i.test(icon))) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={icon} alt={`${name} icon`} className="h-4 w-4 object-contain" />;
    }

    const key = normalizeKey(icon || name);

    switch (key) {
        case "python":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path
                        d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V5.7H12V6.3H6.5C6.5 6.3 3.8 6 3.8 10.1C3.8 14.2 6.2 14 6.2 14H7.6V12C7.6 12 7.5 9.6 10 9.6H14.1C14.1 9.6 16.4 9.6 16.4 7.4V3.9C16.4 3.9 16.7 2 11.9 2ZM9.7 3.2C10.1 3.2 10.5 3.5 10.5 4C10.5 4.4 10.1 4.8 9.7 4.8C9.3 4.8 8.9 4.4 8.9 4C8.9 3.5 9.3 3.2 9.7 3.2Z"
                        fill="#3776AB"
                    />
                    <path
                        d="M12.1 22C16.2 22 15.9 20.2 15.9 20.2V18.3H12V17.7H17.5C17.5 17.7 20.2 18 20.2 13.9C20.2 9.8 17.8 10 17.8 10H16.4V12C16.4 12 16.5 14.4 14 14.4H9.9C9.9 14.4 7.6 14.4 7.6 16.6V20.1C7.6 20.1 7.3 22 12.1 22ZM14.3 20.8C13.9 20.8 13.5 20.5 13.5 20C13.5 19.6 13.9 19.2 14.3 19.2C14.7 19.2 15.1 19.6 15.1 20C15.1 20.5 14.7 20.8 14.3 20.8Z"
                        fill="#FFD43B"
                    />
                </svg>
            );

        case "typescript":
        case "ts":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
                    <path
                        d="M7.1 10.7H13.1V12.2H10.9V19H9.2V12.2H7.1V10.7ZM16.9 12.6C16.5 12.3 16 12.1 15.4 12.1C14.8 12.1 14.4 12.4 14.4 12.8C14.4 13.3 14.9 13.5 15.8 13.8C17.2 14.3 18 14.9 18 16.3C18 17.9 16.7 19.1 15 19.1C14 19.1 13.1 18.8 12.5 18.2L13.3 16.9C13.8 17.3 14.4 17.6 15 17.6C15.7 17.6 16.2 17.3 16.2 16.7C16.2 16.2 15.8 15.9 14.8 15.6C13.5 15.1 12.7 14.5 12.7 13.1C12.7 11.6 13.9 10.6 15.5 10.6C16.4 10.6 17.1 10.8 17.7 11.3L16.9 12.6Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );

        case "javascript":
        case "js":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
                    <path
                        d="M12.3 16.6C12.3 18.2 11.4 19.1 9.9 19.1C8.8 19.1 8.1 18.6 7.7 17.8L9 17C9.2 17.4 9.5 17.7 9.9 17.7C10.4 17.7 10.7 17.4 10.7 16.5V11H12.3V16.6ZM16.8 19.1C15.5 19.1 14.6 18.5 14.1 17.5L15.4 16.7C15.7 17.3 16.2 17.7 16.9 17.7C17.6 17.7 18 17.4 18 16.9C18 16.3 17.5 16.1 16.6 15.7L16.1 15.5C14.8 14.9 14.1 14.2 14.1 12.9C14.1 11.6 15.1 10.7 16.7 10.7C17.8 10.7 18.6 11.1 19.1 12.1L17.9 12.9C17.6 12.4 17.2 12.1 16.7 12.1C16.1 12.1 15.8 12.5 15.8 12.9C15.8 13.4 16.1 13.7 17 14.1L17.5 14.3C19 14.9 19.7 15.6 19.7 16.9C19.7 18.4 18.5 19.1 16.8 19.1Z"
                        fill="#18181B"
                    />
                </svg>
            );

        case "react":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
                </svg>
            );

        case "nextjs":
        case "next":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
                    <path d="M8.5 16V8L16.8 18.5" stroke="#09090B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15.5 8V13" stroke="#09090B" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
            );

        case "tailwindcss":
        case "tailwind":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#38BDF8" aria-hidden="true">
                    <path d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.2 12.4 9.9C13.4 10.9 14.6 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.8 16.6 8.1C15.6 7.1 14.4 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.2 7.4 15.9C8.4 16.9 9.6 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.8 11.6 14.1C10.6 13.1 9.4 12 7 12Z" />
                </svg>
            );

        case "nodejs":
        case "node":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path d="M12 2.5L20.2 7.2V16.8L12 21.5L3.8 16.8V7.2L12 2.5Z" stroke="#5FA04E" strokeWidth="1.9" fill="#5FA04E" fillOpacity="0.18" />
                    <path d="M10 9.5V14.5L14.5 12V9.5" stroke="#78C257" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );

        case "express":
            return <CommandLineIcon className="h-4 w-4 text-zinc-200" />;

        case "flask":
        case "flaskrestapis":
        case "api":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 3.5H14.5M10.5 3.5V8.5L5.5 17.2C4.8 18.4 5.7 20 7.1 20H16.9C18.3 20 19.2 18.4 18.5 17.2L13.5 8.5V3.5" />
                    <path strokeLinecap="round" d="M7.5 15H16.5" />
                </svg>
            );

        case "flutter":
        case "flutterdart":
        case "dart":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path d="M14.3 2.5L4.8 12L7.7 14.9L20.1 2.5H14.3Z" fill="#38BDF8" />
                    <path d="M14.2 11.3L9.1 16.4L14.2 21.5H20L14.9 16.4L20 11.3H14.2Z" fill="#0284C7" />
                </svg>
            );

        case "aiagents":
        case "aiagentscrewai":
        case "crewai":
            return <CpuChipIcon className="h-4 w-4 text-primary" />;

        case "nlp":
        case "whisperttsnlp":
        case "whisper":
            return <MicrophoneIcon className="h-4 w-4 text-emerald-400" />;

        case "videopipeline":
        case "remotionffmpeg":
        case "remotion":
        case "ffmpeg":
            return <FilmIcon className="h-4 w-4 text-purple-400" />;

        case "mongodb":
        case "mongodbhive":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path
                        d="M12 2.5C12 2.5 7 7.1 7 12.7C7 16.8 9.8 19.3 11.5 20.1V21.8H12.5V20.1C14.2 19.3 17 16.8 17 12.7C17 7.1 12 2.5 12 2.5Z"
                        fill="#47A248"
                    />
                    <path d="M12 5.5V19.5" stroke="#BBF7D0" strokeWidth="1.1" strokeLinecap="round" />
                </svg>
            );

        case "supabase":
        case "sqlsupabase":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path
                        d="M13.4 2.8C13.9 2.2 14.9 2.5 14.9 3.3V10.5H20C20.7 10.5 21.1 11.3 20.6 11.9L10.6 21.2C10.1 21.8 9.1 21.5 9.1 20.7V13.5H4C3.3 13.5 2.9 12.7 3.4 12.1L13.4 2.8Z"
                        fill="#3ECF8E"
                    />
                </svg>
            );

        case "sql":
            return <CircleStackIcon className="h-4 w-4 text-sky-400" />;

        case "stripe":
        case "stripewebhooks":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="4" fill="#635BFF" />
                    <path
                        d="M11.3 9.4C11.3 8.8 11.8 8.5 12.7 8.5C13.8 8.5 15.1 8.9 16.2 9.5V6.6C15 6.1 13.9 5.9 12.7 5.9C9.8 5.9 7.9 7.4 7.9 9.7C7.9 13.4 13 12.8 13 14.4C13 15.1 12.3 15.4 11.4 15.4C10.1 15.4 8.6 14.8 7.4 14.1V17.1C8.7 17.7 10.1 18 11.4 18C14.4 18 16.4 16.5 16.4 14.2C16.3 10.2 11.3 10.9 11.3 9.4Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );

        case "docker":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#2496ED" aria-hidden="true">
                    <rect x="5" y="10" width="2.6" height="2.4" rx="0.3" />
                    <rect x="8.2" y="10" width="2.6" height="2.4" rx="0.3" />
                    <rect x="11.4" y="10" width="2.6" height="2.4" rx="0.3" />
                    <rect x="8.2" y="7" width="2.6" height="2.4" rx="0.3" />
                    <rect x="11.4" y="7" width="2.6" height="2.4" rx="0.3" />
                    <rect x="11.4" y="4" width="2.6" height="2.4" rx="0.3" />
                    <path d="M21.8 11.7C21.2 11.3 19.9 11.2 19 11.4C18.8 10.4 18.2 9.6 17.5 9.1L17.1 8.8L16.8 9.2C16.3 9.9 16.1 11 16.3 11.9C15.9 12.1 15.1 12.4 14.1 12.4H2.6C2.3 13.9 2.8 15.8 4.1 17.1C5.4 18.4 7.4 19 10 19C15.3 19 19.3 16.5 21.1 12.1C21.7 12.1 22.1 11.9 21.8 11.7Z" />
                </svg>
            );

        case "vitest":
        case "vitestappsec":
        case "appsec":
            return <ShieldCheckIcon className="h-4 w-4 text-amber-400" />;

        case "solidity":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path d="M12 2.5L7.5 10.2L12 13L16.5 10.2L12 2.5Z" fill="#D4D4D8" />
                    <path d="M12 21.5L7.5 13.8L12 16.5L16.5 13.8L12 21.5Z" fill="#A1A1AA" />
                </svg>
            );

        default:
            return <CodeBracketIcon className="h-4 w-4 text-primary" />;
    }
};

export default SkillIcon
