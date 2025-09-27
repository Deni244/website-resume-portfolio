import CustomIcon from "@/components/ui/customIcon";
import { montserrat } from "@/lib/fonts";
import styles from "@/styles/components/ui/flagTitle.module.scss"
type Props = {
    title: string;
    icon?: string;
    style?: string;
}

export default function FlagTitle({title, icon, style}:Props) {
    return(
        <div className={`${styles.container} ${montserrat.className} ${style}`}>
            <div className={styles.firstBlock}>
                <h2>{title}</h2>
                {
                    icon ? 
                    <CustomIcon icon={icon} title={title} />
                    : null
                }
            </div>
            <div className={styles.secondBlock}>
                <div></div>
            </div>
        
        </div>
    )
}