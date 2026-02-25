'use client'

import { useState, useEffect } from 'react'
import styles from './Header.module.css'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
  }, [isMobileMenuOpen])

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}>⬡</span>
          <span className={styles.logoText}>MODULE</span>
        </a>
        
        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.active : ''}`}>
          <ul className={styles.navList}>
            <li><a href="#about" className={styles.navLink} onClick={handleLinkClick}>О нас</a></li>
            <li><a href="#advantages" className={styles.navLink} onClick={handleLinkClick}>Преимущества</a></li>
            <li><a href="#projects" className={styles.navLink} onClick={handleLinkClick}>Проекты</a></li>
            <li><a href="#team" className={styles.navLink} onClick={handleLinkClick}>Команда</a></li>
            <li><a href="#contacts" className={styles.navLink} onClick={handleLinkClick}>Контакты</a></li>
          </ul>
        </nav>
        
        <a href="#contacts" className={styles.btnNav}>Оставить заявку</a>
        
        <button 
          className={`${styles.burger} ${isMobileMenuOpen ? styles.burgerActive : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Открыть меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
