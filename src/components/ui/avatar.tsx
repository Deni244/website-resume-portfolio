import Image from "next/image";
import styles from '@/styles/components/ui/avatar.module.scss' 


export default function Avatar() {


    return (
        <div className={styles.container}>
            <div className={styles.left}>
                <div className={styles.sideFlag}></div>
            </div>
            <div className={styles.imageContainer}>
                <div className={styles.roundImageContainer}>
                    <Image 
                        src="/myPhotos/Avatar.jpg" 
                        alt="Avatar"  
                        style={{ objectFit: 'cover' }}
                        fill
                        sizes="(max-width: 1024px) 118px, 150px"
                        priority 
                    />
                </div>
            </div>
            <div className={styles.right}>
                <div className={styles.sideFlag}></div>
            </div>
        </div>
    )
}