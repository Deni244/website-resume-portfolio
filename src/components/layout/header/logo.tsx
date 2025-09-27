import Link from 'next/link';  
import styles from '@/styles/layout/header/logo.module.scss';
import { rubikDirt } from "@/lib/fonts";

export default function Logo() {
    

    return (
        <div className={`${styles.container}`}>
            <Link href='/' className={`${styles.link} ${rubikDirt.className}`}>
                <span className={`${styles.letter1}`}>R</span>
                <span className={`${styles.letter2}`}>M</span>
            </Link>
        </div>
    )
}