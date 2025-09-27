import { useMemo } from "react";
import styles from '@/styles/components/ui/listTechStack.module.scss'
import { inter } from "@/lib/fonts";
type Props = {
  services: string[];
}

export default function ListTechStack({services}: Props) {
    const loopedList = useMemo(() => [...services, ...services], [services]);

    return (
      <div className={`${styles.heroListServicesCnt}`}>
        <ul className={`${styles.heroListRoller}`}>
          {loopedList.map((text, i) => (
            <li className={`${styles.heroListItem}`} key={i}>
              <div></div>
              <span className={`${inter.className}`}>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    );
}