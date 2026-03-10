"use server";

import { connectToDatabase } from "@/lib/mongodb";
import Review from "@/models/Review";
import { revalidatePath } from "next/cache";

// 1. Submit a new review
export async function submitReview(formData: {
  name: string;
  role: string;
  text: string;
  rating: number;
}) {
  await connectToDatabase();
  try {
    const newReview = await Review.create({
      ...formData,
      isApproved: false, // Moderated by default
    });
    revalidatePath("/"); // Update testimonials on the home page
    return { success: true, message: "Review submitted! It will appear after approval." };
  } catch (error) {
    console.error("Submit Review Error:", error);
    return { success: false, message: "Error submitting review." };
  }
}

// 2. Get approved reviews
export async function getApprovedReviews() {
  await connectToDatabase();
  try {
    const reviews = await Review.find({ isApproved: true }).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(reviews)); // Ensure plain objects
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return [];
  }
}
