"use client";
import { useEffect, useState } from "react";
import { useSwipeable } from "react-swipeable";
import TopTitle from "@/components/ui/topTitle";
import FlagProjectLite from "@/components/ui/flagProjectLite";
import CustomButton from "@/components/ui/customButton";
import { myProjects } from "@/data/projectData";
import styles from "@/styles/layout/homePage/projectsSection.module.scss";
import { VscChevronLeft, VscChevronRight } from "react-icons/vsc";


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


{/* <button onClick={() => handleSwipe("right")} className={styles.btnLeft}>
                    <VscChevronLeft className={`${styles.IconsLeft}`} size={40} color="white" />
                </button>

<button onClick={() => handleSwipe("left")}  className={styles.btnRight}>
                     <VscChevronRight  className={`${styles.slideIconsRight}`} size={40} color="white" />
</button>
.btnLeft, .btnRight {
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    height: 100%;
    width: 50px;
    z-index: 1;
    background-color: rgb(61 61 61 / 51%);
    border: none;
    cursor: pointer;

}
.btnLeft {
    left: 0;
    // border-top-right-radius: 30px;
    // border-bottom-right-radius: 30px;
}
.btnRight {
    right: 0;
    // border-top-left-radius: 30px;
    // border-bottom-left-radius: 30px;
} */}
