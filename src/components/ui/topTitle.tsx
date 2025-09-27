
import styles from '@/styles/components/ui/topTitle.module.scss';
import { montserrat } from "@/lib/fonts";


export default function TopTitle({title} : {title: string}) {
    

    return (
        <div className={styles.container}>
            <div className={styles.left}>
                <div className={styles.sideFlag}></div>
            </div>
            <div className={`${montserrat.className} ${styles.titleCnt}`}>
                <h2>{title}</h2>
            </div>
            <div className={styles.right}>
                <div className={styles.sideFlag}></div>
            </div>
        </div>
    )
}