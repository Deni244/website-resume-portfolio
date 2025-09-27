import { IconType } from "react-icons";
import Link from "next/link";
import CustomIcon from "@/components/ui/customIcon";
import { inter } from "@/lib/fonts";
import styles from "@/styles/components/ui/customList.module.scss"         

type ListItem = {
  name: string;
  title: string;
  href?: string;
  icon?: string | IconType;
};

type Props = {
  items: ListItem[];
  style?: string
};

export default function CustomList({items, style}:Props) {
    return(
        <ul className={`${styles.container} ${style} ${inter.className}`}>
            {
                items.map((item, index)=>(
                    <li key={index} className={styles.list}>
                        {
                        item.icon ? 
                        <CustomIcon icon={item.icon} title={item.name} />
                        : null
                        }
                        {
                            item.href ? <Link href={item.href!} target="_blank" rel="noopener noreferrer">{item.title}</Link> : 
                            <p>
                                {item.name ? <span className={styles.textHeader}>{item.name + ':'}<br/></span> : null}
                                {item.title}</p>
                        }
                    </li>
                ))
            }
        
        </ul>
    )
}