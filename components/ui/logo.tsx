import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex" aria-label="Cruip">
      <Image src="/images/logo.png" alt="Logo" width={48} height={48} />
    </Link>
  );
}
