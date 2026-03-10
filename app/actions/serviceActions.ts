"use server";

import { connectToDatabase } from "@/lib/mongodb";
import Service from "@/models/Service";
import { revalidatePath } from "next/cache";

// 1. CREATE (Fixed to return plain object)
export async function createService(data: any) {
  await connectToDatabase();
  
  // Create the document
  const newService = await Service.create(data);
  
  // revalidate the admin pages so the UI updates
  revalidatePath('/admin/list');
  revalidatePath('/admin');

  // Convert to plain object before returning to Client Component
  return JSON.parse(JSON.stringify(newService));
}

// 2. GET ALL (Fixed with .lean() and string conversion)
export async function getAllServices(type?: 'scheme' | 'guide' | 'service') {
  await connectToDatabase();
  const query = type ? { type } : {};
  
  const services = await Service.find(query).lean();
  
  return services.map(s => ({
    ...s,
    _id: (s as any)._id.toString(),
    lastUpdated: (s as any).lastUpdated ? (s as any).lastUpdated.toISOString() : null,
  }));
}

// 3. GET SINGLE (Fixed with .lean())
export async function getServiceBySlug(slug: string) {
  await connectToDatabase();
  const service = await Service.findOne({ slug }).lean();
  
  if (!service) return null;

  return {
    ...service,
    _id: (service as any)._id.toString(),
    lastUpdated: (service as any).lastUpdated ? (service as any).lastUpdated.toISOString() : null,
  };
}

// 4. ELIGIBILITY ENGINE (Fixed to be POJO compatible)
export async function checkEligibility(profile: any) {
  await connectToDatabase();
  // Using lean() to ensure we get plain objects, not Mongoose Documents
  const allSchemes = await Service.find({ type: 'scheme' }).lean();
  
  return allSchemes.filter((s: any) => {
    if (!s.rules) return true;
    if (profile.age < (s.rules.ageMin || 0)) return false;
    if (profile.income > (s.rules.incomeMax || 99999999)) return false;
    return true;
  }).map(s => ({
    ...s,
    _id: (s as any)._id.toString()
  }));
}

// 5. DELETE
export async function deleteService(id: string) {
  await connectToDatabase();
  await Service.findByIdAndDelete(id);
  revalidatePath('/admin/list');
}

// Replace your getFilteredServices with this:
export async function getFilteredServices(params: { 
  type?: string, 
  state?: string, 
  category?: string,
  search?: string,
  page?: number 
}) {
  await connectToDatabase();
  
  const limit = 10;
  const pageNumber = params.page || 1;
  const skip = (pageNumber - 1) * limit;

  let query: any = {};

  // 1. Search Logic
  if (params.search) {
    query.$or =[
      { name: { $regex: params.search, $options: "i" } },
      { summary: { $regex: params.search, $options: "i" } }
    ];
  }

  // 2. Type Filter
  if (params.type && params.type !== 'all') {
    query.type = params.type;
  }

  // 3. ✨ FIXED: Case-Insensitive Category Filter ✨
  if (params.category && params.category !== 'all') {
    // This makes sure "Agriculture" matches "agriculture" and "AGRICULTURE"
    query.category = { $regex: new RegExp(`^${params.category}$`, "i") };
  }

  // 4. Smart State Filter 
  if (params.state && params.state !== 'all') {
    query['rules.state'] = { $in:[params.state, 'all', 'All India', null, ''] };
  }

  const total = await Service.countDocuments(query);

  const services = await Service.find(query)
    .sort({ lastUpdated: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
  
  return {
    data: services.map(s => ({ 
      ...s, 
      _id: (s as any)._id.toString(),
      lastUpdated: (s as any).lastUpdated ? (s as any).lastUpdated.toISOString() : null
    })),
    totalPages: Math.ceil(total / limit)
  };
}

// Add this to your serviceActions.ts
export async function getPaginatedServices(params: {
  type?: string,
  state?: string, // New filter
  category?: string, // New filter
  page: number
}) {
  await connectToDatabase();
  const limit = 10;
  const skip = (params.page - 1) * limit;

  let query: any = {};
  if (params.type && params.type !== 'all') query.type = params.type;
  if (params.state) query['rules.state'] = params.state;
  if (params.category) query.category = params.category;

  const total = await Service.countDocuments(query);
  const services = await Service.find(query).sort({ lastUpdated: -1 }).skip(skip).limit(limit).lean();

  return {
    data: services.map(s => ({ ...s, _id: s._id.toString() })),
    totalPages: Math.ceil(total / limit)
  };
}

// Add this to your existing actions
export async function updateService(id: string, data: any) {
  await connectToDatabase();
  
  // Clean up data before saving (same logic as create)
  const formattedData = {
    ...data,
    eligibility: typeof data.eligibility === 'string' ? data.eligibility.split('\n') : data.eligibility,
    documents: typeof data.documents === 'string' ? data.documents.split('\n') : data.documents,
    steps: typeof data.steps === 'string' ? data.steps.split('\n') : data.steps,
    rules: {
      occupation: data.occupation,
      incomeMax: Number(data.incomeMax || 0),
      ageMin: Number(data.ageMin || 0),
      state: data.state,
    },
    faqs: Array.isArray(data.faqs) ? data.faqs : data.faqs?.split('\n').map((line: string) => {
      const [question, answer] = line.split('|');
      return { question, answer };
    })
  };

  await Service.findByIdAndUpdate(id, formattedData);
  revalidatePath('/admin/list');
}