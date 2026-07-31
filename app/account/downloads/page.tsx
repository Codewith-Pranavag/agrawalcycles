import { FileText, Download } from "lucide-react";

const FILES = [
  { name: "Invoice — Order #PW100501", type: "PDF", size: "82 KB" },
  { name: "User Manual — Cube Stereo Hybrid 120", type: "PDF", size: "3.4 MB" },
  { name: "Warranty Certificate", type: "PDF", size: "120 KB" },
  { name: "Assembly Guide", type: "PDF", size: "1.1 MB" },
];

export const metadata = { title: "Downloads" };

export default function DownloadsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Downloads</h1>
      <p className="mt-1 text-body">Invoices, manuals and documents linked to your account.</p>
      <ul className="mt-6 divide-y divide-line rounded-lg border border-line">
        {FILES.map((f) => (
          <li key={f.name} className="flex items-center gap-4 p-4">
            <div className="grid h-11 w-11 place-items-center rounded bg-brand/10 text-brand">
              <FileText className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-ink">{f.name}</p>
              <p className="text-sm text-muted">{f.type} · {f.size}</p>
            </div>
            <button className="flex items-center gap-1.5 text-sm font-medium text-brand hover:underline">
              <Download className="h-4 w-4" /> Download
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
