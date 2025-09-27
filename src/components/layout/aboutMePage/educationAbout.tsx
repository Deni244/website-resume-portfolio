import TextTitle from "@/components/ui/TextTitle";
import { aboutMe } from "@/data/aboutData";
import { kurale } from "@/lib/fonts";



export default function Education() {
    

    return (
        <section id="education">
            <TextTitle img={'/education.png'} title="Освіта" />
              {
                aboutMe.education.map((text, index)=>(
                  <p key={index} className={`${kurale.className}`}>
                    {text}
                  </p>
                ))
              }
        </section>
    )
        

}