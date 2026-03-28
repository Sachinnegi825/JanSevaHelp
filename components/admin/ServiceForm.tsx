"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { createService, updateService } from "@/app/actions/serviceActions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES, STATES } from "./FilterDropdowns";
import { IService, ServiceFormValues } from "@/lib/types";

export default function ServiceForm({
  defaultValues,
  serviceId,
}: {
  defaultValues?: Partial<ServiceFormValues>;
  serviceId?: string;
}) {
  const { register, handleSubmit, watch, setValue, reset } = useForm<Partial<ServiceFormValues>>({
    defaultValues: defaultValues || {},
  });

  const [imageBase64, setImageBase64] = useState(defaultValues?.imageUrl || "");
  const formData = watch();

  // 1. Auto-Slug Logic
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  // 2. Load from LocalStorage
  useEffect(() => {
    if (!serviceId) {
      const saved = localStorage.getItem("serviceFormDraft");
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(parsed).forEach((key) => setValue(key as keyof ServiceFormValues, parsed[key]));
        if (parsed.imageUrl) setImageBase64(parsed.imageUrl);
      }
    }
  }, [serviceId, setValue]);

  // 3. Save to LocalStorage
  useEffect(() => {
    if (!serviceId && Object.keys(formData).length > 0) {
      localStorage.setItem(
        "serviceFormDraft",
        JSON.stringify({ ...formData, imageUrl: imageBase64 }),
      );
    }
  }, [formData, imageBase64, serviceId]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImageBase64(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onSubmit = async (data: Partial<ServiceFormValues>) => {
    const { ageMin, incomeMax, occupation, state, ...baseData } = data;

    console.log("steps",data?.steps)

    const formattedData: Partial<IService> = {
      ...baseData,
      imageUrl: imageBase64,
      eligibility:
        typeof data.eligibility === "string"
          ? data.eligibility.split("\n").filter(Boolean)
          : [],
      documents:
        typeof data.documents === "string"
          ? data.documents.split("\n").filter(Boolean)
          : [],
     steps:
  typeof data.steps === "string"
    ? data.steps.split("\n").map(line => line.trim())
    : [],
      rules: {
        occupation: data.occupation,
        incomeMax: Number(data.incomeMax || 0),
        ageMin: Number(data.ageMin || 0),
        state: data.state,
      },
      faqs:
        typeof data.faqs === "string"
          ? data.faqs.split("\n").filter(Boolean).map((line: string) => {
              const [question, answer] = line.split("|");
              return { question: question?.trim() || "", answer: answer?.trim() || "" };
            })
          : [],
    };

    if (serviceId) await updateService(serviceId, formattedData);
    else await createService(formattedData);

    localStorage.removeItem("serviceFormDraft");
    alert("Saved Successfully!");
    if (!serviceId) reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 bg-white p-8 rounded-2xl border shadow-lg max-w-4xl mx-auto"
    >
      <h2 className="text-2xl font-bold border-b pb-4">
        Service/Scheme Editor
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          {...register("name")}
          placeholder="Name"
          required
          onChange={(e) => {
            setValue("name", e.target.value);
            setValue("slug", generateSlug(e.target.value));
          }}
        />
        <Input {...register("slug")} placeholder="Slug" required />
        <select
          {...register("type")}
          className="p-3 border rounded-xl bg-slate-50"
        >
          <option value="scheme">Scheme</option>
          <option value="service">Service</option>
        </select>
        <select
          {...register("category")}
          className="p-3 border rounded-xl bg-slate-50 w-full"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-2 font-semibold">Upload Image</label>
        <input type="file" onChange={handleImageChange} accept="image/*" />
        {imageBase64 && (
          <img src={imageBase64} className="h-20 mt-2 border" alt="preview" />
        )}
      </div>

      <Textarea {...register("summary")} placeholder="Summary" />
      <Textarea
        {...register("description")}
        placeholder="Long Description"
        rows={6}
      />

      <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 space-y-4">
        <h3 className="font-bold text-indigo-900">Rules & Eligibility</h3>
        <div className="grid grid-cols-2 gap-4">
          <Input {...register("ageMin")} type="number" placeholder="Min Age" />
          <Input
            {...register("incomeMax")}
            type="number"
            placeholder="Max Income"
          />
          <Input {...register("occupation")} placeholder="Occupation" />
          <select
            {...register("state")}
            className="p-3 border rounded-xl bg-slate-50 w-full"
          >
            <option value="all">All India</option>
            {STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Textarea
        {...register("eligibility")}
        placeholder="Eligibility criteria (One per line)"
        rows={3}
      />
      <Textarea
        {...register("documents")}
        placeholder="Documents (One per line)"
        rows={3}
      />
      <Textarea
        {...register("steps")}
        placeholder="Steps (One per line)"
        rows={4}
      />
      <Textarea
        {...register("faqs")}
        placeholder="FAQs (Question|Answer, one per line)"
        rows={3}
      />
      <Input
        {...register("officialLink")}
        placeholder="Official Link"
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input {...register("otherLink")} placeholder="Other Link" required />
        <div className="flex flex-col space-y-2">
          <Input {...register("introducedDate")} type="date" />
        </div>
      </div>

      <Button

        type="submit"
        className="w-full h-14 bg-indigo-600 font-bold text-lg"
      >
        {serviceId ? "Update" : "Publish"}
      </Button>
    </form>
  );
}
