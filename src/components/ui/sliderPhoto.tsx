'use client'
import { VscChevronLeft , VscArrowBoth, VscChevronRight, VscClose} from "react-icons/vsc";
import { useSwipeable } from "react-swipeable";
import { useState } from "react";
import styles from  '@/styles/components/ui/sliderPhotos.module.scss'
import Image from "next/image";

type Props = {
    photos: string[];
}


export function SliderPhoto({photos}: Props) {

    const [currentIndex, setCurrentIndex]= useState(0);
    const [isFullScreenImg, setIsFullScreenImg] = useState(false);

    //Перегортання фото
    const nextPhoto = () => {setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length);};
    const prevPhoto = () => {setCurrentIndex((prevIndex) =>prevIndex === 0 ? photos.length - 1 : prevIndex - 1);};


    //відкриття фото в повноекранному
    const openFullScreen = () => {setIsFullScreenImg(true)}
    const closeFullScreen = () => {setIsFullScreenImg(false)}
    
    //Свайп фото
    const handlers = useSwipeable({
        onSwipedLeft: nextPhoto,
        onSwipedRight: prevPhoto,
        preventScrollOnSwipe: true,
        trackMouse: true, // Для мишки
    });
    

    return (
        <>
        <div className={`${styles.containerSliderPhoto}`}>
            <div className={`${styles.containerPhotoAuto}`}>
                <Image priority className={`${styles.imageAuto}`} src={photos[currentIndex]} alt="photoProject" fill sizes="100%"  />
            </div>
            <div className={`${styles.containerNavImg}`}>
                <VscChevronLeft onClick={prevPhoto} className={`${styles.slideIconsLeft}`} size={40} color="white" />
                 <VscArrowBoth onClick={openFullScreen} className={`${styles.btnOpenPhoto}`} size={40} color="white" title="відкрити повністю" />
                <VscChevronRight  onClick={nextPhoto} className={`${styles.slideIconsRight}`} size={40} color="white" />
            </div>
        </div>
        {isFullScreenImg && (
                <div className={`${styles.fullscreenOverlay}`} onClick={closeFullScreen}>
                    <div className={`${styles.fullscreenContainer}`} {...handlers} onClick={(e) => e.stopPropagation()}>
                        <VscClose className={`${styles.closeBtn}`} size={40} color="white" onClick={closeFullScreen} />
                        <div className={`${styles.fullscreenImage}`}>
                            <Image src={photos[currentIndex]} alt="photoProject" fill sizes="100%"   />
                        </div>
                        <div className={`${styles.containerNavImg}`}>
                            <VscChevronLeft onClick={prevPhoto} className={`${styles.slideIconsLeft}`} size={40} color="white" />
                            <VscChevronRight  onClick={nextPhoto} className={`${styles.slideIconsRight}`} size={40} color="white" />
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
