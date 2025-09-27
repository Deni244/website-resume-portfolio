
import Image from "next/image";
import CustomButton from '@/components/ui/customButton';
import { aboutMe } from "@/data/aboutData";
import styles from '@/styles/layout/homePage/heroSection.module.scss';
import { montserrat, inter, kurale, rubikDirt } from "@/lib/fonts";




export default function HeroSection() {
    return (
        <>
              <div className={`${styles.TitleCont}`}>
                <div className={`${styles.TextCont}`}>
                  <h3 className={`${inter.className}`}>Вітаю! мене звати</h3>
                <div>
                  <h1 className={`${rubikDirt.className}`}>{aboutMe.name}</h1>
                  <h1 className={`${rubikDirt.className}`}>{aboutMe.secondName}</h1>
                </div>
                <h2 className={`${kurale.className}`}>я {aboutMe.profession}</h2>
                </div>
                <div className={`${styles.btnContainer}`}>
                  <CustomButton style={styles.heroBtn1} text='Про Мене' href='/about' arrow />
                  <CustomButton style={styles.heroBtn2} text='Мої Проєкти' href='/portfolio' arrow />
                </div>
              </div>
              <div className={`${styles.PhotoInnerCnt}`}>
                <div className={styles.left}>
                <div className={styles.sideFlag}></div>
              </div>
              <div className={`${styles.imageCnt}`}>
                    <div className={`${styles.image}`}>
                      <Image 
                        src="/myPhotos/Avatar2.png" 
                        alt="Avatar2"  
                        style={{ objectFit: 'cover' }}
                        fill
                        priority 
                    />
                    </div>
              </div>
              <div className={styles.right}>
                <div className={styles.sideFlag}></div>
              </div>
              </div>
         
        </>
    )
}