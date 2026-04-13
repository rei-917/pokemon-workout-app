import PokemonCard from "@/components/PokemonCard";
import XPBar from "@/components/XPBar";
import Image from "next/image";

export default function TopPage() {
  return (
    <>
      <Image
        src="/images/title.png"
        alt="ポケモン筋トレアプリ"
        width={300}
        height={50}
        className="mx-auto"
      />
      <PokemonCard />
      <XPBar />
    </>
  );
}
