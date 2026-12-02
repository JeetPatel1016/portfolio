"use server";

import { Resend } from "resend";
import { validateString, getErrorMessage } from "@/lib/utils";
import { profile } from "@/lib/data";
import { contactTopics } from "@/lib/contact";
import ContactFormEmail from "@/email/contact-form-email";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  field?: "senderEmail" | "message";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendEmail(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");
  const rawName = formData.get("name");
  const rawTopic = formData.get("topic");

  if (!validateString(senderEmail, 500) || !EMAIL_RE.test(senderEmail)) {
    return { status: "error", field: "senderEmail", message: "Please enter a valid email address." };
  }
  if (!validateString(message, 5000) || !message.trim()) {
    return { status: "error", field: "message", message: "Please write a message (up to 5,000 characters)." };
  }

  const name = validateString(rawName, 200) ? rawName.trim() : "";
  const topic = contactTopics.find((t) => t === rawTopic) ?? "Something else";

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: profile.email,
      subject: `Portfolio: ${topic}${name ? ` from ${name}` : ""}`,
      replyTo: senderEmail,
      react: ContactFormEmail({ name, topic, message, senderEmail }),
    });
    if (error) return { status: "error", message: "Sorry, the message couldn't be sent. Please email me directly." };
  } catch (error: unknown) {
    console.error("sendEmail failed:", getErrorMessage(error));
    return { status: "error", message: "Sorry, the message couldn't be sent. Please email me directly." };
  }

  return { status: "success", message: "Thanks, your message was sent." };
}
