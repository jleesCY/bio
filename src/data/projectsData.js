import miBrowserImage from "../assets/images/projects/mi-browser.jpg";
import miNotesImage from "../assets/images/projects/mi-notes.jpg";
import miBudgetImage from "../assets/images/projects/mi-budget.jpg";
import miEditsImage from "../assets/images/projects/mi-edits.jpg";
import miSportsImage from "../assets/images/projects/mi-sports.jpg";
import miWeatherImage from "../assets/images/projects/mi-weather.jpg";
import nandBoxImage from "../assets/images/projects/nandbox.png";
import boxedLettersIcon from "../assets/images/projects/letter-boxed.png";
import bioPageIcon from "../assets/images/projects/bio-page.png";

// The mi. family: minimal, gesture-driven, private Android apps built around one control, the Pill.
const MI_STACK = ["Kotlin", "Jetpack Compose", "Material 3 Expressive"];

export const personalProjects = [
    {
        id: "mi-browser",
        title: "mi. Browser",
        description: "A simple, private Android browser built around one Pill: search, switch tabs and go back with a swipe, with ads and trackers blocked, extensions, price tracking and sites as apps.",
        link: "https://github.com/mi-app-hub/mi-browser",
        image: miBrowserImage,
        tags: [...MI_STACK, "WebView"],
        isActive: true,
        file: "mi-browser.md"
    },
    {
        id: "mi-notes",
        title: "mi. Notes",
        description: "Notes in folders on one calm page: real formatting, lists that behave, on-device text scanning and Markdown export, all private on your phone.",
        link: "https://github.com/mi-app-hub/mi-notes",
        image: miNotesImage,
        tags: [...MI_STACK, "ML Kit"],
        isActive: true,
        file: "mi-notes.md"
    },
    {
        id: "mi-budget",
        title: "mi. Budget",
        description: "Your purchases, budgets and subscriptions, private on your phone: scan receipts on-device, watch free trials before they charge, and see the month at a glance.",
        link: "https://github.com/mi-app-hub/mi-budget",
        image: miBudgetImage,
        tags: [...MI_STACK, "Room", "Gemini Nano"],
        isActive: true,
        file: "mi-budget.md"
    },
    {
        id: "mi-edits",
        title: "mi. Edits",
        description: "A simple, private video and audio editor: a timeline that moves under your thumb, music and voiceover lanes, transitions and hardware-encoded exports up to 4K.",
        link: "https://github.com/mi-app-hub/mi-edits",
        image: miEditsImage,
        tags: [...MI_STACK, "FFmpeg", "Media3"],
        isActive: true,
        file: "mi-edits.md"
    },
    {
        id: "mi-sports",
        title: "mi. Sports",
        description: "Live scores, odds, teams and players for only what you follow, from the NFL and NBA to the Premier League and F1, on one timeline. No accounts, no ads, no tracking.",
        link: "https://github.com/mi-app-hub/mi-sports",
        image: miSportsImage,
        tags: [...MI_STACK, "Widgets"],
        isActive: true,
        file: "mi-sports.md"
    },
    {
        id: "mi-weather",
        title: "mi. Weather",
        description: "Every detail of the weather where you are, all inside the app. The newest mi. app, currently in development.",
        link: "https://github.com/jleesCY/mi-weather",
        image: miWeatherImage,
        tags: [...MI_STACK, "In Development"],
        isActive: true,
        file: "mi-weather.md"
    },
    {
        id: "bio-page",
        title: "Bio Page & Portfolio",
        description: "My take on an interactive, modern, and highly polished personal portfolio website designed to showcase my projects, skills, and professional experience.",
        link: "https://github.com/jleesCY/bio",
        image: bioPageIcon,
        tags: ["React", "CSS3", "Markdown", "Portfolio"],
        isActive: true,
        file: "bio-page.md"
    },
        {
        id: "boxed-letters",
        title: "Boxed Letters",
        description: "An algorithmic solver and clean interactive interface for the popular NYT word puzzle game, Letter Boxed.",
        link: "https://github.com/jleesCY/letter-boxed",
        image: boxedLettersIcon,
        tags: ["React", "Graph Algorithms", "Game Dev"],
        isActive: false,
        file: "boxed-letters.md"
    },
    {
        id: "nandbox",
        title: "NANDbox",
        description: "A powerful web-based digital logic simulation tool that allows users to design, build, and test boolean circuits interactively.",
        link: "https://github.com/jleesCY/NANDbox",
        image: nandBoxImage,
        tags: ["HTML5", "CSS3", "JavaScript", "Event Simulation", "Interactive UI"],
        isActive: true,
        file: "nandbox.md"
    },
];

export const professionalProjects = [
    // {
    //     id: "professional-work",
    //     title: "Professional Work",
    //     description: "Details about my professional projects and contributions.",
    //     link: "#",
    //     tags: ["Enterprise", "Collaboration"],
    //     isActive: false,
    //     details: null
    // }
];
