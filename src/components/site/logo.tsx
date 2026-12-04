import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/brand/ds-logo.png";
import logoWhite from "@/assets/images/brand/ds-logo-white.png";

/**
 * Official GCME Digital Strategies logo.
 * Brand blue everywhere; the white version shows when what is directly behind it
 * is a hero photo or a dark section (group-data-[logo-light=true]/header, see header-shell.tsx).
 */
export function Logo() {
  const img = "h-8 w-auto sm:h-9 lg:h-10";
  return (
    <Link href="/" className="inline-flex shrink-0" aria-label="Great Commission Ministry Ethiopia, Digital Strategies, home">
      <Image src={logo} alt="" sizes="180px" loading="eager" className={`${img} group-data-[logo-light=true]/header:hidden`} />
      <Image src={logoWhite} alt="" sizes="180px" loading="eager" className={`${img} hidden group-data-[logo-light=true]/header:block`} />
    </Link>
  );
}
