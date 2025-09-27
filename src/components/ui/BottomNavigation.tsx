'use client'
import Link from "next/link";
import { navList } from "@/data/navigation";
import { usePathname } from "next/navigation";
import styles from '@/styles/components/ui/BottomNavigation.module.scss'
import { inter } from "@/lib/fonts";
import ContactIcon from "./contactIcons";

export default function BottomNavigation() {
    const pathname = usePathname();
  return (
    <nav className={`${styles.container}`}>
        <ul className={`${styles.listContainer}`}>
            {
                navList.map((link, index)=>{
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                    <li key={index} className={`${styles.list}`}>                     
                        <Link href={link.href} className={`${styles.link} ${isActive ? styles.linkActive : styles.linkNoActive}`}>
                            <div className={`${styles.iconCnt}`}>
                                <Icon size={25}/>
                            </div>
                            <span className={`${inter.className}`}>{link.name}</span>
                        </Link>
                    </li>
                )})
            }
        </ul>
    </nav>
  );
}