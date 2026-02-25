# Технический дизайн: Миграция лендинга на Next.js

## Обзор

Данный документ описывает технический дизайн миграции существующего статического HTML/CSS/JS лендинга компании Module на современный фреймворк Next.js 14 с использованием App Router, TypeScript и React компонентов.

### Цели проекта

- Мигрировать статический сайт на Next.js 14+ с App Router
- Сохранить 100% визуального дизайна и пользовательского опыта
- Создать модульную компонентную архитектуру для упрощения поддержки
- Реализовать работающую форму сбора лидов через Netlify Forms
- Оптимизировать производительность (Lighthouse Performance > 90)
- Обеспечить полную адаптивность для всех устройств (320px - 1920px)

### Технологический стек

- **Framework**: Next.js 14+ (App Router, SSG)
- **Language**: TypeScript 5+
- **Styling**: CSS Modules + глобальные CSS переменные
- **Image Optimization**: next/image
- **Form Handling**: Netlify Forms
- **Deployment**: Netlify
- **Development**: ESLint, Prettier

### Ключевые особенности

- Статическая генерация (SSG) для максимальной производительности
- Компонентная архитектура с изоляцией стилей через CSS Modules
- Оптимизация изображений с lazy loading и placeholders
- Lightbox галерея с клавиатурной навигацией
- Адаптивное burger-меню для мобильных устройств
- Анимации при скролле через Intersection Observer API
- SEO оптимизация с meta тегами и семантической разметкой


## Архитектура

### Структура проекта

```
nextjs-landing/
├── app/
│   ├── layout.tsx              # Root layout с метаданными
│   ├── page.tsx                # Главная страница (композиция секций)
│   ├── globals.css             # Глобальные стили и CSS переменные
│   └── fonts/                  # Локальные шрифты (опционально)
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── Header.module.css
│   ├── Footer/
│   │   ├── Footer.tsx
│   │   └── Footer.module.css
│   ├── sections/
│   │   ├── Hero/
│   │   │   ├── Hero.tsx
│   │   │   └── Hero.module.css
│   │   ├── About/
│   │   │   ├── About.tsx
│   │   │   └── About.module.css
│   │   ├── Advantages/
│   │   │   ├── Advantages.tsx
│   │   │   └── Advantages.module.css
│   │   ├── Projects/
│   │   │   ├── Projects.tsx
│   │   │   └── Projects.module.css
│   │   ├── Team/
│   │   │   ├── Team.tsx
│   │   │   └── Team.module.css
│   │   └── Contacts/
│   │       ├── Contacts.tsx
│   │       └── Contacts.module.css
│   ├── ui/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.module.css
│   │   ├── ProjectCard/
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ProjectCard.module.css
│   │   ├── TeamCard/
│   │   │   ├── TeamCard.tsx
│   │   │   └── TeamCard.module.css
│   │   ├── AdvantageCard/
│   │   │   ├── AdvantageCard.tsx
│   │   │   └── AdvantageCard.module.css
│   │   └── Lightbox/
│   │       ├── Lightbox.tsx
│   │       └── Lightbox.module.css
│   └── forms/
│       ├── ContactForm/
│       │   ├── ContactForm.tsx
│       │   └── ContactForm.module.css
│       └── FormInput/
│           ├── FormInput.tsx
│           └── FormInput.module.css
├── hooks/
│   ├── useScrollAnimation.ts   # Intersection Observer для анимаций
│   ├── useScrollHeader.ts      # Эффект header при скролле
│   └── useMobileMenu.ts        # Логика burger-меню
├── lib/
│   └── validation.ts           # Валидация формы
├── types/
│   └── index.ts                # TypeScript типы
├── public/
│   └── images/                 # Изображения проектов
├── next.config.js
├── tsconfig.json
├── netlify.toml
└── package.json
```

### Архитектурные принципы

