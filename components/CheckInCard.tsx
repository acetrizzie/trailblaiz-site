import Image from "next/image";

export function CheckInCard() {
  return (
    <div className="relative mx-auto flex w-full max-w-[260px] flex-col items-center lg:max-w-[300px]">
      <Image
        src="/hero-post-walk-phone-v2.webp"
        alt="Sample Trailblaiz post-walk summary on iPhone, with a reflection, walk stats, and themes."
        width={588}
        height={1200}
        className="relative h-auto w-full"
      />
    </div>
  );
}
