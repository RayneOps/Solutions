import Link from "next/link";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link className={`brand ${className}`} href="/" aria-label="RayneOps home">
      <span className="brand-symbol" aria-hidden>R</span>
      <span>
        RAYNE<span className="brand-light">OPS</span>
      </span>
    </Link>
  );
}
