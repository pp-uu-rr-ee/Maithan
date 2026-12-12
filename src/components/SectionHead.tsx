import { Ornament } from "./Ornament";

type Props = { label: string; title: string; center?: boolean; className?: string };

// Gold label, serif heading and the lotus ornament, used at the top of each section.
export function SectionHead({ label, title, center = false, className = "" }: Props) {
  return (
    <div className={`${center ? "flex flex-col items-center text-center" : ""} ${className}`}>
      <p className="kicker">{label}</p>
      <h2 className="h2 mt-5 text-ink [.on-dark_&]:text-cream">{title}</h2>
      <Ornament className={`mt-6 ${center ? "justify-center" : ""}`} />
    </div>
  );
}
