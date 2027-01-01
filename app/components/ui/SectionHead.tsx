import type { ReactNode } from "react";

/** Big heading on the left, a plain line and an optional button on the right. */
export function SectionHead({ title, text, children, quiet = "text-slate" }: { title: string; text?: ReactNode; children?: ReactNode; quiet?: string }) {
  return (
    <div className="reveal grid items-end gap-x-16 gap-y-5 md:grid-cols-[1.5fr_1fr]">
      <h2 className="title-section">{title}</h2>
      {(text || children) && (
        <div className="md:pb-1.5">
          {text && <p className={`text-lg md:text-xl ${quiet}`}>{text}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      )}
    </div>
  );
}
