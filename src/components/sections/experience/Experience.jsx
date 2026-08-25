
import Tilt from 'react-parallax-tilt';

import clsx from "clsx"; // do you need that 
import styles from "./experience.module.css";

import Icon from "@/components/icon/Icon";
import cardImage from "@/assets/images/work-card.jpg"
import { useState, useRef } from 'react';

const Experience = () => {
  const [activeButton, setActiveButton] = useState(null); // null = no hover, 0 = first, 1 = second 
  const [transitionType, setTransitionType] = useState('grow'); // 'grow' | 'slide'
  const lastMouseY = useRef(null);
  const lastActiveButton = useRef(null);


  const handleMouseGapButtons = (e) => {
    const group = e.currentTarget;
    const buttons = group.querySelectorAll(`.${styles["button-group"]}`);
    const mouseY = e.clientY;
    
    // let newActiveButton = null;
   
    // gap near this button
    buttons.forEach((button, index) => {
      const rect = button.getBoundingClientRect();
      if (mouseY >= rect.top - 6 && mouseY <= rect.bottom + 6) {
        setActiveButton(index); 
      }
    });

  //   for (let index = 0; index < buttons.length; index++) {
  //   const button = buttons[index];
  //   const rect = button.getBoundingClientRect();
    
  //   // console.log(`Button ${index} rect:`, rect.top, rect.bottom);
    
  //   if (mouseY >= rect.top - 6 && mouseY <= rect.bottom + 6) {
  //     // console.log(`Mouse is over button ${index}`);
  //     newActiveButton = index;
  //     break; // Exit loop once we find the button
  //   }
  // }

    // Find active button with early exit
    const buttonIndex = Array.from(buttons).findIndex(button => {
      const { top, bottom } = button.getBoundingClientRect();
      return mouseY >= top - 6 && mouseY <= bottom + 6;
    });
    // console.log( buttonIndex );
  
    let newActiveButton = buttonIndex !== -1 ? buttonIndex : null;

    // Skip if unchanged
    if (newActiveButton === activeButton) return;
    
    // Determine transition type and direction
    if (newActiveButton !== null && lastActiveButton.current !== null) {
      // Moving between buttons - determine direction
      const movingDown = newActiveButton > lastActiveButton.current;
      setTransitionType(movingDown ? 'slide-down' : 'slide-up');
    } else if (newActiveButton !== null && lastActiveButton.current === null) {
      // Entering from outside
      setTransitionType('grow');
    }
    
    lastActiveButton.current = newActiveButton;
    setActiveButton(newActiveButton);


    // // console.log('New active button:', newActiveButton);
  
    // // Determine transition type
    // if (newActiveButton !== activeButton) {
    //   if (newActiveButton !== null && lastActiveButton.current !== null) {
    //     setTransitionType('slide');
    //   } else if (newActiveButton !== null && lastActiveButton.current === null) {
    //     setTransitionType('grow');
    //   }
      
    //   lastActiveButton.current = newActiveButton;
    //   setActiveButton(newActiveButton);
    // }


  }

  const handleMouseGapLeave = () => {
    setActiveButton(null);
    lastActiveButton.current = null;
    setTransitionType('grow'); // Reset for next entry
    lastMouseY.current = null;
  }

  return ( 
    <section id="exp-section" className={clsx("section", styles.exp)}>
      <h2 className="heading-2">Опыт и достижения</h2>

      <div className={styles.group}>
        <p className={styles.para}>
          В веб разработкe я успел, и поучиться, и побыть в команде, и, конечно, набраться опыта. Где-то год я реализовывал себя в компании «преакс плэтформ» в качестве фронтенд-разработчика...
        </p>

      <Tilt tiltEnable={true} transitionSpeed={300} tiltMaxAngleX={0} tiltMaxAngleY={10} trackOnWindow={true}>
        <article className={styles.card}>

          <img src={cardImage} alt="preax лого" width="46" height="46" />

          <sup className={clsx(styles["text-styles"], styles.sup)}>PREAX</sup>
          <span className={clsx(styles["text-styles"], styles.span)}>Стажер frontend (React)</span>
          <sub className={clsx(styles["text-styles"], styles.sub)}>Март 2025 - 1 год и 2 месяца</sub>

          <ul className={styles["inner-stack"]}>
            <li className={styles["stack-chip"]}>CSS</li>
            <li className={styles["stack-chip"]}>TypeScript</li>
            <li className={styles["stack-chip"]}>JavaScript</li>
            <li className={styles["stack-chip"]}>Git</li>
            <li className={styles["stack-chip"]}>HTML</li>
            <li className={styles["stack-chip"]}>React</li>
          </ul>
        </article>
        </Tilt>
      </div>


        <Icon className={styles["arrow-down"]} name="arrow-down-exp" width={150} height={150}/>

       <div className={styles.group}>
          <div className={styles["buttons-group"]}
            onMouseMove={handleMouseGapButtons}
            onMouseLeave={handleMouseGapLeave}
        >
            <div className={ 
                clsx(
                  styles["button-hover"], 
                  activeButton === 0 && transitionType === 'grow' && styles["grow-from-top"],
                  activeButton === 1 && transitionType === 'grow' && styles["grow-from-bottom"],
                  activeButton === 0 && transitionType === 'slide-up' && styles["slide-up"],
                  activeButton === 1 && transitionType === 'slide-down' && styles["slide-down"],
                  activeButton === 0 && transitionType === 'slide-down' && styles["slide-down"],
                  activeButton === 1 && transitionType === 'slide-up' && styles["slide-up"]
                ) 
              }></div>
            
            <div 
              className={clsx(styles["button-group"], styles.top)} 
              onMouseEnter={() => {setActiveButton(0)}}
              onMouseLeave={() => setActiveButton(null)}
            >
              <a className={styles["btn-inner"]} href="https://example.org" target="_blank" rel="noopener noreferrer">
                <Icon className={styles["icon-hover"]} name="arrow-side" width={50} height={50} />Github проекта
              </a>
              <Icon className={styles["icon-background"]}  name="github" width={250} height={250} />
            </div>
            
            <div 
              className={clsx(styles["button-group"], styles.bottom)} 
              onMouseEnter={() => setActiveButton(1)}
              onMouseLeave={() => setActiveButton(null)}
            >
              <a className={styles["btn-inner"]} href="https://example.org" target="_blank" rel="noopener noreferrer">
                <Icon className={styles["icon-hover"]} name="arrow-side" width={50} height={50} />Исследование
              </a>
              <Icon className={styles["icon-background"]}  name="stack" width={250} height={250} />
            </div>
          </div>
          <p className={styles.para}>После я переключился на идивидуальный проект в 10 классе. Кроме выполненного исследования об искусственном интеллекте, я написал <b>скипт,</b> который получал ответы опроса и отправлял их в базу данных.</p>
      </div>

       <div className={styles.group}>
        <p className={clsx(styles.para, styles.center)}>В 11 классе, параллельно с подготовкой к ЕГЭ, я проходил олимпиады, хакатоны и курсы по информатике, физике, математике и английскому языку. <a href="https://example.org" target="_blank" rel="noopener noreferrer">См. награды -&gt;</a></p>
      </div>
    </section>
   );
}
 
export default Experience;