1. **Разделение ответственности**: Каждый компонент отвечает за одну задачу
2. **Композиция**: Страница собирается из независимых секций
3. **Изоляция стилей**: CSS Modules предотвращают конфликты имен классов
4. **Переиспользуемость**: UI компоненты (Button, Card) используются в разных секциях
5. **Типобезопасность**: TypeScript для всех компонентов и функций
6. **Производительность**: SSG + оптимизация изображений + code splitting


### Диаграмма компонентов

```mermaid
graph TD
    A[app/page.tsx] --> B[Header]
    A --> C[Hero]
    A --> D[About]
    A --> E[Advantages]
    A --> F[Projects]
    A --> G[Team]
    A --> H[Contacts]
    A --> I[Footer]
    
    B --> J[Button]
    C --> J
    H --> J
    
    E --> K[AdvantageCard]
    F --> L[ProjectCard]
    F --> M[Lightbox]
    G --> N[TeamCard]
    H --> O[ContactForm]
    
    O --> P[FormInput]
    O --> Q[validation.ts]
    
    C --> R[useScrollAnimation]
    D --> R
    E --> R
    F --> R
    G --> R
    H --> R
    
    B --> S[useScrollHeader]
    B --> T[useMobileMenu]
```

## Компоненты и интерфейсы

### Основные компоненты

#### 1. Header Component

**Назначение**: Фиксированная навигация с адаптивным burger-меню

**Props**:
```typescript
interface HeaderProps {
  // Нет props - компонент самодостаточный
}
```

**Состояние**:
- `isScrolled: boolean` - флаг прокрутки страницы > 50px
- `isMobileMenuOpen: boolean` - состояние burger-меню

**Функциональность**:
- Отслеживание скролла для изменения стилей
- Открытие/закрытие мобильного меню
- Плавная прокрутка к секциям при клике на ссылки
- Блокировка скролла body при открытом меню


#### 2. Button Component

**Назначение**: Переиспользуемая кнопка с вариантами стилей

**Props**:
```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'nav';
  size?: 'md' | 'lg';
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}
```

**Варианты**:
- `primary` - акцентная кнопка с фоном
- `outline` - кнопка с обводкой
- `nav` - компактная кнопка для навигации

#### 3. ProjectCard Component

**Назначение**: Карточка проекта с hover эффектами

**Props**:
```typescript
interface ProjectCardProps {
  image: string;
  alt: string;
  title: string;
  meta: string;
  wide?: boolean;
  onClick: () => void;
}
```

**Эффекты**:
- Увеличение изображения при hover
- Overlay с иконкой увеличения
- 3D tilt эффект при движении мыши
- Свечение акцентным цветом

#### 4. Lightbox Component

**Назначение**: Модальное окно для просмотра изображений

**Props**:
```typescript
interface LightboxProps {
  images: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}
```

**Функциональность**:
- Навигация стрелками клавиатуры
- Закрытие по Escape или клику вне изображения
- Счетчик изображений
- Анимация появления/исчезновения


#### 5. ContactForm Component

**Назначение**: Форма сбора лидов с валидацией

**Props**:
```typescript
interface ContactFormProps {
  // Нет props - форма самодостаточная
}
```

**Состояние**:
```typescript
interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

interface SubmitState {
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;
}
```

**Валидация**:
- Имя: обязательное, не пустое
- Телефон: обязательное, не пустое
- Email: опциональное, но если заполнено - валидный формат
- Сообщение: опциональное

**Функциональность**:
- Валидация при отправке
- Отображение ошибок под полями
- Индикатор загрузки при отправке
- Сообщение об успехе/ошибке
- Интеграция с Netlify Forms

#### 6. AdvantageCard, TeamCard Components

**Назначение**: Карточки для секций Advantages и Team

**Props**:
```typescript
interface AdvantageCardProps {
  icon: string;
  title: string;
  description: string;
}

interface TeamCardProps {
  initials: string;
  name: string;
  role: string;
  description: string;
}
```

### Custom Hooks

#### useScrollAnimation

**Назначение**: Анимация элементов при появлении в viewport

