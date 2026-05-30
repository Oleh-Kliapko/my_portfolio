"use server"

import ContactFormEmail from "@/email/contact-form-email"
import { getErrorMessage, validateString } from "@/lib/utils"
import { render } from "@react-email/components"
import { createElement } from "react"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export const sendEmail = async (formData: FormData) => {
	const senderEmail = formData.get("senderEmail")
	const message = formData.get("message")

	if (!validateString(senderEmail, 500)) {
		return {
			error: "Invalid sender email",
		}
	}
	if (!validateString(message, 5000)) {
		return {
			error: "Invalid message",
		}
	}

	let data
	try {
		const html = await render(
			createElement(ContactFormEmail, {
				message: message as string,
				senderEmail: senderEmail as string,
			}),
		)
		data = await resend.emails.send({
			from: "Contact Form <onboarding@resend.dev>",
			to: "kliapko.oleh.dev@gmail.com",
			subject: "Message from my portfolio",
			replyTo: senderEmail as string,
			html,
		})
	} catch (error: unknown) {
		return {
			error: getErrorMessage(error),
		}
	}

	return {
		data,
	}
}
