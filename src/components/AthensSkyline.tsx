import Image from "next/image";

export default function AthensSkyline() {
  return (
    <div className="relative w-full overflow-hidden" aria-hidden>
      <Image
        src="/images/athens-skyline.png"
        alt=""
        width={1600}
        height={280}
        className="mx-auto h-auto w-full max-w-5xl object-contain opacity-90"
        priority={false}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-warm-black to-transparent" />
    </div>
  );
}
