import HeroSection from '@/components/layout/homePage/heroSection';
import AboutSection from '@/components/layout/homePage/aboutSection';
import TechStackSection from '@/components/layout/homePage/TechStackSection';
import ProjectsSection from '@/components/layout/homePage/projectsSection';
import ContactSection from '@/components/layout/homePage/contactSection';
import { aboutMe } from '@/data/aboutData';
import styles from '@/styles/layout/home.module.scss';


export const metadata = {
    metadataBase: new URL(`${process.env.META_DATA_BASE_URL}/`),
  title: `${aboutMe.name} | RM`,
  description: aboutMe.shortDescriptionMe,
  openGraph: {
    title: `${aboutMe.name} | RM`,
    description: aboutMe.shortDescriptionMe,
    images: ["/myPhotos/homeMetadata.png"],
  },
};



export default function Home() {
  return (
    <div className={`${styles.container}`}>

        <div  className={`cont ${styles.cont}`}>
          <section className={`${styles.sectionCont} ${styles.heroSecCont}`}>
              <HeroSection />
          </section>
        </div >

        <div  className={`cont ${styles.cont}`}>
          <section className={`${styles.sectionCont} ${styles.aboutCont}`}>
            <AboutSection />
          </section>
        </div>

        <div className={`cont ${styles.cont}`}>
          <section className={`${styles.sectionCont}`}>
            <TechStackSection />
          </section>
        </div>

        <div className={`cont ${styles.cont}`}>
          <section className={`${styles.sectionCont}`}>
            <ProjectsSection />
          </section>
        </div>

        <div id="contact" className={`cont ${styles.cont}`}>
          <section className={`${styles.sectionCont}`}>
            <ContactSection />
          </section>
        </div>
    </div>
  );
}
