

import { IconType } from "react-icons";
import styles from "@/styles/components/ui/contactIcon.module.scss"
import { kurale } from "@/lib/fonts";

type Props = {
    icon: string | IconType;
    title: string;
    style?: string;
}

export default function ContactIcon({icon, title = 'icon', style}:Props) {
    
        const Icon = icon;

    return (
        <div className={`${styles.container} ${style} ${kurale.className}`} data-title={title}>
            <Icon  className={styles.icon} />
        </div>
    )
}