import Image from "next/image";
import FlagTitle from "./flagTitle";
import ListTechStack from "./listTechStack";
import CustomButton from "./customButton";
import { inter } from "@/lib/fonts";
import styles from "@/styles/components/ui/flagProject.module.scss"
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


export default function FlagProject({project}: Props) {
    

    return (
            <div className={`${styles.flagCardContainer}`}>
                <FlagTitle
                        style={styles.title}
                        title={project.name}
                        icon={project.icon}
                    />
                    <div className={`${styles.flagContentCnt}`}>
                        <div className={`${styles.FlagImageContainer}`}>
                        <Image
                            src={project.photos[0]} 
                            alt="Avatar"  
                            style={{ objectFit: 'cover' }}
                            width={220}
                            height={200}
                        />
                    </div>
                        <ListTechStack services={project.listTech}/>
                        <p className={`${styles.description} ${inter.className}`}>{project.shortDescription}</p>
                    </div>
                  
                        <CustomButton arrow style={styles.btnLink} href={`/portfolio/${project.slug}`} text='Детальніше' />

            </div>

    )
}