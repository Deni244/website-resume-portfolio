

import { inter } from "@/lib/fonts";
import ListTechStack from './listTechStack';
import CustomButton from './customButton';
import FlagTitle from "./flagTitle";
import styles from '@/styles/components/ui/cardProject.module.scss'
import Image from 'next/image'

type Project = {
    name: string;
    icon: string;
    photos: string[];
    shortDescription: string;
    description: string;
    listTech: string[];
}
type Props = {
    style?: {
        styleContainer?: string;
        styleContent?: string;
        styleImage?: string;
    };
    project: Project;
}


export default function CardProject({style, project}: Props) {
    
    return (
        <div className={`${styles.CardContainer} ${style?.styleContainer}`}>
            <div className={`${styles.Card}`}>
                    <FlagTitle
                        style={styles.title}
                        title={project.name}
                        icon={project.icon}
                    />
                    <div className={`${styles.CardImageContainer}`}>
                        <Image
                            src={project.photos[0]} 
                            alt="Avatar"  
                            style={{ objectFit: 'cover' }}
                            width={280}
                            height={200}
                        />
                    </div>
                    <div className={`${styles.CardContentContainer}`}>
                        <p className={`${inter.className}`}>{project.shortDescription}</p>
                        <ListTechStack services={project.listTech}/>
                  
                        <CustomButton text='Відкрити' />
                    </div>
            
            </div>
        </div>
    )
}