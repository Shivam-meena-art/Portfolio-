"use client";
import Image from "next/image";
import styles from "../styles/ProjectsSection.module.css";

const projects = [
  {
    title: "StoryFinder",
    tags: ["LLM Agents", "FastAPI", "GCP"],
    image: "/images/storyfinder.png",
    bg: "linear-gradient(135deg, #b49674 0%, #e3d3b2 100%)",
  },
  {
    title: "Large File Download",
    tags: ["AWS", "Python", "AWS Lambdas"],
    image: "/images/file-download.png",
    bg: "linear-gradient(135deg, #ff9000 0%, #eec674 100%)",
  },
  {
    title: "SLR",
    tags: ["Python", "MediaPipe", "OpenCV"],
    image: "/images/slr.png",
    bg: "linear-gradient(135deg, #b8aea7 0%, #dfd5d0 100%)",
  },
];

export default function ProjectsSection() {
  return (
    <section className={styles.projectsSection}>
      <h1 className={styles.heading}>My projects</h1>
      <div className={styles.projectsGrid}>
        {projects.map((proj) => (
          <div className={styles.projectCard} key={proj.title} style={{ background: proj.bg }}>
            <div className={styles.tags}>
              {proj.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
            <h2 className={styles.projectTitle}>{proj.title}</h2>
            <span className={styles.viewMore}>View more</span>
            <div className={styles.imgWrapper}>
              <Image
                src={proj.image}
                alt={proj.title}
                width={230}
                height={140}
                className={styles.projectImg}
                style={{ borderRadius: "10px", objectFit: "cover" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
