import TextTitle from "@/components/ui/TextTitle";
import HighlightedText from "@/components/ui/highlightedText";
import Toggle from "@/components/ui/toggle";
import { aboutMe } from "@/data/aboutData";
import { inter, kurale } from "@/lib/fonts";



export default function Profile() {
    

    return (
        <section id="aboutMe">
            <TextTitle img={'/ProfileIcon.png'} title="Про мене" />
            {
              aboutMe.descriptionMe.map((text, index)=>(

                <p key={index} className={`${kurale.className}`}>
                  <HighlightedText text={text} keyWords={["React", "Next.js", "TypeScript", "Node.js", "Express", "SCSS"]} />
                </p>
              ))
            }
            <p className={`${inter.className}`}><b>Мій шлях у ІТ:</b></p>
            <Toggle>
                    {
                  aboutMe.historyLearning.map((text, index)=>(

                <p key={index} className={`${kurale.className}`}>
                  <HighlightedText text={text} 
                      keyWords={[
                          "C++",
                          "HTML",
                          "CSS",
                          "JavaScript",
                          "TypeScript",
                          "Node.js",
                          "Express",
                          "Neon",
                          "EJS",
                          "SQLite",
                          "PostgreSQL",
                          "Vite",
                          "Next.js",
                          "React Native",
                          "React",
                          "Python"]} 
                    />
                </p>
              ))
            }
            </Toggle>
          </section>
    )
}