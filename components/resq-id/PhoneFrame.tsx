import Image from "next/image";

interface PhoneFrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}

/**
 * Editorial mobile device frame for displaying RESQ.ID portrait screens consistently.
 */
export default function PhoneFrame({
  src,
  alt,
  priority = false,
  className = "w-full max-w-[240px]",
  imageClassName = "",
  sizes = "(max-width: 768px) 60vw, 240px",
}: PhoneFrameProps) {
  return (
    <div
      className={`mx-auto rounded-[2rem] border-[6px] border-[#1a1c1c] bg-[#1a1c1c] p-1 shadow-xl ${className}`}
    >
      <div className="overflow-hidden rounded-[1.55rem] bg-[#1D1211]">
        <Image
          src={src}
          alt={alt}
          width={440}
          height={956}
          priority={priority}
          sizes={sizes}
          className={`w-full h-auto block object-cover ${imageClassName}`}
        />
      </div>
    </div>
  );
}

