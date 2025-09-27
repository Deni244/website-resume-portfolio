'use client'
import { navList } from "@/data/navigation";
import { usePathname } from "next/navigation";
import Link from 'next/link';  
import styles from '@/styles/layout/header/nav.module.scss';
import { inter } from "@/lib/fonts";
  

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className={styles.navCnt}>
            <ul className={`${styles.containerList}`}>
            {
                navList.map((link, index)=>{
                    const isActive = pathname === link.href;
                    return (
                    <li key={index} className={`${styles.list} ${isActive ? styles.linkActive : styles.linkNoActive} ${inter.className}`}>
                        <Link href={link.href} className={`${styles.link}`}>
                            {link.name}
                        </Link>
                    </li>
                )})
            }
        </ul>
        </nav>
    )
}