
import CustomIcon from "@/components/ui/customIcon"
import CustomList from "@/components/ui/customList"
import FlagTitle from "@/components/ui/flagTitle"
import { contacts, hobbyIcons, languages, stackSkills } from "@/data/aboutData"
import styles from "@/styles/layout/aboutPage/asideSection.module.scss"

export default function AsideSectionAbout() {
    
    return (
        <>
        <div>
            <FlagTitle title="Contact" />
            <CustomList style={ styles.sideBarContentStyle} items={contacts}/>
        </div>
        <div>
            <FlagTitle title="Skills" />
            <CustomList style={ styles.sideBarContentStyle} items={stackSkills}/>
        </div>
        <div>
            <FlagTitle title="Languages" />
            <CustomList style={ styles.sideBarContentStyle} items={languages}/>
        </div>
        <div>
            <FlagTitle title="Passions" />
            <div className={styles.passioContainer}>
                {hobbyIcons.map((el, index)=>(
                  <CustomIcon key={index} icon={el.icon} title={el.name} />
                ))}
            </div>
        </div>
        </>
    )
}