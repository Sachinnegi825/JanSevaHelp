"use server";

import { connectToDatabase } from "@/lib/mongodb";
import Service from "@/models/Service";
import { revalidatePath } from "next/cache";
import { IService } from "@/lib/types";
import { Types } from "mongoose";
import { cache } from "react";

// Interface for the MongoDB Document after .lean()
interface LeanService extends Omit<IService, '_id' | 'lastUpdated'> {
  _id: Types.ObjectId;
  lastUpdated?: Date | null;
}

// Local strict type for queries to avoid 'any' and 'FilterQuery' export issues
type QueryCondition = 
  | string 
  | number 
  | boolean 
  | RegExp 
  | { $regex: string | RegExp; $options?: string } 
  | { $in: (string | null | undefined)[] };

interface StrictServiceQuery {
  [key: string]: QueryCondition | StrictServiceQuery[] | undefined;
  $or?: StrictServiceQuery[];
  type?: string;
  category?: QueryCondition;
  slug?: string;
}

/**
 * Helper to convert Mongoose lean document to a plain IService object
 */
function mapToIService(doc: LeanService): IService {
  return {
    ...doc,
    _id: doc._id.toString(),
    lastUpdated: doc.lastUpdated ? doc.lastUpdated.toISOString() : null,
  } as IService;
}

// 1. CREATE
export async function createService(data: Partial<IService>): Promise<IService> {
  await connectToDatabase();
  const newService = await Service.create(data);
  revalidatePath('/admin/list');
  revalidatePath('/admin');
  return JSON.parse(JSON.stringify(newService));
}

// 2. GET ALL (Cached per request to prevent multiple DB queries)
export const getAllServices = cache(async (type?: 'scheme' | 'service'): Promise<IService[]> => {
  await connectToDatabase();
  const query: StrictServiceQuery = type ? { type } : {};
  const services = await Service.find(query).sort({ introducedDate: -1, lastUpdated: -1 }).lean<LeanService[]>();
  return services.map(mapToIService);
});

// 3. GET SINGLE
export async function getServiceBySlug(slug: string): Promise<IService | null> {
  await connectToDatabase();
  const query: StrictServiceQuery = { slug };
  const service = await Service.findOne(query).lean<LeanService>();
  if (!service) return null;
  return mapToIService(service);
}

// 3b. GET RELATED (uses cached getAllServices to avoid extra DB round-trips)
export async function getRelatedServices(
  category: string,
  excludeSlug: string,
  limit = 6
): Promise<IService[]> {
  const all = await getAllServices();
  const normalized = category.trim().toLowerCase();
  const sameCategory = all.filter(
    (s) => s.slug !== excludeSlug && s.category?.trim().toLowerCase() === normalized
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all.filter(
    (s) => s.slug !== excludeSlug && s.category?.trim().toLowerCase() !== normalized
  );
  return [...sameCategory, ...others].slice(0, limit);
}

// 4. ELIGIBILITY ENGINE
export async function checkEligibility(profile: { age: number; income: number }): Promise<IService[]> {
  await connectToDatabase();
  const query: StrictServiceQuery = { type: 'scheme' };
  const allSchemes = await Service.find(query).lean<LeanService[]>();
  return allSchemes
    .filter((s) => {
      if (!s.rules) return true;
      if (profile.age < (s.rules.ageMin || 0)) return false;
      if (profile.income > (s.rules.incomeMax || 99999999)) return false;
      return true;
    })
    .map(mapToIService);
}

// 5. DELETE
export async function deleteService(id: string): Promise<void> {
  await connectToDatabase();
  await Service.findByIdAndDelete(id);
  revalidatePath('/admin/list');
}

// 6. FILTERED SEARCH
export async function getFilteredServices(params: { 
  type?: string, 
  state?: string, 
  category?: string,
  search?: string,
  page?: number 
}): Promise<{ data: IService[], totalPages: number }> {
  await connectToDatabase();
  const limit = 10;
  const pageNumber = params.page || 1;
  const skip = (pageNumber - 1) * limit;

  const query: StrictServiceQuery = {};

  if (params.search) {
    const searchRegex = { $regex: params.search, $options: "i" };
    query.$or = [
      { name: searchRegex },
      { summary: searchRegex },
      { category: searchRegex },
      { description: searchRegex },
      { eligibility: searchRegex },
      { documents: searchRegex },
      { "faqs.question": searchRegex },
      { "faqs.answer": searchRegex },
    ];
  }

  if (params.type && params.type !== 'all') {
    query.type = params.type;
  }

  if (params.category && params.category !== 'all') {
    const escapedCategory = params.category.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.category = { $regex: new RegExp(`^${escapedCategory}$`, "i") };
  }

  if (params.state && params.state !== 'all') {
    query['rules.state'] = { $in: [params.state, 'all', 'All India', null, ''] };
  }

  const total = await Service.countDocuments(query);
  const services = await Service.find(query)
    .sort({ introducedDate: -1, lastUpdated: -1 })
    .skip(skip)
    .limit(limit)
    .lean<LeanService[]>();
  
  return {
    data: services.map(mapToIService),
    totalPages: Math.ceil(total / limit)
  };
}

// 7. UPDATE
export async function updateService(id: string, data: Partial<IService>): Promise<void> {
  await connectToDatabase();
  
  // Logic to handle conversion if data is coming from a form with raw strings
  const formattedData = {
    ...data,
    eligibility: typeof data.eligibility === 'string' 
      ? (data.eligibility as string).split('\n').filter(Boolean) 
      : data.eligibility,
    documents: typeof data.documents === 'string' 
      ? (data.documents as string).split('\n').filter(Boolean) 
      : data.documents,
    steps: typeof data.steps === 'string' 
      ? (data.steps as string).split('\n').filter(Boolean) 
      : data.steps,
    faqs: Array.isArray(data.faqs) 
      ? data.faqs 
      : (typeof data.faqs === 'string' 
          ? (data.faqs as string).split('\n').map((line: string) => {
              const [question, answer] = line.split('|');
              return { question, answer };
            }).filter(f => f.question && f.answer) 
          : data.faqs)
  };

  await Service.findByIdAndUpdate(id, formattedData);
  
  revalidatePath('/admin/list');
  if (data.slug) {
    revalidatePath(`/schemes/${data.slug}`);
    revalidatePath(`/services/${data.slug}`);
  }
}
