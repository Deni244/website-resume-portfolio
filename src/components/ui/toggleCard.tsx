'use client'
import CustomBtnTitle from "./customBtnTitle";
import { useState } from "react";
import styles from '@/styles/components/ui/toggleCard.module.scss'

type Props={
    title: string;
    children: React.ReactNode;
    toggle?: boolean;
    styleContainer?: string;
    styleContent?: string;
}

export default function ToggleCard({title, styleContainer, styleContent, toggle, children}: Props) {
    const [isOpen, setIsOpen] = useState(!toggle);
      const handleClick = () => {
        if (toggle) {
      setIsOpen((prev) => !prev);
    }
      };

    return (
        <div className={`${styles.asideBlockCnt} ${styleContainer}`}>
            <CustomBtnTitle title={title} handleClick={toggle ? handleClick : undefined} style={styles.asideTitle} />
            {isOpen && (
                <div className={`${styles.asideBlockContentCnt} ${styleContent}`}>
                    {children}
                </div>
            )}
        </div>
    )
}