import { notFound } from "next/navigation";
import CustomButton from "@/components/ui/customButton";
import { SliderPhoto } from "@/components/ui/sliderPhoto";
import { myProjects } from "@/data/projectData";
import HighlightedText from "@/components/ui/highlightedText";
import { Metadata } from "next";

import styles  from '@/styles/layout/projectPage.module.scss';
import { kurale } from "@/lib/fonts";
import TopTitle from "@/components/ui/topTitle";
import TextTitle from "@/components/ui/TextTitle";


interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Проєкт не знайдено | RM",
      description: "Ця сторінка не існує",
    };
  }

  return {
    metadataBase: new URL(`${process.env.META_DATA_BASE_URL}/portfolio`),
    title: `Portfolio | ${project.name} | RM`,
    description: project.shortDescription ?? "Деталі проєкту",
    openGraph: {
      title: `Portfolio | ${project.name} | RM`,
      description: project.shortDescription,
      images: project.photos[0] ? [project.photos[0]] : [],
    },
  };
}





export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);


  if (!project) return notFound();

  return (
      <div className={`cont ${styles.containerOther}`}>
          <div className={`${styles.conteainerInner}`}>
            {/* <h1 className={`${styles.title} ${montserrat.className}`}>
                {project.name}
            </h1> */}
            <TopTitle title={project.name} />
           
            <div className={`${styles.container}`}>
              <div className={`${styles.descriptionCnt}`}>
                <TextTitle img='/Description.png' title='Опис проєкту' />
                {project.description.map((p, i)=>(
                <p key={i} className={`${kurale.className}`}>
                  <HighlightedText text={p} keyWords={project.listTech} />
                </p>
              ))}
            </div>
              <div className={`${styles.photosLinkCnt}`}>
                <SliderPhoto photos={project.photos} />
                <div className={`${styles.linkCnt}`}>
              {
                project.linkProd && <CustomButton text='Відкрити продакшн' href={project.linkProd} arrow style={styles.btnLink} />
              }
                {
                  project.linkCode && <CustomButton text='Переглянути код' href={project.linkCode} arrow style={styles.btnLink} />
                }
            </div>
              </div>
            </div>
          </div>
    </div>
  );
}