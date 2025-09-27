import Avatar from "@/components/ui/avatar";
import { aboutMe } from "@/data/aboutData";
import styles from '@/styles/layout/aboutPage/avatarTitleAbout.module.scss'
import { kurale, montserrat } from "@/lib/fonts";



export default function AvatarTitle() {
    

    return (
        <>
        <Avatar />
          <div className={`${styles.titleConteiner}`}>        
                <h1 className={`${montserrat.className}`}>{`${aboutMe.name} ${aboutMe.secondName}`}</h1>
              <h3 className={`${kurale.className}`}>{aboutMe.profession}</h3>
          </div>
        </>
    )
}