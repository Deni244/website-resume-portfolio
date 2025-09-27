
import TopTitle from '@/components/ui/topTitle';
import CustomButton from '@/components/ui/customButton';
import { aboutMe } from '@/data/aboutData';

import styles from '@/styles/layout/homePage/techStackSection.module.scss';
import { kurale, inter } from "@/lib/fonts";

export default function TechStackSection() {
    

    return (
        <div className={styles.Container}>
           <TopTitle title='Основні технології' />
            <div className={styles.cardContainer}>
                {aboutMe.baseSkills.map((tech, index) => {
                    const Icon = tech.icon;
                return (
                    <div key={index} className={`${styles.cardCnt} ${kurale.className}`}>
                        <div className={`${styles.card} ${kurale.className}`} data-title={tech.name}>
                            <Icon  className={styles.icon} />
                        </div>
                        <p><span className={inter.className}>{tech.name}</span> - {tech.description}</p>
                    </div>
                )
                })}
        </div>
        <CustomButton text='Детальніше про мої навички' href='/about#skills' arrow style={styles.btnLink} />


        </div>
    )
}