import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <Link href="/" className="my-5">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </Link>
        <nav className="space-y-4">
          <Link href="/admin" className="block p-2 hover:bg-slate-800 rounded">
            Dashboard
          </Link>
          <Link
            href="/admin/add"
            className="block p-2 hover:bg-slate-800 rounded"
          >
            Add New Service
          </Link>
          <Link
            href="/admin/list"
            className="block p-2 hover:bg-slate-800 rounded"
          >
            Manage Content
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
