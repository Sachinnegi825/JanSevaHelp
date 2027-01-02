"use server";

import { connectToDatabase } from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";

export async function submitContactMessage(formData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  const name = formData.name?.trim();
  const email = formData.email?.trim();
  const subject = formData.subject?.trim();
  const message = formData.message?.trim();

  if (!name || !email || !subject || !message) {
    return { success: false, error: "Please fill in all fields." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  try {
    await connectToDatabase();
    await ContactMessage.create({ name, email, subject, message });
    return { success: true };
  } catch (err) {
    console.error("Contact form error:", err);
    return {
      success: false,
      error: "Something went wrong. Please email us directly at coderx873@gmail.com.",
    };
  }
}
