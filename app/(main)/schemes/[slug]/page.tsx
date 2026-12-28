import { Metadata } from "next";
import SchemeDetailView, {
  buildSchemeMetadata,
} from "@/components/detail/SchemeDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildSchemeMetadata(slug, "en");
}

export default async function SchemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SchemeDetailView slug={slug} lang="en" />;
}
