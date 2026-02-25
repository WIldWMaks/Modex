import Header from '@/components/Header/Header'
import Hero from '@/components/sections/Hero/Hero'
import ContactForm from '@/components/forms/ContactForm/ContactForm'
import Image from 'next/image'
import styles from './page.module.css'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        
        {/* About Section */}
        <section className={styles.section} id="about">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag}>О компании</p>
              <h2 className={styles.sectionTitle}>Переосмысляем подход<br />к строительству</h2>
            </div>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutText}>
                <p>
                  <strong>Module</strong> — это команда инженеров, архитекторов и технологов,
                  объединённых идеей создать модульные дома, которые не уступают
                  капитальному строительству по качеству, но превосходят его по скорости
                  возведения и энергоэффективности.
                </p>
                <p>
                  Мы разрабатываем каркасные конструкции нового поколения,
                  используя современные материалы и цифровое проектирование.
                  Каждый модуль создаётся на заводе с точностью до миллиметра
                  и собирается на площадке за считанные дни.
                </p>
                <p>
                  Наша цель — запустить серийное производство в России
                  и сделать качественное жильё доступным.
                </p>
              </div>
              <div className={styles.aboutStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>30+</span>
                  <span className={styles.statLabel}>проектов в разработке</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>14</span>
                  <span className={styles.statLabel}>дней — сборка дома</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>лет срок службы</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>A+</span>
                  <span className={styles.statLabel}>класс энергоэффективности</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className={`${styles.section} ${styles.sectionAlt}`} id="advantages">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag}>Почему мы</p>
              <h2 className={styles.sectionTitle}>Преимущества<br />модульного строительства</h2>
            </div>
            <div className={styles.advantagesGrid}>
              {advantages.map((adv) => (
                <div key={adv.id} className={styles.advantageCard}>
                  <div className={styles.advantageIcon}>{adv.icon}</div>
                  <h3 className={styles.advantageTitle}>{adv.title}</h3>
                  <p className={styles.advantageText}>{adv.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className={styles.section} id="projects">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag}>Наши проекты</p>
              <h2 className={styles.sectionTitle}>Модульные дома,<br />которые вдохновляют</h2>
            </div>
            <div className={styles.projectsGrid}>
              {projects.map((project) => (
                <div key={project.id} className={`${styles.projectCard} ${project.wide ? styles.projectCardWide : ''}`}>
                  <div className={styles.projectImgWrap}>
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={800}
                      height={600}
                      className={styles.projectImg}
                    />
                    <div className={styles.projectOverlay}>
                      <span className={styles.projectZoomIcon}>⬡</span>
                    </div>
                  </div>
                  <div className={styles.projectInfo}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectMeta}>{project.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className={`${styles.section} ${styles.sectionAlt}`} id="team">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag}>Наша команда</p>
              <h2 className={styles.sectionTitle}>Люди, которые<br />создают будущее</h2>
            </div>
            <div className={styles.teamGrid}>
              {team.map((member) => (
                <div key={member.id} className={styles.teamCard}>
                  <div className={styles.teamPhoto}>
                    <div className={styles.teamPlaceholder}>{member.initials}</div>
                  </div>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <p className={styles.teamDesc}>{member.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contacts Section */}
        <section className={styles.section} id="contacts">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag}>Свяжитесь с нами</p>
              <h2 className={styles.sectionTitle}>Оставьте заявку<br />и мы свяжемся с вами</h2>
            </div>
            <div className={styles.contactsGrid}>
              <ContactForm />
              <div className={styles.contactsInfo}>
                <div className={styles.contactBlock}>
                  <h3 className={styles.contactBlockTitle}>Контактные данные</h3>
                  <p className={styles.contactBlockItem}>
                    <span className={styles.contactBlockIcon}>📧</span>
                    <a href="mailto:info@module-house.ru">info@module-house.ru</a>
                  </p>
                  <p className={styles.contactBlockItem}>
                    <span className={styles.contactBlockIcon}>📱</span>
                    <a href="tel:+79001234567">+7 (900) 123-45-67</a>
                  </p>
                  <p className={styles.contactBlockItem}>
                    <span className={styles.contactBlockIcon}>📍</span>
                    <span>Москва, Россия</span>
                  </p>
                </div>
                <div className={styles.contactBlock}>
                  <h3 className={styles.contactBlockTitle}>Мы в соцсетях</h3>
                  <div className={styles.socialLinks}>
                    <a href="#" className={styles.socialLink} aria-label="Telegram">TG</a>
                    <a href="#" className={styles.socialLink} aria-label="VKontakte">VK</a>
                    <a href="#" className={styles.socialLink} aria-label="YouTube">YT</a>
                  </div>
                </div>
                <div className={styles.contactBlock}>
                  <h3 className={styles.contactBlockTitle}>Режим работы</h3>
                  <p className={styles.contactBlockItem}>Пн—Пт: 9:00 — 18:00</p>
                  <p className={styles.contactBlockItem}>Сб—Вс: по записи</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.container}>
            <div className={styles.footerInner}>
              <div className={styles.footerLogo}>
                <span className={styles.logoIcon}>⬡</span>
                <span className={styles.logoText}>MODULE</span>
              </div>
              <p className={styles.footerCopy}>&copy; 2026 Module. Все права защищены.</p>
              <div className={styles.footerLinks}>
                <a href="#about">О нас</a>
                <a href="#advantages">Преимущества</a>
                <a href="#projects">Проекты</a>
                <a href="#team">Команда</a>
                <a href="#contacts">Контакты</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}

const advantages = [
  { id: 1, icon: '⚡', title: 'Скорость', text: 'Сборка дома на участке за 2 недели. Производство модулей параллельно с подготовкой фундамента.' },
  { id: 2, icon: '🏗️', title: 'Заводское качество', text: 'Каждый модуль изготавливается в цеху с контролем качества на каждом этапе. Без зависимости от погоды.' },
  { id: 3, icon: '🌿', title: 'Экологичность', text: 'Минимум отходов при производстве. Энергоэффективные материалы и технологии утепления.' },
  { id: 4, icon: '📐', title: 'Гибкость планировок', text: 'Модульная система позволяет комбинировать блоки и создавать уникальные планировочные решения.' },
  { id: 5, icon: '💰', title: 'Прозрачная цена', text: 'Фиксированная стоимость проекта. Никаких скрытых платежей и неожиданных расходов.' },
  { id: 6, icon: '🔧', title: 'Масштабируемость', text: 'Дом можно расширить, добавив новые модули. Ваше жильё растёт вместе с вашими потребностями.' }
]

const projects = [
  { id: 1, image: '/images/3d-rendering-house-model.jpg', alt: 'Современный модульный дом', title: 'Скандинавский минимализм', meta: '120 м² · 3 модуля · Московская обл.', wide: true },
  { id: 2, image: '/images/3d-rendering-isometric-house.jpg', alt: 'Изометрический вид дома', title: 'Семейный коттедж', meta: '180 м² · 5 модулей · Тверская обл.', wide: false },
  { id: 3, image: '/images/Без имени.jpg', alt: 'Модульный дом', title: 'Архитектурное решение', meta: '110 м² · 3 модуля · Владимирская обл.', wide: false },
  { id: 4, image: '/images/3d-rendering-wooden-house.jpg', alt: 'Деревянный модульный дом', title: 'Лесное уединение', meta: '65 м² · 2 модуля · Калужская обл.', wide: false },
  { id: 5, image: '/images/modern-office-space-with-futuristic-decor-furniture.jpg', alt: 'Интерьерное решение', title: 'Панорамный интерьер', meta: 'Светлые пространства · Open plan', wide: false },
  { id: 6, image: '/images/photorealistic-house-with-wooden-architecture-timber-structure.jpg', alt: 'Фотореалистичный проект', title: 'Дом с террасой', meta: '145 м² · 4 модуля · Ленинградская обл.', wide: true },
  { id: 7, image: '/images/ai-generated-house-design.jpg', alt: 'Концепт дизайн', title: 'Вечерний уют', meta: '95 м² · 3 модуля · Подмосковье', wide: false }
]

const team = [
  { id: 1, initials: 'АИ', name: 'Алексей Иванов', role: 'Основатель и CEO', desc: 'Более 15 лет опыта в строительной отрасли. Визионер модульного строительства.' },
  { id: 2, initials: 'МК', name: 'Мария Козлова', role: 'Главный архитектор', desc: 'Автор уникальных модульных решений. Опыт проектирования свыше 10 лет.' },
  { id: 3, initials: 'ДС', name: 'Дмитрий Соколов', role: 'Инженер-конструктор', desc: 'Разрабатывает каркасные системы. Эксперт в области прочности и надёжности.' },
  { id: 4, initials: 'ЕВ', name: 'Елена Волкова', role: 'Руководитель производства', desc: 'Контролирует качество на каждом этапе. Оптимизирует производственные процессы.' }
]
