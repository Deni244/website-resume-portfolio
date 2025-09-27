'use client'
import { contacts } from "@/data/aboutData";
import { inter, kurale } from "@/lib/fonts"
import styles from "@/styles/layout/footer.module.scss"
import Link from "next/link";
import CustomButton from "../ui/customButton";
import { useModal } from "@/context/modalContext";

export default function Footer() {
    const directCont = contacts.filter(item => ["phone", "email"].includes(item.name));
    const { openModal } = useModal();

    return (
        <footer className={`${styles.container}`}>
            <div className={`cont ${styles.cont}`}>
                <div className={`${styles.innerCnt} ${inter.className}`}>

                        <Link href='/#contact'>контакти</Link>
                        <Link href='/about#aboutMe'>про мене</Link>
                        <Link href='/about#skills'>мої навички</Link>
                        <Link href='/portfolio'>мої проєкти</Link>
                        <Link href='/about#education'>освіта</Link>
                        
                </div>
                <CustomButton text="Написати мені" style='bntWrite' func={openModal} />
                <p className={`${kurale.className}`}>© 2025 Руслан Мулярчук. Усі права захищені.</p>
            </div>

        </footer>
    )
}