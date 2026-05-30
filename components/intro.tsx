"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { BsArrowRight, BsArrowUpRight, BsLinkedin } from "react-icons/bs"
import { FaGithubSquare } from "react-icons/fa"

import { useActiveSectionContext } from "@/context/active-section-context"
import { socialLinks } from "@/lib/data"
import { useSectionInView } from "@/lib/hooks"
import avatar from "@/public/my-photo.png"

const fadeUp = {
	initial: { opacity: 0, y: 100 },
	animate: { opacity: 1, y: 0 },
}

const iconBtnCls =
	"bg-white p-4 text-gray-700 hover:text-gray-950 flex items-center rounded-full focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60"

export default function Intro() {
	const { ref } = useSectionInView("Home", 0.5)
	const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext()

	return (
		<section
			ref={ref}
			id="home"
			className="mb-28 max-w-[50rem] text-center sm:mb-0 scroll-mt-[100rem]"
		>
			<div className="flex items-center justify-center">
				<div className="relative">
					<motion.div
						initial={{ opacity: 0, scale: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ type: "tween", duration: 0.2 }}
					>
						<Image
							src={avatar}
							alt="Oleh Kliapko portrait"
							width={192}
							height={192}
							quality={95}
							priority
							className="h-40 w-40 rounded-full object-cover border-[0.35rem] border-white shadow-xl"
						/>
					</motion.div>

					<motion.span
						className="absolute bottom-0 right-0 text-4xl"
						initial={{ opacity: 0, scale: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{
							type: "spring",
							stiffness: 125,
							delay: 0.1,
							duration: 0.7,
						}}
					>
						👋
					</motion.span>
				</div>
			</div>

			<motion.h1
				className="mb-10 mt-4 px-4 text-2xl font-medium !leading-[1.5] sm:text-4xl"
				{...fadeUp}
			>
				<span className="font-bold">Hello, I'm Oleh Kliapko.</span>
				<br />
				<span className="font-bold">Banking executive</span> with{" "}
				<span className="font-bold">20+ years</span> in retail & premium banking{" "}
				& <span className="font-bold">full-stack developer</span> with{" "}
				<span className="font-bold">3+ years</span>, building apps in parallel,
				using React / React Native, Node.js.
			</motion.h1>

			<motion.div
				className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 text-lg font-medium"
				{...fadeUp}
				transition={{ delay: 0.1 }}
			>
				<Link
					href="#contact"
					className="group bg-gray-900 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 hover:bg-gray-950 active:scale-105 transition"
					onClick={() => {
						setActiveSection("Contact")
						setTimeOfLastClick(Date.now())
					}}
				>
					Contact me here
					<BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
				</Link>

				<a
					href="/CV_Kliapko.html"
					target="_blank"
					className="group bg-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10"
				>
					View my CV
					<BsArrowUpRight className="opacity-60 group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
				</a>

				<a href={socialLinks.linkedin} target="_blank" className={iconBtnCls}>
					<BsLinkedin />
				</a>

				<a
					href={socialLinks.github}
					target="_blank"
					className={`${iconBtnCls} text-[1.35rem]`}
				>
					<FaGithubSquare />
				</a>

				<a href={socialLinks.djinni} target="_blank" className={iconBtnCls}>
					dj.
				</a>
			</motion.div>
		</section>
	)
}
