import { Metadata } from "next";
import ServiceDetailView, {
  buildServiceMetadata,
} from "@/components/detail/ServiceDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildServiceMetadata(slug, "hi");
}

export default async function HindiServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailView slug={slug} lang="hi" />;
}
