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
  return buildSchemeMetadata(slug, "hi");
}

export default async function HindiSchemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SchemeDetailView slug={slug} lang="hi" />;
}
