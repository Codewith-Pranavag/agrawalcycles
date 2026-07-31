"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { PageTitle, Card } from "@/components/admin/widgets";

export default function AdminSettingsPage() {
  return (
    <div>
      <PageTitle title="Settings" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Settings saved");
        }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        <Card title="Store Details">
          <div className="space-y-4">
            <Field label="Store Name" defaultValue="Agrawal Cycles" />
            <Field label="Support Email" defaultValue="support@agrawalcycles.com" />
            <Field label="Phone" defaultValue="(+91) 9876-543-210" />
            <Field label="Currency" defaultValue="USD ($)" />
          </div>
        </Card>
        <Card title="Shipping & Tax">
          <div className="space-y-4">
            <Field label="Free Shipping Threshold" defaultValue="99" />
            <Field label="Flat Shipping Rate" defaultValue="15" />
            <Field label="Tax Rate (%)" defaultValue="8" />
            <Field label="Default Delivery Time" defaultValue="2-3 business days" />
          </div>
        </Card>
        <div className="lg:col-span-2">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input defaultValue={defaultValue} className="field" />
    </label>
  );
}
