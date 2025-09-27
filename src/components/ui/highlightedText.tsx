
type Props ={
    text: string;
    keyWords: string[];
}


export default function HighlightedText({ text, keyWords }: Props) {
    if (!keyWords.length) return <>{text}</>;

    //екранування спеціальних символів RegExp
    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  
    const regex = new RegExp(`(${keyWords.map(escapeRegExp).join("|")})`, "gi");

    if (!regex.test(text)) return <>{text}</>;

    const parts = text.split(regex);

    return (
        <>
            {parts.map((part, i) =>
                keyWords.includes(part) ? <strong key={i}>{part}</strong> : part
            )}
        </>
    );
}