

import Image from "next/image"
import ListTechStack from "./listTechStack";
import CustomButton from "./customButton";
import styles from "@/styles/components/ui/flagProjectLite.module.scss";
import { inter, montserrat } from "@/lib/fonts";




type Project = {
    slug: string;
    name: string;
    icon: string;
    photos: string[];
    shortDescription: string;
    description: string[] | string;
    listTech: string[];
}
type Props = {
    project: Project;
}
export default function FlagProjectLite({project}: Props) {
    

    return (
        <div className={styles.container}>
                <Image
                    className={styles.image}
                    src={project.photos[0]} 
                    alt="Avatar"  
                    style={{ objectFit: 'cover' }}
                    width={220}
                    height={200}
                />
            <div className={styles.nameCont}>
                <h2 className={`${montserrat.className}`}>{project.name}</h2>
            <ListTechStack services={project.listTech}/>
            </div>
            <div className={styles.descrCont}>
                <p className={`${styles.description} ${inter.className}`}>{project.shortDescription}</p>
                <CustomButton arrow style={styles.btnLink} href={`/portfolio/${project.slug}`} text='Відкрити' />
            </div>
        </div>
    )
}