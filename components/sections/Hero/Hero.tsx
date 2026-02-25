'use client'

import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bg}></div>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <p className={styles.tag}>Модульные конструкции нового поколения</p>
        <h1 className={styles.title}>
          Строим будущее.<br />
          <span className={styles.titleAccent}>Модуль за модулем.</span>
        </h1>
        <p className={styles.desc}>
          Проектируем и производим каркасные модульные дома с применением
          передовых технологий. Российское производство, мировые стандарты качества.
        </p>
        <div className={styles.actions}>
          <a href="#contacts" className={styles.btnPrimary}>Оставить заявку</a>
          <a href="#about" className={styles.btnOutline}>Узнать больше</a>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <span>Листайте вниз</span>
        <div className={styles.scrollArrow}></div>
      </div>
    </section>
  )
}
