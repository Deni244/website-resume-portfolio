import Image from "next/image";
import { montserrat } from "@/lib/fonts";
import styles from '@/styles/components/ui/TextTitle.module.scss'


type Props = {
    img: string,
    title: string,
}

export default function TextTitle({img, title}: Props) {
    
    return (
        <div className={`${styles.contaier} ${montserrat.className}`}>
            <div>
                <Image
                className={styles.image}
                    src={img} 
                    alt={title}
                    width={50}
                    height={50}
                />
            <h2>{title}</h2>
            </div>
            <hr className={styles.line}/>
        </div>
    )
}