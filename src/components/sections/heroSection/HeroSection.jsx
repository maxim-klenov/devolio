// import ScrollContainer from "@/components/ui/scrollContainer/ScrollContainer";
import Icon from "@/components/icon/Icon";


import styles from "./heroSection.module.css";
import heroVid from "@/assets/images/hero.webm";
import Button from "@/components/button/Button";
import clsx from "clsx";

const HeroSection = () => {


  return ( 
    <>
      <section id="hero-section" aria-labelledby="heading-intro" className={clsx(styles["hero-section"], "surface", "section")}> 
        <div className={styles.intro}>

          <div className={styles["intro-text"]}>
            <hgroup>
              <sup className={styles.suptext}>Привет, привет!</sup>
              <h1 className={styles.heading} id="heading-intro">Это - кратенькое портфолио<br/> <span>обо мне</span> </h1>
            </hgroup>

            <div className={styles["buttons-group"]}>
              <Button iconName="arrow-side" >Связаться</Button>
              <Button iconName="block" variant="inline">Перейти к проектам</Button>
            </div>
          </div>

          <video className={styles.hero} muted autoPlay loop playsInline width="400" height="400">
            <source src={heroVid} type="video/mp4" />
          </video>
            
        </div>
        
        <Icon className={styles["arrow-down"]} name="arrow-down-hero" width={100} height={100}/>
      </section>
    {/* <ScrollContainer /> */}
    </>
   );
}
 
export default HeroSection;