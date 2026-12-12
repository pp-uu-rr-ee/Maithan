import Image from "next/image";

// The shop's logo (public/images/logo.png, trimmed copy without the empty margins).
// The surrounding link carries the accessible name, so the image itself is decorative.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-cropped.png"
      alt=""
      width={760}
      height={520}
      priority
      className={`h-[48px] w-auto ${className}`}
    />
  );
}
