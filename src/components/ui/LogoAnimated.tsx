
import styles from '@/styles/components/ui/logoAnimated.module.scss'
import { rubikDirt } from "@/lib/fonts";
export default function LogoAnimated() {
  return (
    <div className={`${styles.container} ${rubikDirt.className}`}>
      <span className={`${styles.letter1} ${styles.pulse}`}>R</span>
      <span className={`${styles.letter2} ${styles.pulse} ${styles.delay}`}>M</span>
    </div>
  );
}