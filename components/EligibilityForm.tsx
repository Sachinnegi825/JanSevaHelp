"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import {
  Loader2,
  CheckCircle2,
  ArrowRight,
  Wallet,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { POPULAR_SCHEMES } from "@/lib/constants";

// 1. Define the Validation Rules
const formSchema = z.object({
  state: z.string().min(1, "Please select your state"),
  age: z
    .string()
    .min(1, "Age is required")
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) > 0,
      "Enter a valid age",
    ),
  gender: z.string().min(1, "Please select your gender"),
  category: z.string().min(1, "Please select your category"),
  occupation: z.string().min(1, "Please select your occupation"),
  income: z
    .string()
    .min(1, "Income is required")
    .refine((val) => !isNaN(Number(val)), "Enter a valid amount"),
});

// TypeScript type based on our schema
type FormData = z.infer<typeof formSchema>;

export default function EligibilityForm() {
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<typeof POPULAR_SCHEMES | null>(null);

  // 2. Initialize the Form without complex wrappers
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  // 3. Handle Form Submission
  async function onSubmit(values: FormData) {
    setIsChecking(true);

    // Simulate Engine matching time (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Set the results to show the success view
    setResults(POPULAR_SCHEMES);
    setIsChecking(false);
  }

  const resetForm = () => {
    reset();
    setResults(null);
  };

  // --- SUCCESS VIEW (Shows after matching) ---
  if (results) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-6 shadow-inner">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Great News!
          </h2>
          <p className="text-lg text-slate-600">
            Based on your profile, you are eligible for{" "}
            <strong className="text-indigo-600">
              {results.length} schemes
            </strong>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {results.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-300 transition-all flex flex-col group"
            >
              <div className="flex justify-between items-start mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${scheme.bgColor} ${scheme.iconColor}`}
                >
                  {scheme.category}
                </span>
                <Wallet
                  className={`h-6 w-6 ${scheme.iconColor} group-hover:scale-110 transition-transform`}
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {scheme.name}
              </h3>
              <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                {scheme.benefit}
              </p>
              <Link href={`/schemes/${scheme.id}`} className="mt-auto">
                <Button className="w-full bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-600 hover:text-white transition-colors">
                  View Full Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="ghost"
            onClick={resetForm}
            className="text-slate-500 hover:text-indigo-600 font-medium"
          >
            <RefreshCw className="mr-2 h-4 w-4" /> Check for another family
            member
          </Button>
        </div>
      </div>
    );
  }

  // --- FORM VIEW (Pure Tailwind + Native HTML) ---
  return (
    <div className="bg-white p-6 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/50 backdrop-blur-xl relative">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* State */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Select State
            </label>
            <select
              {...register("state")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer ${
                errors.state
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            >
              <option value="">Where do you live?</option>
              <option value="UP">Uttar Pradesh</option>
              <option value="MH">Maharashtra</option>
              <option value="BR">Bihar</option>
              <option value="MP">Madhya Pradesh</option>
              <option value="OTHER">Other</option>
            </select>
            {errors.state && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.state.message}
              </p>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Your Age
            </label>
            <input
              type="number"
              placeholder="e.g. 25"
              {...register("age")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all ${
                errors.age
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            />
            {errors.age && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.age.message}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Gender
            </label>
            <select
              {...register("gender")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer ${
                errors.gender
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            >
              <option value="">Select gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.gender.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Caste Category
            </label>
            <select
              {...register("category")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer ${
                errors.category
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            >
              <option value="">Select category</option>
              <option value="GEN">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Occupation */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Current Occupation
            </label>
            <select
              {...register("occupation")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer ${
                errors.occupation
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            >
              <option value="">Select occupation</option>
              <option value="FARMER">Farmer</option>
              <option value="STUDENT">Student</option>
              <option value="BUSINESS">Business / Self-Employed</option>
              <option value="UNEMPLOYED">Unemployed</option>
              <option value="OTHER">Other</option>
            </select>
            {errors.occupation && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.occupation.message}
              </p>
            )}
          </div>

          {/* Income */}
          <div>
            <label className="block text-slate-700 font-semibold text-base mb-2">
              Annual Family Income (₹)
            </label>
            <input
              type="number"
              placeholder="e.g. 250000"
              {...register("income")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all ${
                errors.income
                  ? "border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              }`}
            />
            {errors.income && (
              <p className="text-red-500 text-sm mt-1.5 font-medium">
                {errors.income.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Area */}
        <div className="pt-8 border-t border-slate-100">
          <Button
            type="submit"
            disabled={isChecking}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold h-16 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center disabled:opacity-80"
          >
            {isChecking ? (
              <>
                <Loader2 className="mr-3 h-6 w-6 animate-spin" /> Matching
                rules...
              </>
            ) : (
              <>
                Find My Schemes <ArrowRight className="ml-2 h-6 w-6" />
              </>
            )}
          </Button>
          <p className="text-center text-sm font-medium text-slate-500 mt-5">
            Your data is 100% safe. We do not store personal identifiers.
          </p>
        </div>
      </form>
    </div>
  );
}
