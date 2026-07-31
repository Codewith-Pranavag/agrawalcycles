import { Button } from "./Button";

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  actionHref,
}: {
  icon: React.ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="grid h-20 w-20 place-items-center rounded-full bg-surface text-brand">
        {icon}
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-body">{message}</p>
      {actionLabel && actionHref && (
        <Button href={actionHref} className="mt-8">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
