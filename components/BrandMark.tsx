import Image from "next/image";

type Props = {
  size: number;
  priority?: boolean;
  className?: string;
};

/** Transparent trail symbol — sized by height (square canvas). */
export function BrandMark({ size, priority = false, className }: Props) {
  return (
    <Image
      src="/trailblaiz-logo.webp"
      alt="Trailblaiz"
      width={size}
      height={size}
      sizes={`${size}px`}
      priority={priority}
      className={className ?? "shrink-0"}
    />
  );
}
