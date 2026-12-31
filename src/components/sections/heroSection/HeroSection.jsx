import Icon from "@/components/icon/Icon";
import heroVideo from "@/assets/images/hero.webm";
import portrait from "@/assets/images/intro.svg";
import styles from "./heroSection.module.css";

const email = "maxklenow@gmail.com";
const contact = `mailto:${email}`;
const support = contact + "?subject=" + encodeURIComponent("Хочу поддержать новый проект");

function setWaveOrigin(event) {
  const link = event.currentTarget;
  const hero = link.closest("section");
  const bounds = hero.getBoundingClientRect();
  const { left, top, width, height } = link.getBoundingClientRect();
  hero.style.setProperty("--origin-x", `${left - bounds.left + width / 2}px`);
  hero.style.setProperty("--origin-y", `${top - bounds.top + height / 2}px`);
}

function moveContact(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const link = event.currentTarget;
  const bounds = link.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  link.style.setProperty("--shift-x", `${x * 12}px`);
  link.style.setProperty("--shift-y", `${y * 8}px`);
}

const HeroSection = () => (
  <section id="hero-section" aria-labelledby="heading-intro" className={styles.hero}>
    <div className={styles.paper} aria-hidden="true">
      <span className={styles.guides} />
    </div>
    <div className={styles.intro}>
      <div className={styles.copy}>
        <p className={styles.greeting}>Привет, привет!</p>
        <h1 className={styles.heading} id="heading-intro">
          Это — кратенькое портфолио<br />
          обо мне и моих{" "}
          <a
            className={styles.ideas}
            href="#projects-section"
            onPointerEnter={setWaveOrigin}
            onFocus={setWaveOrigin}
          >
            идеях
            <svg viewBox="0 0 124 60" aria-hidden="true">
              <path pathLength="1" d="M56 54C-14 54 -16 10 54 5C131 -2 152 48 69 55Q50 57 32 52" />
            </svg>
          </a>.
        </h1>
        <a
          className={styles.contact}
          href={contact}
          aria-label={`Связаться: ${email}`}
          onPointerMove={moveContact}
        >
          <span className={styles.button}>
            <span className={styles.labels}>
              <span>Связаться</span>
              <span>{email}</span>
            </span>
            <span className={styles.arrow}>
              <Icon name="arrow-side" width={32} height={32} />
            </span>
          </span>
        </a>
      </div>

      <nav className={styles.sketch} aria-label="Навигация по портфолио">
        <video muted autoPlay loop playsInline poster={portrait} aria-hidden="true">
          <source src={heroVideo} type="video/webm" media="(prefers-reduced-motion: no-preference)" />
        </video>
        <a className={styles.experience} href="#exp-section">
          Мой опыт
          <svg viewBox="0 0 100 62" aria-hidden="true">
            <path d="M5 4Q13 52 93 48 M79 34L94 48 76 58" />
          </svg>
        </a>
        <a className={styles.support} href={support}>
          <span aria-hidden="true">♡</span> Поддержать
          <svg viewBox="0 0 90 75" aria-hidden="true">
            <path d="M82 4Q73 51 7 67 M18 48L6 68 29 70" />
          </svg>
        </a>
        <a className={styles.projects} href="#projects-section">
          Мои проекты
          <svg viewBox="0 0 66 80" aria-hidden="true">
            <path d="M4 75Q52 64 48 6 M33 23L48 5 62 22" />
          </svg>
        </a>
      </nav>
    </div>
    <a className={styles.down} href="#projects-section" aria-label="Перейти к проектам">
      <Icon name="arrow-down-hero" width={72} height={72} />
    </a>
  </section>
);

export default HeroSection;
