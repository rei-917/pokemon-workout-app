import Image from "next/image";
import styles from "./card.module.css";

//ポケモンの画像と名前、トップと図鑑で使い回す
export default function PokemonCard() {
  return (
    <div className={styles.cardWrapper}>
      <Image
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
        alt=""
        width={200}
        height={200}
        loading="eager"
      />
      <p className="font-bold text-lg">フシギダネ</p>
    </div>
  );
}
