'use client'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { useState } from 'react';
import { montserrat } from "@/lib/fonts";
import styles from '@/styles/components/ui/toggle.module.scss'




type Props = {
  children: React.ReactNode;
  title?: string;
  style?: string
};

export default function Toggle({ children, title, style }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${styles.container}`}>
        <button onClick={()=> setIsOpen(!isOpen)} className={`${isOpen ? styles.bordeTop : styles.borderAll} ${styles.toggleBtn1} ${montserrat.className}`}>
          {title ? title : (isOpen ? 'Приховати' : 'Детальніше')}
        {isOpen ? <FaChevronUp className={styles.icon} /> : <FaChevronDown className={styles.icon} />}
        </button>
        
        <div className={`${styles.contentCnt} ${style} ${isOpen ? styles.open : ''}`}>
          {children}
        </div>
          {
            isOpen ? <button onClick={()=> setIsOpen(!isOpen)} className={`${styles.toggleBtn1} ${styles.borderbottom} ${montserrat.className}`}>
          {isOpen ? <FaChevronUp className={styles.icon} /> : <FaChevronDown className={styles.icon} />}
          </button> : null
          }
    </div>
  );
}