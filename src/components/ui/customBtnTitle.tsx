'use client'
import { useState } from "react";
import styles from '@/styles/components/ui/customBtnTitle.module.scss'
import { montserrat } from "@/lib/fonts";
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';



type Props = {
    title: string;
    handleClick?: ()=>void;
    style?: string;
}

export default function CustomBtnTitle ({title, handleClick, style}: Props) {
    const [isOpen, setIsOpen] = useState(!handleClick);

    const flagActive = ()=> {
        if (handleClick) {
      setIsOpen((prev) => !prev);
    }
    }
    return(
        <div className={`${styles.container} ${style}`}>
            <div className={`${styles.contentCnt} ${!isOpen && styles.border}`}>
                {
                    handleClick ? 
                        <button className={`${styles.btn} ${montserrat.className}`} onClick={()=> {handleClick(); flagActive()}}>
                            {title}
                            {isOpen ? <FaChevronUp className={styles.icon} /> : <FaChevronDown className={styles.icon} />}
                            </button>
                    :
                    
                        <h3 className={`${styles.title} ${montserrat.className}`}>{title}</h3>       
                }
            </div>
                    {
                        isOpen && (
                            <div className={`${styles.flagCnt}`}>
                                <div className={styles.leftFlag}>
                                    <div></div>
                                </div>
                                <div className={styles.rightFlag}>
                                    <div></div>
                                </div>
                            </div>
                        )
                    }
        </div>
    )
}