import Sidebar from "@/components/admin/Sidebar";

export default function PanelLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-zinc-100 text-zinc-900">
      <Sidebar />
      <div className="flex-1 min-w-0 p-4 md:p-8">{children}</div>
    </div>
  );
}
