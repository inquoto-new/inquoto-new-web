import Image from "next/image";
import { site } from "@/content/site";

export default function Logo({ width }: { width: number }) {
  const height = Math.round((width * 157) / 551);
  return <>
    <Image className="logo-light" src="/brand/logo-blue.png" alt={site.name} width={width} height={height} />
    <Image className="logo-dark" src="/brand/logo-white.png" alt={site.name} width={width} height={height} />
  </>;
}
