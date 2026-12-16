
import Image from "next/image";

export default function Avatar() {
  return (
    <div className="relative mx-auto aspect-square w-[clamp(100px,18vw,280px)] overflow-hidden rounded-full border-2 border-white bg-neutral-900">
      <Image
        src="/assets/profile/avatar.png"
        alt="Sulav"
        fill
        priority
        className="object-cover"
        sizes="280px"
      />
    </div>
  );
}
