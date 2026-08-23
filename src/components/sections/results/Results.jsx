import clsx from "clsx";
import styles from "./results.module.css";

const Results = () => {
  return ( 
    <section id="results-section" className={clsx("section", styles.results)}>
      <h2 className={clsx("heading-2", styles.heading)}>Результаты ЕГЭ</h2>
      <div className={styles.group}>
        <div className={styles.inner}>
          <span>233 балла</span>
          <span>(рус, мат, физика)</span>
          <span className={styles["bgc-letter"]}>Ф</span>
        </div>
      </div>
      <div className={styles.group}>
        
          <span>233 балла</span>
          <span>(рус, мат, физика)</span>
          <span className={styles["bgc-letter"]}>А</span>
      </div>
    </section>
   );
}
 
export default Results;