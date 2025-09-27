import ListSkills from "@/components/ui/listSkills";
import TextTitle from "@/components/ui/TextTitle";
import { stackSkills } from "@/data/aboutData";
import { kurale } from "@/lib/fonts";

type Props = {
    style: string;
}


export default function TechStack({style}:Props) {
    

    return (
        <section className={`${kurale.className}`}>
              <TextTitle img={'/techStack.png'} title="Технічні навички" />
              <p className={`${kurale.className}`}></p>
              <ListSkills  clas={style} skill={stackSkills} />
        </section>
    )
}