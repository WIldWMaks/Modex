'use client'

import { useState, FormEvent } from 'react'
import styles from './ContactForm.module.css'

interface FormData {
  name: string
  phone: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Пожалуйста, укажите ваше имя'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Пожалуйста, укажите ваш телефон'
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Пожалуйста, укажите корректный email'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    setSubmitStatus('idle')
    
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          ...formData
        }).toString()
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', phone: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <form 
      className={styles.form} 
      onSubmit={handleSubmit}
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className={styles.hidden} aria-hidden="true">
        <label>
          Не заполняйте: <input name="bot-field" />
        </label>
      </p>

      <div className={styles.formGroup}>
        <label htmlFor="name" className={styles.label}>Ваше имя</label>
        <input
          type="text"
          id="name"
          name="name"
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          placeholder="Как к вам обращаться?"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="phone" className={styles.label}>Телефон</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
          placeholder="+7 (___) ___-__-__"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          required
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email" className={styles.label}>Email</label>
        <input
          type="email"
          id="email"
          name="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          placeholder="your@email.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message" className={styles.label}>Сообщение</label>
        <textarea
          id="message"
          name="message"
          className={`${styles.input} ${styles.textarea}`}
          placeholder="Расскажите о вашем проекте..."
          rows={4}
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
        />
      </div>

      <button 
        type="submit" 
        className={styles.submitBtn}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
      </button>

      {submitStatus === 'success' && (
        <p className={styles.successMessage}>Спасибо! Мы свяжемся с вами в ближайшее время.</p>
      )}
      
      {submitStatus === 'error' && (
        <p className={styles.errorMessage}>Произошла ошибка. Попробуйте еще раз.</p>
      )}

      <p className={styles.note}>Нажимая кнопку, вы соглашаетесь с обработкой персональных данных</p>
    </form>
  )
}
