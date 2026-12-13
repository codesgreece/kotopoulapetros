import Image from "next/image";

export default function AthensSkyline() {
  return (
    <div className="relative w-full overflow-hidden" aria-hidden>
      <Image
        src="/images/athens-skyline.png"
        alt=""
        width={1600}
        height={280}
        className="mx-auto h-auto w-full max-w-5xl object-contain opacity-35 brightness-110 contrast-125"
        priority={false}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14110f] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#14110f] to-transparent" />
    </div>
  );
}
