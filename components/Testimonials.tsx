"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";

const testimonials = [
  {
    quote: "We have been working with Ellada Studio for quite some time. Natalya redesigned and updated our websites, Taurus Strategy and Taurus LG, handling front-end development, SEO optimization and ongoing technical support. She approaches every task with care and a clear understanding of our business needs. What we especially appreciate is that the collaboration doesn't end when a website goes live — we can always count on continued support and further improvements.",
    name: "Ivan D.",
    role: "Company Representative",
    company: "Taurus Strategy / Taurus LG",
    type: "Website Redesign, Web Development & SEO",
  },
  {
    quote: "We contacted Natalya to update our zemicrussia.ru website. What we received was much more than a simple visual refresh: a complete redesign, a modern look, intuitive structure, clean front-end development and a fully populated product catalog. The work was carried out with great attention to detail, and we are very pleased with the result.",
    name: "Yaroslav Y.",
    role: "CEO",
    company: "Zemic",
    type: "Website Redesign, Web Development",
  },
  {
    quote: "Natalya helped create a modern and user-friendly online fabric store. We especially appreciated the attention to product presentation, catalog structure and design details. The website looks elegant, is easy for customers to navigate and works smoothly across different devices.",
    name: "Anna Kovács",
    role: "Store Owner",
    company: "Studio Kovács",
    type: "WordPress разработка + WooCommerce",
  },
  {
    quote: "Natalya helped us develop an online store for our travel service. The result is a clear and user-friendly website with a well-structured layout that makes it easy for customers to explore and find the services they need. We appreciated her attentive approach, careful implementation and willingness to consider our requirements.",
    name: "Mikhail",
    role: "Company Representative",
    company: "IsraStar",
    type: "WordPress & WooCommerce",
  },
  {
    quote: "We have been working with Natalya for many years and have completed numerous web projects together. She has handled website development and improvements using HTML, CSS and JavaScript, as well as WordPress projects. We appreciate her attention to detail, reliability and willingness to find solutions even for non-standard requests. It is reassuring to know that we can count on her expertise and ongoing support throughout our long-term collaboration.",
    name: "Alexander K.",
    role: "Founder",
    company: "IT Company",
    type: "HTML, CSS, JavaScript & WordPress",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef(0);

  const go = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => go(current === 0 ? testimonials.length - 1 : current - 1);
  const next = () => go(current === testimonials.length - 1 ? 0 : current + 1);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="mb-16 flex items-center justify-between border-b section-header pb-6"
      >
        <h2 className="text-3xl font-light md:text-5xl">Client Stories</h2>
        <span className="section-label text-sm uppercase tracking-[0.3em]">
          Testimonials
        </span>
      </motion.div>

      {/* ФОНОВАЯ КАВЫЧКА */}
      <div className="testimonial-bg-quote" aria-hidden="true">"</div>

      {/* СЛАЙДЕР */}
      <div className="relative mx-auto max-w-3xl">

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 60 }),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: d * -60 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="testimonial-card"
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 50) next();
              if (diff < -50) prev();
            }}
          >
            <div className="testimonial-quote-mark">"</div>

            <p className="testimonial-text">{t.quote}</p>

            <div className="testimonial-line mt-8 mb-6" />

            <div className="flex items-center justify-between">
              <div>
                <p className="testimonial-name">{t.name}</p>
                <p className="testimonial-role">{t.role}, {t.company}</p>
              </div>
              <span className="testimonial-type">{t.type}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* НАВИГАЦИЯ */}
        <div className="mt-10 flex items-center justify-between">

          {/* СТРЕЛКИ */}
          <div className="hidden md:flex gap-3">
            <button onClick={prev} className="services-arrow" aria-label="Previous">
              ←
            </button>
            <button onClick={next} className="services-arrow" aria-label="Next">
              →
            </button>
          </div>

          {/* ТОЧКИ */}
          <div className="flex gap-2 mx-auto md:mx-0">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`testimonial-dot ${i === current ? "testimonial-dot--active" : ""}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* СЧЁТЧИК */}
          <p className="testimonial-counter hidden md:block">
            {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </p>

        </div>
      </div>

    </section>
  );
}