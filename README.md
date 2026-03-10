# JanSevaHelp 🇮🇳

**JanSevaHelp** is a modern, comprehensive platform designed to bridge the gap between Indian citizens and government welfare schemes. It provides a user-friendly interface to discover, understand, and check eligibility for various central and state government schemes, guides, and services.

---

## 🚀 Key Features

### 🔍 Scheme & Service Explorer
- **Categorized Discovery:** Browse schemes by category (Agriculture, Healthcare, Housing, Education, etc.).
- **Smart Filtering:** Filter by state, service type (Scheme, Guide, Service), and searchable keywords.
- **Detailed Content:** Comprehensive information including benefits, required documents, application steps, and FAQs.

### ⚖️ Eligibility Engine
- **Profile-Based Matching:** A secure tool where users provide basic profile information (age, income, occupation, etc.) to instantly see qualifying schemes.
- **Privacy Focused:** Designed to function without requiring sensitive personal identifiers like Aadhaar numbers.

### 🛠️ Admin Dashboard (CMS)
- **Secure Management:** Protected admin portal for content managers.
- **Full CRUD Operations:** Create, Read, Update, and Delete capabilities for all schemes and services.
- **Advanced Controls:** Manage complex eligibility rules, document lists, and multi-step application guides.

### 📈 SEO & Performance
- **Dynamic Sitemap:** Automatically generated sitemap for better search engine visibility.
- **Robots.txt:** Configured for optimal crawling.
- **Modern Performance:** Built on Next.js 16 for lightning-fast page loads and SEO-friendly Server-Side Rendering (SSR).

---

## 💻 Tech Stack

- **Frontend:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) / [shadcn/ui](https://ui.shadcn.com/)
- **Backend:** Next.js Server Actions
- **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
- **Icons & UI:** [Lucide React](https://lucide.dev/), [Embla Carousel](https://www.embla-carousel.com/)
- **AI Integration:** [Google Generative AI (Gemini)](https://ai.google.dev/) (Infrastructure ready)

---

## 📁 Project Structure

```text
├── app/                  # Next.js App Router (Pages, Layouts, API)
│   ├── (admin)/          # Admin Dashboard routes
│   ├── (main)/           # Public-facing website routes
│   ├── actions/          # Server Actions for DB operations
│   └── api/              # API endpoints (Auth, etc.)
├── components/           # Reusable UI & Business components
│   ├── admin/            # Admin-specific components
│   ├── home/             # Homepage sections
│   └── ui/               # Base UI components (shadcn)
├── lib/                  # Utilities, constants, and DB config
├── models/               # Mongoose schemas (MongoDB)
├── public/               # Static assets
└── types/                # TypeScript type definitions
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 20.x or higher
- MongoDB Atlas account or local MongoDB instance

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/jansevahelp.git
   cd jansevahelp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   ADMIN_PASSWORD=your_secure_admin_password
   GEMINI_API_KEY=your_google_ai_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

---

## 📊 Database Schema

The project uses a flexible `Service` model in MongoDB that supports:
- **Metadata:** Name, Slug, Type, Category.
- **Content:** Summary, Long-form Description, Image URLs.
- **Eligibility Rules:** State, Age Min/Max, Income Max, Occupation.
- **Actionable Info:** Required documents, Step-by-step guides, Official links.
- **Maintenance:** FAQs and Last Updated timestamps.

---

## 🗺️ Roadmap
- [ ] Integration of Gemini AI for natural language scheme discovery.
- [ ] Multi-language support (Hindi, Marathi, etc.).
- [ ] User accounts for saving "Favorite" schemes.
- [ ] Real-time notifications for scheme deadline updates.
