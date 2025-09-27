
type ListSkill = {
    name: string;
    title: string;
}
type Props = {
    skill: ListSkill[];
    clas: string;
}


export default function ListSkills({skill, clas} : Props) {
    

    return (
        <ul className={clas}>
                    {
            skill.map((elem, index)=>(
                <li key={index}>
                    <p><span>{elem.name}</span> {` - `}{elem.title}</p>
                </li>
            ))
        }
        </ul>
    )
}