
import styles from "@/styles/components/ui/title3D.module.scss";
import { rubikDirt } from "@/lib/fonts";
type Props = {
  text: string;
}

export default function Title3D({text} : Props) {
    const letters = text.split("");

  return (
    <div className={`${styles.wrapper} ${rubikDirt.className}`}>
      {letters.map((letter, i) => (
        <span key={i} className={letter === " " ? styles.space : styles.letter}>
            {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </div>
  );
}