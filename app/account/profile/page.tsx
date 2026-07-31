"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

export default function ProfilePage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Profile</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Profile updated");
        }}
        className="mt-6 max-w-2xl space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="First Name" defaultValue="Rahul" />
          <Field label="Last Name" defaultValue="Kaushik" />
          <Field label="Email" defaultValue="rahul.kaushik@acme.in" type="email" />
          <Field label="Phone" defaultValue="(+91) 9876-543-210" />
        </div>
        <Field label="Date of Birth" type="date" />
        <div>
          <h2 className="mb-4 mt-8 font-display text-lg font-bold text-ink">
            Change Password
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Current Password" type="password" />
            <Field label="New Password" type="password" />
          </div>
        </div>
        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
}

function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input type={type} defaultValue={defaultValue} className="field" />
    </label>
  );
}
