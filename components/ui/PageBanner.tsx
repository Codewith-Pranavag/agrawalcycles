import { Breadcrumb, type Crumb } from "./Breadcrumb";

const DEFAULT_BG =
  "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1920&q=80";

/** Dark image banner with centered title + breadcrumb, used on every inner page. */
export function PageBanner({
  title,
  crumbs,
  image = DEFAULT_BG,
}: {
  title: string;
  crumbs: Crumb[];
  image?: string;
}) {
  return (
    <section
      className="relative flex min-h-[220px] items-center justify-center bg-cover bg-center lg:min-h-[300px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-ink/75" />
      <div className="container-pw relative flex flex-col items-center text-center">
        <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        <Breadcrumb items={crumbs} light className="mt-4" />
      </div>
    </section>
  );
}
