'use client'
import Navigation from "./navigate";
import Logo from "./logo";
import CustomButton from "@/components/ui/customButton";
import ModalWindow from "@/components/ui/modalWindow";
import ContactForm from "@/components/ui/ContactForm";
import ToggleCard from "@/components/ui/toggleCard";
import styles from '@/styles/layout/header/header.module.scss';
import { useModal } from "@/context/modalContext";   

export default function Header() {
    const { openModal } = useModal();

    return (
        <header className={styles.container}>
           <div className={`cont ${styles.contentCnt}`}>
                <Logo />
                <Navigation />
                <CustomButton text="Написати мені" style='bntWrite' func={openModal} />
                <ModalWindow>
                    <ToggleCard title="Напишіть мені листа і я звяжусь з вами:" styleContainer={styles.toggleCnt} styleContent={styles.formCnt}>
                        <ContactForm />
                    </ToggleCard>
                </ModalWindow>
                
           </div>
        </header>
    )
}