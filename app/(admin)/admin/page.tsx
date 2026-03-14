import { getAllServices } from "@/app/actions/serviceActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, BookOpen, Settings, Users } from "lucide-react";
import { IService } from "@/lib/types";
import { ReactNode } from "react";

export default async function AdminDashboard() {
  const services = await getAllServices();

  const stats = {
    total: services.length,
    schemes: services.filter((s: IService) => s.type === "scheme").length,
    services: services.filter((s: IService) => s.type === "service").length,
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Items"
          count={stats.total}
          icon={<Settings className="h-6 w-6 text-indigo-600" />}
        />
        <StatCard
          title="Schemes"
          count={stats.schemes}
          icon={<ShieldCheck className="h-6 w-6 text-emerald-600" />}
        />

        <StatCard
          title="Services"
          count={stats.services}
          icon={<Users className="h-6 w-6 text-violet-600" />}
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  count,
  icon,
}: {
  title: string;
  count: number;
  icon: ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{count}</div>
      </CardContent>
    </Card>
  );
}
