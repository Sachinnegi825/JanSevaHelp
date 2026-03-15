import { connectToDatabase } from "@/lib/mongodb";
import Service from "@/models/Service";
import ServiceForm from "@/components/admin/ServiceForm";
import { FAQ } from "@/lib/types";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await connectToDatabase();
  const service = await Service.findById(id).lean();
  if (!service) return <div>Not found</div>;

  // Flatten the nested object for the form
  const defaultValues = {
    ...service,
    _id: id,
    ageMin: service.rules?.ageMin,
    incomeMax: service.rules?.incomeMax,
    occupation: service.rules?.occupation,
    state: service.rules?.state,
    introducedDate: service.introducedDate,
    eligibility: service.eligibility?.join("\n"),
    documents: service.documents?.join("\n"),
    steps: service.steps?.join("\n"),
    faqs: service.faqs?.map((f: FAQ) => `${f.question}|${f.answer}`).join("\n"),
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <ServiceForm defaultValues={defaultValues} serviceId={id} />
    </div>
  );
}