```typescript
function useScrollAnimation(ref: RefObject<HTMLElement>): boolean {
  // Возвращает true когда элемент виден
  // Использует Intersection Observer API
}
```

**Параметры**:
- `threshold: 0.1` - 10% элемента должно быть видно
- `rootMargin: '0px 0px -80px 0px'` - триггер чуть раньше


#### useScrollHeader

**Назначение**: Отслеживание скролла для изменения стилей header

```typescript
function useScrollHeader(): boolean {
  // Возвращает true когда pageYOffset > 50
}
```

#### useMobileMenu

**Назначение**: Управление состоянием мобильного меню

```typescript
function useMobileMenu(): {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
} {
  // Управляет состоянием меню и блокировкой скролла
}
```

## Модели данных

### Project

```typescript
interface Project {
  id: number;
  image: string;
  alt: string;
  title: string;
  meta: string;
  wide?: boolean;
}
```

**Пример**:
```typescript
const projects: Project[] = [
  {
    id: 0,
    image: '/images/3d-rendering-house-model.jpg',
    alt: 'Современный модульный дом',
    title: 'Скандинавский минимализм',
    meta: '120 м² · 3 модуля · Московская обл.',
    wide: true
  },
  // ...
];
```

### Advantage

```typescript
interface Advantage {
  id: number;
  icon: string;
  title: string;
  description: string;
}
```

**Пример**:
```typescript
const advantages: Advantage[] = [
  {
    id: 1,
    icon: '⚡',
    title: 'Скорость',
    description: 'Сборка дома на участке за 2 недели...'
  },
  // ...
];
```

### TeamMember

```typescript
interface TeamMember {
  id: number;
  initials: string;
  name: string;
  role: string;
  description: string;
}
```

**Пример**:
```typescript
const team: TeamMember[] = [
  {
    id: 1,
    initials: 'АИ',
    name: 'Алексей Иванов',
    role: 'Основатель и CEO',
    description: 'Более 15 лет опыта в строительной отрасли...'
  },
  // ...
];
```


### FormData

```typescript
interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  'form-name': string;  // Для Netlify Forms
  'bot-field'?: string; // Honeypot для защиты от спама
}
```

### Metadata (SEO)

```typescript
interface PageMetadata {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    type: 'website';
    locale: 'ru_RU';
  };
}
```

**Пример**:
```typescript
export const metadata: Metadata = {
  title: 'Module — Модульные дома нового поколения',
  description: 'Проектирование и производство модульных каркасных конструкций...',
  openGraph: {
    title: 'Module — Модульные дома нового поколения',
    description: 'Проектирование и производство модульных каркасных конструкций...',
    type: 'website',
    locale: 'ru_RU',
  },
};
```

## Стилизация

### CSS Variables (globals.css)

```css
:root {
  /* Colors */
  --color-bg: #0a0a0a;
  --color-bg-light: #111111;
  --color-bg-card: #161616;
  --color-bg-card-hover: #1c1c1c;
  --color-text: #f0f0f0;
  --color-text-muted: #888888;
  --color-accent: #00d4aa;
  --color-accent-dark: #00b391;
  --color-accent-glow: rgba(0, 212, 170, 0.15);
  --color-border: #222222;
  --color-border-light: #333333;

  /* Typography */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 2rem;
  --font-size-4xl: 2.5rem;
  --font-size-5xl: 3.5rem;
  --font-size-6xl: 4.5rem;

  /* Spacing */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  /* Transitions */
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### CSS Modules Pattern

Каждый компонент имеет свой `.module.css` файл с изолированными стилями:

```css
/* Button.module.css */
.button {
  display: inline-flex;
  align-items: center;
  /* ... */
}

.primary {
  background: var(--color-accent);
  color: var(--color-bg);
}

.outline {
  background: transparent;
  border: 1px solid var(--color-border-light);
}
```

Использование в компоненте:
```typescript
import styles from './Button.module.css';

<button className={`${styles.button} ${styles[variant]}`}>
```

