
import TopTitle from "@/components/ui/topTitle";
import ContactForm from "@/components/ui/ContactForm";
import { contacts } from "@/data/aboutData";
import styles from "@/styles/layout/homePage/contactSection.module.scss";
import { inter } from "@/lib/fonts";
import ContactIcon from "@/components/ui/contactIcons";
import Link from "next/link";

export default function ContactSection() {
    
    const directCont = contacts.filter(item => ["phone", "email"].includes(item.name));

    const neededSocialCont = ["linkedIn", "Telegram", "GitHub"];
    const socialCont = contacts.filter(item => neededSocialCont.includes(item.name));

    return (
        <div className={`${styles.container} ${inter.className}`}>
            <TopTitle title='Мої контакти' />
            <div className={styles.contactCnt}>

                <div className={styles.contactFormCnt}>
                    <p>Напишіть мені листа і я звяжусь з вами:</p>
                    <div>
                        <ContactForm />
                    </div>
                </div>

                <div className={`${styles.contactContainer}`}>
                    <p>Ви також можете зв’язатися зі мною напряму - за телефоном, електронною поштою.</p>
                    <div className={styles.directContCnt}>
                        {directCont.map((cont, index) => (
                            <div key={index} className={`${styles.directContCnt}`}>
                                <p>{cont.name + ':'}</p>
                                <div className={`${styles.directContInerCnt}`}>
                                    <ContactIcon style={styles.directContIcon} icon={cont.icon} title={cont.name} />
                                    <Link href={cont.href}>{cont.title}</Link>
                                </div>
                            </div>
                        )
                        )}
                    </div>
                    <div className={styles.socialContainer}>
                        <p>Або через соцмережі:</p>
                        <div className={`${styles.socialContCnt}`}>
                            {socialCont.map((cont, index) => (
                                <Link key={index} href={cont.href} data-title={cont.name}>
                                    <ContactIcon style={styles.socialContIcon} icon={cont.icon} title={cont.name}/>
                                </Link>
                            )
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}