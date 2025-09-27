"use client";

import { useModal } from "@/context/modalContext";
import { ReactNode } from "react";
import styles from '@/styles/components/ui/modalWindow.module.scss'
import { VscClose } from "react-icons/vsc";

type ModalProps = {
  children: ReactNode;
};

export default function ModalWindow({ children }: ModalProps) {
  const { isOpen, closeModal } = useModal();

  if (!isOpen) return null;

  return (
    <div className={styles.container}>
      <div className={styles.innerCnt}>
        <div className={styles.btnCnt}>
            <button
          onClick={closeModal}
          className={styles.closeBtn}
        ><VscClose size={30} color="white" />
        </button>
        </div>
        {children}
      </div>
    </div>
  );
}