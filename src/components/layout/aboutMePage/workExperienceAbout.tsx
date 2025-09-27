import HighlightedText from "@/components/ui/highlightedText";
import ListSkills from "@/components/ui/listSkills";
import TextTitle from "@/components/ui/TextTitle";
import Toggle from "@/components/ui/toggle";
import { aboutMe, stackSkills } from "@/data/aboutData";
import { inter, kurale } from "@/lib/fonts";
import styles from '@/styles/layout/aboutPage/workExperience.module.scss';

type Props = {
    style: string;
}

export default function WorkExperience( {style}:Props) {
    

    return (
        <section>
              <TextTitle img={'/workExperience.png'} title="Практичний досвід розробки" />
                {
                aboutMe.practicalExp.map((text, index)=>(
                  <p key={index} className={`${kurale.className}`}>
                    <HighlightedText text={text} keyWords={["React", "Next.js", "TypeScript", "Node.js", "Express", "SCSS"]} />
                  </p>
                ))
              }

              <p id='skills' className={`${inter.className}`}><b>Cтек навичок, з якими маю практичний досвід:</b></p>
              
              <Toggle>
                    {
                      <>
                      { stackSkills.map((elem, index)=>(
                          <div key={index} className={`${kurale.className} ${styles.stackTech}`}>
                              <h4 className={`${inter.className}`}>{elem.name}</h4>
                              <ListSkills clas={style} skill={elem.skills} />
                          </div>
                      ))}
                      </>
                    }
              </Toggle>
        </section>
    )
}