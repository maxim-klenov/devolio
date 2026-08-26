import Modal from "react-modal";
import { useState } from "react";
import clsx from "clsx";
import styles from "./projects.module.css";
import Icon from "@/components/icon/Icon";
import Button from "@/components/button/Button";

const customStyles = {
  content: {
    // top: '50%',
    // left: '50%',
    // right: 'auto',
    // bottom: 'auto',
    // marginRight: '-50%',
    // transform: 'translate(-50%, -50%)',
    "z-index": 100,
    position: "fixed",
    opacity: "1",
    overflow: "hidden",
    "overscroll-behavior": "contain",
    inset: 0,
    background: "none",
    border: "none",
    "scrollbar-width": "none"
  // width: 100%;
  // height: 100%;
  // position: relative;
  // overflow: hidden auto;
  },
};
Modal.setAppElement('#root');

/**

interface Project {
  id: number;
  imageSrc: string;
  name: string;
  stack: string[];
  description: string;
  caseLink: string;

}

interface ProjectsProps {
  projects: Project[];
}

*/
 
const Projects = ({ projects = [] }) => {
  const top3projects = projects.slice(0, 3);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);  
  }

  return ( 
    <section id="projects-section" className={clsx("section", styles.projects)}>
      <h2 className="heading-2">Проекты</h2>

      <div className={styles["projects__container"]}>
        {top3projects.map((project) => (
          <div 
            className={styles.project} 
            aria-label={project.description}
            key={project.id}
            role="button"
            onClick={() => openModal(project)}
          >

            <picture className={styles["project__preview"]}>
              <source srcSet={`/src/assets/images/projects/${project.imageSrc}.webp`} type="image/webp" />
              <img 
                src={`/src/assets/images/projects/${project.imageSrc}.jpg`} 
                alt={project.name} 
                height="200" 
                loading="lazy"
                decoding="async"
              />
            <span className={styles.glasswall} aria-hidden="true">
              <span className={styles.glassfill}></span>
              <span className={styles.glassburn}></span>
              <span className={styles.glassedgelight}></span>
              <span className={styles.glassedgedark}></span>
              <span className={styles.glasstext}>
                <Icon name="expand" width={30} height={30} />
              </span> 
            </span>
            </picture>
            <h3 className={clsx(styles.heading, "heading-3")}>{project.name}</h3>
          </div>
        ))}


        {/* {top3projects.map((project) => (
        <div className={styles.project} key={project.id}>

          <picture className={styles["project__preview"]}>
            <source srcSet={`/src/assets/images/projects/${project.imageSrc}.webp`} type="image/webp" />
            <img src={`/src/assets/images/projects/${project.imageSrc}.jpg`} alt={project.name} height="200" />
          </picture>

          <div className={styles["project__inner"]}>
            <span className={styles["project__inner-heading"]}>
              <h3 className={clsx(styles.heading, "heading-3")}>{project.name}</h3>
              <span className={styles["icons-group"]}>
                {project.preview !== undefined &&
                  <a href={project.preview} target="_blank" rel="noopener noreferrer" ><Icon className={styles.icon} name="external-link" width={20} height={20}/></a>
                }
                <a href={project.github} target="_blank" rel="noopener noreferrer"><Icon className={styles.icon} name="github" width={20} height={20}/></a>
              </span>
            </span>

            <p className={styles["project__inner-description"]}>{project.description}</p>

            <ul className={styles["project__inner-stack"]}>
              {project.stack.map((item) => (
                <li key={item} className={styles["stack-chip"]}>
                  {item}
                </li>
              ))}
            </ul>

             
          </div>

          </div> 
        ))} */}
        {/* <a href={project.caseLink}>View case study</a> idk if needed */}
      </div>
    
    <Button className={styles['button-watch-more']} iconName="arrow-side">Смотреть все</Button>
    {/*  onClick={"link" / "popup"} */}


    <Modal 
      isOpen={modalOpen} 
      onRequestClose={() => setModalOpen(false)} 
      aria={{
        labelledby: "heading",
        describedby: "full_description"
      }}
      className={clsx( modalOpen && styles["modal-open-anim"], !modalOpen && styles["modal-close-anim"]  )}
      style={customStyles}
    >
      <div className={styles["modal-overlay"]} aria-hidden="true" onClick={() => closeModal()}></div>
      <div className={styles["modal-scroll"]} onClick={() => closeModal()}>
        {selectedProject && (
          <div className={styles["modal-card"]} onClick={(e) => e.stopPropagation()}>
            <h1>{selectedProject.name}</h1>
            <p>{selectedProject.description}</p>
          </div>
        )}  

        <button className={styles["modal-close"]} onClick={() => closeModal()} aria-label="закрыть модальное окно">
          <Icon name="close" width={20} height={20} />
        </button>
      </div>
      
      </Modal>

    </section>
   );
}
 
export default Projects;