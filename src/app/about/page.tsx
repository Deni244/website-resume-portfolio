import Title3D from '@/components/ui/title3D';
import MobileSideBarSection from '@/components/layout/aboutMePage/mobileSideBarAbout';
import Profile from '@/components/layout/aboutMePage/profileAbout';
import WorkExperience from '@/components/layout/aboutMePage/workExperienceAbout';
import TechStack from '@/components/layout/aboutMePage/techStackAbout';

import Education from '@/components/layout/aboutMePage/educationAbout';
import AsideSectionAbout from '@/components/layout/aboutMePage/asideSectionAbout';
import AvatarTitle from '@/components/layout/aboutMePage/avatarTitleAbout';

import { aboutMe } from "@/data/aboutData";
import styles from '@/styles/layout/resume.module.scss';
import PortfolioSection from '@/components/layout/aboutMePage/portfolioSectionAbout';




export const metadata = {
    metadataBase: new URL(`${process.env.META_DATA_BASE_URL}/about`),
  title: "Про мене | RM",
  description: aboutMe.shortDescriptionMe,
  openGraph: {
    title: "Про мене | RM",
    description: aboutMe.shortDescriptionMe,
    images: ["/myPhotos/aboutMetadata.png"],
  },
};


export default function Resume() {
  return (

    <div className={`base-container`}>
      <div className={`${styles.cont} ${styles.title3DCnt}`} >
        <Title3D  text='Про Мене' />
      </div>
      <div className={`base-section-1`}>
        <div className={styles.cont}>
          <AvatarTitle />
        </div>
      </div>
      <div className={`base-section-2 ${styles.section2}`}>

        {/* Основний контент */}
        <div className={`container-1 ${styles.container1}`} >

          {/*Бокове меню для мобільної версії */}
          <MobileSideBarSection />

          {/* Профіль */}
          <Profile/>

          {/* Практичний досвід розробки */}
          <WorkExperience style={styles.listSkills} />

          {/* Технічні навички */}
          <TechStack style={styles.listSkills} />

          {/* Портфоліо */}
          <PortfolioSection />

          {/* Освіта */}
          <Education />
        </div>

        {/* Бокове меню */}
        <aside className={`container-2 ${styles.container2}`} >
          <AsideSectionAbout />
        </aside>
        <div className={`container-3 ${styles.container3}`} ></div>
      </div>

    </div>
  );
}