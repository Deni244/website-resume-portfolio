import { aboutProject, myProjects } from '@/data/projectData';
import FlagProject from '@/components/ui/flagProject';
import ToggleCard from '@/components/ui/toggleCard';
import TextTitle from '@/components/ui/TextTitle';
import Title3D from '@/components/ui/title3D';
import styles from '@/styles/layout/portfolio.module.scss';
import { inter, montserrat } from "@/lib/fonts";



export const metadata = {
    metadataBase: new URL(`${process.env.META_DATA_BASE_URL}/portfolio`),
  title: "Portfolio | RM",
  description: "Портфоліо. Мої роботи, проєкти",
  openGraph: {
    title: "Portfolio | RM",
    description: "Портфоліо. Мої роботи, проєкти",
    images: ["/myPhotos/portfolioMetadata.jpg"],
  },
};

export default function Portfolio() {
    const ordered = [...myProjects].reverse();
    return (
        <div className={`base-container`}>
            <div className={`cont ${styles.title3DCnt}`} >
                <Title3D  text='Портфоліо' />
            </div>
            <div className={`base-section-1`}>
               <div className={`cont`}>
                    <h1 className={`${montserrat.className} ${styles.title}`}>Мій digital playground</h1>
               </div>
            </div>
            <div className={`base-section-2`}>
                <div className={`container-3 ${styles.container3}`}>

                </div>
                <aside className={`container-2 ${styles.asideCnt}`}>
                    {
                        aboutProject.map((item, index)=>(
                        <ToggleCard key={index} title={item.title} styleContainer={styles.asideCardStyle} styleContent={styles.asideCardContent}>
                            <p className={`${styles.asideCardText} ${inter.className}`}>
                                    {item.description}
                            </p>
                        </ToggleCard>
                        ))
                    }
                </aside>
                <div className={`container-1 ${styles.container1}`}>
                    <div className={`${styles.toggleAsideCnt}`}>
                        {
                        aboutProject.map((item, index)=>(
                            <ToggleCard key={index} title={item.title} styleContainer={styles.toggleAsideCardStyle} styleContent={styles.toggleCardContent} toggle>
                                <p className={`${styles.toggleAsideCardText} ${inter.className}`}>
                                        {item.description}
                                </p>
                            </ToggleCard>
                            ))
                        }
                    </div>
                   <TextTitle img={'/Projects.png'} title="Мої Проєкти:" />
                        <ul className={`${styles.listFlagsContainer}`}>
                            {
                                ordered.map((project, index)=>(
                                    <div key={index}  className={`${styles.flagProjectCnt}`}>
                                       <FlagProject project={project} />
                                    </div>
                                ))
                            }

                        </ul>
           
                </div>
            </div>

            
        </div>
    )
}