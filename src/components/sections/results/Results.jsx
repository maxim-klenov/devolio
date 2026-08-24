import clsx from "clsx";
import styles from "./results.module.css";
import Tilt from 'react-parallax-tilt';

const Results = () => {
  return ( 
    <section id="results-section" className={clsx("section", styles.results)}>
      <h2 className={clsx("heading-2", styles.heading)}>Результаты ЕГЭ</h2>
      
      <div className={styles.container}>

        <Tilt className={clsx(styles.inner, styles.left)} scale={1.01} transitionSpeed={300} tiltAngleYInitial={-15} tiltMaxAngleX={5} tiltMaxAngleY={15}>
          <div className={clsx(styles.text, "inner-element")}>
            <span className={styles.result}>233 балла</span>
            <sub className={styles.subtext}>(рус, мат, физика)</sub>
            <span className={styles["bgc-letter"]}>Ф</span>
          </div>
        </Tilt>

        <Tilt className={clsx(styles.inner, styles.right)} scale={1.01} transitionSpeed={300} tiltAngleYInitial={15} tiltMaxAngleX={5} tiltMaxAngleY={15}>
          <div className={styles.text}>
            <span className={styles.result}>233 балла</span>
            <sub className={styles.subtext}>(рус, мат, английский)</sub>
            <span className={clsx(styles["bgc-letter"], styles["right"])}>А</span>
          </div>
        </Tilt>
      </div>
      <span className={styles.additional}>+ золотая медаль <br/> “за успехи в учебе”</span>
    </section>
   );
}
 
export default Results;