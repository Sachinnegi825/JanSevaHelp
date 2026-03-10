"use client";

import { useState } from "react";
import { submitReview } from "@/app/actions/reviewActions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Star,
  CheckCircle2,
  Loader2,
  User,
  Briefcase,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { Label } from "@/components/ui/label";

export default function ReviewForm() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    text: "",
    rating: 5,
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const result = await submitReview(formData);
      if (result.success) {
        setIsSubmitted(true);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full"></div>
          <div className="relative bg-emerald-500/10 p-6 rounded-full border-2 border-emerald-500/20">
            <CheckCircle2 className="h-16 w-16 text-emerald-400" />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-white">Review Sent!</h3>
          <p className="text-slate-400 max-w-xs mx-auto text-lg">
            Thank you for sharing your story. It will be live once our team
            verifies it.
          </p>
        </div>
        <Button
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="mt-4 border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl px-8"
        >
          Submit Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 py-6">
      <div className="space-y-6">
        {/* Name Input */}
        <div className="space-y-3">
          <Label
            htmlFor="name"
            className="text-slate-300 font-bold flex items-center gap-2 ml-1"
          >
            <User className="h-4 w-4 text-indigo-400" /> Full Name
          </Label>
          <Input
            id="name"
            placeholder="e.g. Rahul Sharma"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-14 bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl transition-all"
          />
        </div>

        {/* Role Input */}
        <div className="space-y-3">
          <Label
            htmlFor="role"
            className="text-slate-300 font-bold flex items-center gap-2 ml-1"
          >
            <Briefcase className="h-4 w-4 text-indigo-400" /> Role or Location
          </Label>
          <Input
            id="role"
            placeholder="e.g. Student from Delhi"
            required
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="h-14 bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl transition-all"
          />
        </div>

        {/* Rating Selector */}
        <div className="space-y-4 bg-slate-900/30 p-6 rounded-3xl border border-slate-800/50">
          <Label className="text-slate-300 font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-yellow-400" /> Your Rating
          </Label>
          <div className="flex gap-3 justify-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setFormData({ ...formData, rating: star })}
                className="relative group cursor-pointer transition-all duration-200 active:scale-90"
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  className={`h-10 w-10 transition-all duration-300 ${
                    (hoverRating || formData.rating) >= star
                      ? "text-yellow-400 fill-yellow-400 filter drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                      : "text-slate-700"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Experience Textarea */}
        <div className="space-y-3">
          <Label
            htmlFor="text"
            className="text-slate-300 font-bold flex items-center gap-2 ml-1"
          >
            <MessageSquare className="h-4 w-4 text-indigo-400" /> Your Story
          </Label>
          <Textarea
            id="text"
            placeholder="Tell us how JanSevaHelp helped you find schemes or services..."
            required
            rows={5}
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl transition-all resize-none p-4"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400 text-sm font-medium animate-shake">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-16 cursor-pointer bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black text-xl rounded-2xl shadow-xl shadow-indigo-600/20 transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:translate-y-0"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-6 w-6 animate-spin" /> Submitting...
          </>
        ) : (
          "Publish My Story"
        )}
      </Button>

      <p className="text-center text-slate-500 text-xs font-medium uppercase tracking-widest">
        100% Secure & Private
      </p>
    </form>
  );
}
