"use client";
import TopTitle from "@/components/ui/topTitle";
import FlagProjectLite from "@/components/ui/flagProjectLite";
import CustomButton from "@/components/ui/customButton";
import { myProjects } from "@/data/projectData";
import styles from "@/styles/layout/homePage/projectsSection.module.scss";


export default function ProjectsSection() {

    const lastFore = [...myProjects.slice(-4)].reverse();
    return (
        <div className={styles.Container}>
            <TopTitle title="Останні проєкти" />
            <div className={styles.projectCnt}>
                    {
                    lastFore.map((project, index)=>(
                       <FlagProjectLite key={index} project={project} />
                    ))
                    }
            </div>
            <CustomButton text='Всі проєкти' href='/portfolio' arrow style={styles.btnLink} />
        </div>
    )
}
