"use client"

import { motion } from "framer-motion"

import { useSectionInView } from "@/lib/hooks"
import SectionHeading from "./section-heading"

export default function About() {
	const { ref } = useSectionInView("About")

	return (
		<motion.section
			ref={ref}
			className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
			initial={{ opacity: 0, y: 100 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.175 }}
			id="about"
		>
			<SectionHeading>About me</SectionHeading>
			<p className="mb-3">
				I have spent <span className="font-medium">20+ years in banking</span> -
				at PrivatBank, Ukrgazbank, Ukrposhta, and now{" "}
				<span className="font-medium">Sense Bank</span>, where I lead Personal
				Service Development across 7 regions. Along the way I discovered a
				passion for building software. I started coding in 2023, completed a
				full-stack bootcamp, and have since published{" "}
				<span className="font-medium">Seizures Diary</span> on the App Store and
				shipped 10+ projects.
			</p>

			<p className="mb-3">
				My core stack is{" "}
				<span className="font-medium">
					React, React Native, Next.js, Node.js, Firebase, and MongoDB
				</span>
				. I enjoy the full cycle - from API design to mobile UIs. I use Claude
				Code for coding, always look to learn new technologies and apply
				engineering thinking to real-world problems.
			</p>

			<p>
				<span className="italic">Outside of work and code</span>, I love
				spending time with my wife and son,{" "}
				<span className="font-medium">swimming</span>, and traveling. I respect
				people who know how to{" "}
				<span className="font-medium">
					balance professional and personal development
				</span>
				.
			</p>
		</motion.section>
	)
}
