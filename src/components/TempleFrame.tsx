import Image from "next/image";

// Photo in a pointed arch, like a Thai temple window, with a thin gold line inside the edge.
// The shape is an SVG mask stretched to the box, so it works at any size.
const arch = "M0 160V46C0 22 30 10 50 0c20 10 50 22 50 46v114Z";
const mask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 160' preserveAspectRatio='none'><path d='${arch}'/></svg>`,
)}")`;

type Props = { src: string | null; alt: string; sizes: string; priority?: boolean; className?: string; position?: string };

export function TempleFrame({ src, alt, sizes, priority, className = "", position = "center" }: Props) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-shell" style={{ maskImage: mask, WebkitMaskImage: mask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
        {src && <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />}
      </div>
      <svg aria-hidden viewBox="0 0 100 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-[10px] h-[calc(100%-20px)] w-[calc(100%-20px)] text-gold">
        <path d={arch} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.85" />
      </svg>
    </div>
  );
}
