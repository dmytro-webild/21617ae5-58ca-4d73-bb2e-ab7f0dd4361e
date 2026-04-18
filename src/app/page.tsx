"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "О студии",
          id: "about",
        },
        {
          name: "Процесс",
          id: "process",
        },
        {
          name: "Контакты",
          id: "contact",
        },
      ]}
      brandName="LOCO architect"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "plain",
      }}
      title="Вы приходите с участком и бюджетом — мы уходим когда вручаем ключи"
      description="LOCO Architect— комплексный подход к архитектуре в Ташкенте."
      buttons={[
        {
          text: "Оставить контакт",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/building-exterior-with-window-balcony-pattern_74190-8325.jpg"
      videoSrc="http://img.b2bpic.net/free-photo/view-modern-futuristic-work-space-with-furniture_23-2151797641.jpg"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797658.jpg",
          alt: "Modern office space with futuristic decor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821376.jpg",
          alt: "Futuristic kitchen interior design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/photo-concrete-stairs_400718-31.jpg",
          alt: "Photo of concrete stairs",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797675.jpg",
          alt: "Modern office space with futuristic decor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/low-angle-view-skylight-hong-kong-residential-old-architecture_181624-29780.jpg",
          alt: "Low angle view of the skylight",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Архитектура",
        },
        {
          type: "text",
          text: "Дизайн",
        },
        {
          type: "text",
          text: "Строительство",
        },
        {
          type: "text",
          text: "Геология",
        },
        {
          type: "text",
          text: "Авторский надзор",
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Стройка без системы"
      description={[
        "Архитектор, строители, поставщики — каждый сам по себе. Вы посередине.",
      ]}
    />
  </div>

  <div id="solution" data-section="solution">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Наш подход"
      description={[
        "Один договор. Геология. Проект. Строительство. Сдача. Одна команда. Один ответственный.",
      ]}
    />
  </div>

  <div id="process" data-section="process">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          label: "Шаг 1",
          title: "Анализ участка",
          items: [
            "Оценка грунта",
            "Инсоляция",
            "Топография",
          ],
        },
        {
          id: "2",
          label: "Шаг 2",
          title: "Проектирование и смета",
          items: [
            "Архитектурный проект",
            "Конструктив",
            "Детальный бюджет",
          ],
        },
        {
          id: "3",
          label: "Шаг 3",
          title: "Реализация и сдача",
          items: [
            "Строительство",
            "Авторский надзор",
            "Передача ключей",
          ],
        },
      ]}
      title="Как мы работаем"
      description="Пошаговый цикл создания вашего идеального пространства."
    />
  </div>

  <div id="audience" data-section="audience">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Для кого мы работаем"
      description={[
        "Мы работаем с теми, у кого есть деньги и нет желания тратить время на процесс.",
      ]}
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Профессионалы",
          quote: "Полное спокойствие на каждом этапе.",
          name: "Алишер К.",
          role: "Бизнесмен",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-abstract-shadow-details_23-2149210751.jpg",
        },
        {
          id: "t2",
          title: "Качество",
          quote: "Системный подход сэкономил мне кучу времени.",
          name: "Елена М.",
          role: "Предприниматель",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-black-wave-background_1017-3114.jpg",
        },
        {
          id: "t3",
          title: "Надежность",
          quote: "От проекта до ключей без головной боли.",
          name: "Рустам Д.",
          role: "Инвестор",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-patterned-glass-texture_53876-145164.jpg",
        },
        {
          id: "t4",
          title: "Локация",
          quote: "Лучшие архитектурные решения в Ташкенте.",
          name: "Дильдора Х.",
          role: "Частный заказчик",
          imageSrc: "http://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012374.jpg",
        },
        {
          id: "t5",
          title: "Результат",
          quote: "Премиальный уровень сервиса и качества.",
          name: "Бахтиёр С.",
          role: "Владелец бизнеса",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-laptop-full-shot_23-2148993903.jpg",
        },
      ]}
      title="Почему LOCO"
      description="Мнения наших клиентов о сотрудничестве."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Разберём ваш объект"
      description="Оставьте заявку, и мы свяжемся с вами для обсуждения деталей."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Ваше имя",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Номер телефона",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Краткое описание задачи",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/low-angle-shot-beautiful-white-interior-modern-architecture_181624-21886.jpg"
      buttonText="Разберём ваш объект"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="LOCO architect"
      columns={[
        {
          title: "Навигация",
          items: [
            {
              label: "О студии",
              href: "#about",
            },
            {
              label: "Процесс",
              href: "#process",
            },
          ],
        },
        {
          title: "Связь",
          items: [
            {
              label: "Telegram",
              href: "https://t.me/locostudio",
            },
            {
              label: "Instagram",
              href: "https://instagram.com/locostudio",
            },
          ],
        },
      ]}
      copyrightText="© 2025 LOCO Studio. Все права защищены."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
