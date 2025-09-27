
import TextTitle from "@/components/ui/TextTitle"
import { aboutProject } from "@/data/projectData"
import { inter, kurale } from "@/lib/fonts"
import Link from "next/link"

export default function PortfolioSection() {
    

    return (
        <section>
            <TextTitle img={'/Projects.png'} title="Портфоліо" />
            {
            aboutProject.map((elem, index)=>(
                <p key={index} className={`${kurale.className}`}>
                {elem.description}
                </p>
            ))
            }
            <p className={`${inter.className}`}>
                <b>
                Для перегляду моїх робіт переходьте за посиланням:{' '}
                <Link
                    href={`${process.env.META_DATA_BASE_URL}/portfolio`}
                    style={{ textDecoration: "underline", marginLeft: "8px", color: '#61473f' }}
                >
                    MyPortfolio
                </Link>
            </b>
            </p>

        </section>
    )
}