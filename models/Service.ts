import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  // General Info
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  type: { type: String, enum: ['scheme', 'service'], required: true },
  category: { type: String, required: true }, // e.g., 'agriculture', 'identity', 'housing'
  
  // Content
  summary: String,
  description: { type: String }, // Long form content
    imageUrl: { type: String }, // Store the direct image URL here

  
  // Logic (For Eligibility Engine)
  eligibility: [String], // Simple text list for display
  rules: {
    occupation: String,
    incomeMax: Number,
    ageMin: Number,
    state: String
  },
  
  // Guides & Steps
  documents: [String],
  steps: [String],
  
  // Official Info
  officialLink: { type: String, required: true },
  otherLink:{ type: String }, // For guides, this can be a PDF or video link
  introducedDate: { type: String }, // Format: YYYY-MM-DD
  
  // SEO & Maintenance
  faqs: [{ question: String, answer: String }],
  hi: {
    name: String,
    summary: String,
    description: String,
    eligibility: [String],
    documents: [String],
    steps: [String],
    faqs: [{ question: String, answer: String }],
  },
  lastUpdated: { type: Date, default: Date.now }
});

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);