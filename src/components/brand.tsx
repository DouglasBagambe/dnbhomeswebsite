import Image from "next/image";
import Link from "next/link";

export function BrandMark({ className = "" }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true">
    <Image src="/brand/homes-step-mark-square-pine.svg" width={120} height={120} alt="" />
  </span>;
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link className={`brand ${footer ? "footer-brand" : ""}`} href="/" aria-label="Homes home">
    <span className="brand-lockup" aria-hidden="true"><Image src="/brand/homes-by-db-horizontal-pine.svg" width={385} height={112} alt="" /></span>
  </Link>;
}
