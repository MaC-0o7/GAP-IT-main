import Image from "next/image";

export function BrandLogo({ alt = "MaintainXpert logo", className = "" }: { alt?: string; className?: string }) {
  return <Image src="/maintainxpert-mx.png" alt={alt} width={565} height={691} className={className} />;
}
