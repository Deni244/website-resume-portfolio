import styles from '@/styles/components/ui/customButton.module.scss'
import { MdArrowForward } from "react-icons/md";
import { inter } from "@/lib/fonts";
import Link from 'next/link';

type Props = {
    text: string;
    href?: string | undefined;
    func?: ()=>void;
    style?: string;
    arrow?: boolean;
}

export default function CustomButton({ text, href, func, style, arrow }: Props) {
  const content = (
    <>
      <span>{text}</span>
      {arrow && <MdArrowForward size={24} />}
    </>
  );
  if (href) {
    return (
      <Link
        href={href}
        className={`${inter.className} ${styles.btn} ${style}`}
        rel="noopener noreferrer"
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      onClick={func}
      className={`${inter.className} ${styles.btn} ${style}`}
    >
      {content}
    </button>
  );
}