import { Reveal } from "./reveal";

export const btn = {
  base:
    "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] px-6 text-[15px] font-semibold tracking-tight transition-all duration-300 ease-out-expo disabled:cursor-not-allowed disabled:opacity-60",
  primary:
    "bg-leaf text-ink shadow-[0_8px_30px_-8px_rgba(43,212,43,0.55)] hover:bg-leaf-hover hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px_rgba(43,212,43,0.7)] active:translate-y-0",
  outline:
    "border border-bone/30 text-bone backdrop-blur-sm hover:border-leaf hover:text-leaf",
};

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-steel sm:tracking-[0.28em] ${className}`}
    >
      <span aria-hidden className="h-px w-8 bg-leaf" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-5 font-serif text-4xl leading-[1.05] font-medium tracking-tight text-balance text-bone sm:text-5xl lg:text-[3.5rem]"
      >
        {title}
      </h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-pretty text-steel">{lead}</p>}
    </Reveal>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-leaf" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8l-5.3 2.9 1.2-5.9L1.4 7.7l6-.7z" />
        </svg>
      ))}
    </span>
  );
}
