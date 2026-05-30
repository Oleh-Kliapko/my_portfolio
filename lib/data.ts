import { StaticImageData } from "next/image"
import { createElement } from "react"
import { CgWorkAlt } from "react-icons/cg"
import { FaReact } from "react-icons/fa"
import { LuGraduationCap } from "react-icons/lu"

import gameHub from "@/public/game-hub.png"
import jobSeeker from "@/public/job-seeker.png"
import onlineStore from "@/public/online-store.png"
import seizuresDiary from "@/public/seizures-diary.png"
import videoTalker from "@/public/video-talker.png"

export const links = [
	{
		name: "Home",
		hash: "#home",
	},
	{
		name: "About",
		hash: "#about",
	},
	{
		name: "Projects",
		hash: "#projects",
	},
	{
		name: "Skills",
		hash: "#skills",
	},
	{
		name: "Experience",
		hash: "#experience",
	},
	{
		name: "Contact",
		hash: "#contact",
	},
] as const

export const socialLinks = {
	linkedin: "https://www.linkedin.com/in/oleh-kliapko-693793266",
	github: "https://github.com/Oleh-Kliapko",
	djinni: "https://djinni.co/q/175ea25ca6/",
} as const

export const experiencesData = [
	{
		title: "Sense Bank — Head of Personal Service Development",
		location: "Kyiv, Ukraine",
		description:
			"Leading personal service development across 7 regions, managing 100+ personal managers. Affluent client base grew 36% in 2025.",
		icon: createElement(CgWorkAlt),
		date: "May 2024 – present",
	},
	{
		title: "IT Development — Full-Stack & Mobile",
		location: "Remote (hobby, parallel)",
		description:
			"Published Seizures Diary on the App Store. Built 10+ projects using React, React Native, Next.js, Node.js, and MongoDB. Completed full-stack bootcamp at GoIT.",
		icon: createElement(FaReact),
		date: "2023 – present",
	},
	{
		title: "Banking Career — PrivatBank · Sberbank · Ukrgazbank · Ukrposhta",
		location: "Kyiv, Ukraine",
		description:
			"22 years of progressive leadership in retail and premium banking: branch director, regional head, product manager. Deep expertise in affluent client servicing.",
		icon: createElement(LuGraduationCap),
		date: "2002 – 2024",
	},
] as const

type ProjectItem = {
	title: string
	description: string
	tags: readonly string[]
	imageUrl: StaticImageData
	link: string
	appStoreLink?: string
}

export const projectsData: ProjectItem[] = [
	{
		title: "Seizures Diary",
		description:
			"React Native iOS app for logging and tracking epileptic seizures. Published on the App Store. Features offline-first storage, charts, and PDF export.",
		tags: ["react-native", "expo", "firebase", "firestore", "typescript"],
		imageUrl: seizuresDiary,
		link: "https://github.com/Oleh-Kliapko/seizure-tracker",
		appStoreLink: "https://apps.apple.com/us/app/seizures-diary/id6770291683",
	},
	{
		title: "Spare Parts Online Store",
		description:
			"Group project for a real client. I developed RESTful APIs, implemented a WebSocket-based chatbot (client side + admin panel), and worked on the catalog frontend.",
		tags: [
			"react",
			"next.js",
			"redux",
			"tailwind",
			"web-sockets",
			"mongoDB",
			"express",
		],
		imageUrl: onlineStore,
		link: "https://github.com/Zapchaztiulka/zapchaztiulka-catalog-frontend",
	},
	{
		title: "Job Seeker",
		description:
			"React Native mobile app for browsing job listings. Built with Expo, uses a third-party jobs API, features search, filters, and bookmarks.",
		tags: ["react-native", "expo", "typescript", "axios"],
		imageUrl: jobSeeker,
		link: "https://github.com/Oleh-Kliapko/Job-Seeker-React-Native",
	},
	{
		title: "Game Hub",
		description:
			"Video game discovery web app. Browse and search thousands of games, filter by genre, platform, and rating. Powered by RAWG API.",
		tags: ["react", "react-query", "zustand", "chakra-ui"],
		imageUrl: gameHub,
		link: "https://github.com/olehkl1apko/game-hub",
	},
	{
		title: "Video Talker",
		description:
			"WebRTC peer-to-peer video chat web app. Supports room creation, real-time signaling via Socket.io, and in-browser video/audio streaming.",
		tags: ["react", "webrtc", "socket.io", "node.js", "express"],
		imageUrl: videoTalker,
		link: "https://github.com/olehkl1apko/video-talker-reactjs-app",
	},
]

export const skillsData = [
	"TypeScript",
	"React",
	"React Native",
	"Next.js",
	"Node.js",
	"Redux",
	"Zustand",
	"Web-sockets",
	"Tailwind",
	"Material-UI",
	"Ant Design",
	"Chakra-UI",
	"Firebase",
	"Prisma",
	"MongoDB",
] as const
