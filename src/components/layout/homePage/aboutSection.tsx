import TopTitle from '@/components/ui/topTitle';
import { aboutMe } from '@/data/aboutData';
import styles from '@/styles/layout/homePage/aboutSection.module.scss';
import { inter } from "@/lib/fonts";

export default function AboutSection() {
    

    return (
        <div className={`${styles.container}`}>
            <TopTitle title='Коротко про мене' />
            <div className={`${styles.textCont}`}>
                {
                aboutMe.shortDescriptionMe.map((text, index)=>(
                    <p key={index} className={`${styles.text} ${inter.className}`}>
                        {text}
                    </p>
                )

                )
            }
            </div>
            
        </div>
    )
}