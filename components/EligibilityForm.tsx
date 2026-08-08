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
  ChevronDown,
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
    setResults(null); // Clear previous results

    try {
      const response = await fetch('/api/ai-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI matches');
      }

      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Error fetching AI matches:', error);
      // Fallback to empty if it fails (you could add a toast here in the future)
      setResults([]);
    } finally {
      setIsChecking(false);
    }
  }

  const resetForm = () => {
    reset();
    setResults(null);
  };

  // --- SUCCESS VIEW (Shows after matching) ---
  if (results) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-full mb-6 shadow-sm border border-emerald-100/50">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Great News!
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Based on your profile, Disha AI found{" "}
            <strong className="text-indigo-600 px-1">
              {results.length} matching schemes
            </strong>
            just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {results.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-indigo-100/60 hover:border-indigo-200 transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-5">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${scheme.bgColor} ${scheme.iconColor}`}>
                  {scheme.category}
                </span>
                <div className={`h-10 w-10 rounded-xl ${scheme.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Wallet className={`h-5 w-5 ${scheme.iconColor}`} />
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-indigo-700 transition-colors leading-snug">
                {scheme.name}
              </h3>
              <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed">
                {scheme.benefit}
              </p>
              <Link href={`/schemes/${scheme.id}`} className="mt-auto">
                <Button className="w-full h-12 bg-indigo-50 text-indigo-700 font-bold border-0 hover:bg-indigo-600 hover:text-white transition-colors rounded-xl">
                  View Full Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center border-t border-slate-100 pt-8">
          <Button
            variant="ghost"
            onClick={resetForm}
            className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 font-bold px-6 py-6 rounded-xl transition-colors cursor-pointer"
          >
            <RefreshCw className="mr-2 h-4 w-4" /> Check for another family member
          </Button>
        </div>
      </div>
    );
  }

  // --- FORM VIEW (Pure Tailwind + Native HTML) ---
  return (
    <div className="bg-white p-6 md:p-10 lg:p-12 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* State */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              State
            </label>
            <div className="relative group">
              <select
                {...register("state")}
                className={`w-full h-14 rounded-xl px-4 pr-10 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer text-slate-700 font-semibold hover:border-indigo-300 ${
                  errors.state
                    ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                }`}
              >
                <option value="">Select your state</option>
                <option value="UP">Uttar Pradesh</option>
                <option value="MH">Maharashtra</option>
                <option value="BR">Bihar</option>
                <option value="MP">Madhya Pradesh</option>
                <option value="OTHER">Other</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
            </div>
            {errors.state && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.state.message}
              </p>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              Age
            </label>
            <input
              type="number"
              placeholder="e.g. 25"
              {...register("age")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all text-slate-700 font-semibold hover:border-indigo-300 ${
                errors.age
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              }`}
            />
            {errors.age && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.age.message}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              Gender
            </label>
            <div className="relative group">
              <select
                {...register("gender")}
                className={`w-full h-14 rounded-xl px-4 pr-10 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer text-slate-700 font-semibold hover:border-indigo-300 ${
                  errors.gender
                    ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                }`}
              >
                <option value="">Select gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
            </div>
            {errors.gender && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.gender.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              Category
            </label>
            <div className="relative group">
              <select
                {...register("category")}
                className={`w-full h-14 rounded-xl px-4 pr-10 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer text-slate-700 font-semibold hover:border-indigo-300 ${
                  errors.category
                    ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                }`}
              >
                <option value="">Select category</option>
                <option value="GEN">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
            </div>
            {errors.category && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.category.message}
              </p>
            )}
          </div>

          {/* Occupation */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              Occupation
            </label>
            <div className="relative group">
              <select
                {...register("occupation")}
                className={`w-full h-14 rounded-xl px-4 pr-10 text-base bg-slate-50 border outline-none transition-all appearance-none cursor-pointer text-slate-700 font-semibold hover:border-indigo-300 ${
                  errors.occupation
                    ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                }`}
              >
                <option value="">Select occupation</option>
                <option value="FARMER">Farmer</option>
                <option value="STUDENT">Student</option>
                <option value="BUSINESS">Business / Self-Employed</option>
                <option value="UNEMPLOYED">Unemployed</option>
                <option value="OTHER">Other</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
            </div>
            {errors.occupation && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.occupation.message}
              </p>
            )}
          </div>

          {/* Income */}
          <div>
            <label className="block text-slate-700 font-bold text-sm tracking-wide mb-2 uppercase">
              Annual Income (₹)
            </label>
            <input
              type="number"
              placeholder="e.g. 250000"
              {...register("income")}
              className={`w-full h-14 rounded-xl px-4 text-base bg-slate-50 border outline-none transition-all text-slate-700 font-semibold hover:border-indigo-300 ${
                errors.income
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  : "border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              }`}
            />
            {errors.income && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-500" /> {errors.income.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Area */}
        <div className="pt-8 border-t border-slate-100">
          <Button
            type="submit"
            disabled={isChecking}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold h-16 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center disabled:opacity-80 cursor-pointer hover:-translate-y-1 hover:shadow-indigo-600/40"
          >
            {isChecking ? (
              <>
                <Loader2 className="mr-3 h-5 w-5 animate-spin" /> Scanning Database...
              </>
            ) : (
              <>
                Find My Schemes <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
          <p className="text-center text-xs font-semibold text-slate-400 mt-5 uppercase tracking-widest">
            Your data is 100% safe & not stored
          </p>
        </div>
      </form>
    </div>
  );
}
