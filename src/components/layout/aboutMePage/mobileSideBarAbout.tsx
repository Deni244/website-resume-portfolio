import CustomIcon from "@/components/ui/customIcon";
import CustomList from "@/components/ui/customList";
import ToggleCard from "@/components/ui/toggleCard";
import { contacts, languages, hobbyIcons, stackSkills } from "@/data/aboutData";
import styles from '@/styles/layout/aboutPage/mobileSideBarSect.module.scss';
import { kurale } from "@/lib/fonts";


export default function MobileSideBarSection() {
    

    return (
        <div className={`${styles.MobileSidebar}`}>   
                <ToggleCard styleContainer={styles.toggleStyle} styleContent={styles.toggleCardContent} title="Contacts" toggle>
                  <CustomList items={contacts}/>
                </ToggleCard>
                <ToggleCard styleContainer={styles.toggleStyle} styleContent={styles.toggleCardContent} title="Skills" toggle>
                  <CustomList items={stackSkills}/>
                </ToggleCard>
                <ToggleCard styleContainer={styles.toggleStyle} styleContent={styles.toggleCardContent} title="Languages" toggle>
                  <CustomList items={languages}/>
                </ToggleCard>
                <ToggleCard styleContainer={styles.toggleStyle} styleContent={styles.toggleCardContent} title="Passios" toggle>
                  <div className={styles.mobilePassioCnt}>
                    {hobbyIcons.map((el, index)=>(
                      <div key={index} className={styles.hobbyCnt}>
                        <CustomIcon icon={el.icon} title={el.name} />
                        <span className={kurale.className}>{el.name}</span>
                      </div>
                    ))}
                  </div>
                </ToggleCard>
          </div>
    )
}