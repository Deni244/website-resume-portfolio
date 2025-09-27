import Image from "next/image";
import { IconType } from "react-icons";

import styles from "@/styles/components/ui/customIcon.module.scss"

type Props = {
    icon: string | IconType;
    title: string;
}

export default function CustomIcon({icon, title = 'icon'}:Props) {
    const Icon = icon;
    return (
        <div className={styles.iconContainer}>
                            {
                                typeof icon === 'string'? 
                                <Image 
                                className={styles.image}
                                src={icon as string}
                                alt={title}
                                width={24}
                                height={24}
                                /> : icon as IconType ? <Icon className={styles.icon}/>  : null
                            }
                        </div>
    )
}