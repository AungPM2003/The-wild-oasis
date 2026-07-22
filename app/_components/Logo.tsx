import Image from "next/image";
import Link from "next/link";
import {JSX} from "react";

function Logo():JSX.Element {
  return (
    <Link href="/" className="flex items-center gap-4 z-10">
      <Image src="/logo.png" width="60" height="60" alt="the wild oasis"/>
      <span className="text-xl font-semibold text-primary-100">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
