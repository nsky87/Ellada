import { Mail, Send, MessageCircle, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer-border mt-20 border-t py-16">
      <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">

        {/* BRAND */}
        <div>
          <p className="footer-brand mb-6">Ellada Studio</p>
          <p className="text-muted max-w-sm text-sm leading-relaxed">
            Разработка и создание современных сайтов для малого бизнеса, творческих проектов и компаний. Создаём адаптивные сайты, лендинги и веб-приложения на WordPress, React и Next.js. Уделяем внимание скорости загрузки, удобству использования, SEO-оптимизации и дальнейшему развитию проектов.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h3 className="footer-heading mb-5">Меню</h3>
          <div className="flex flex-col gap-3 text-sm">
            <a href="#services" className="footer-link">Услуги</a>
            <a href="#work" className="footer-link">Портфолио</a>
            <a href="#about" className="footer-link">О нас</a>
            <a href="#contact" className="footer-link">Контакты</a>
          </div>
        </div>

        {/* CONTACTS */}
        <div>
          <h3 className="footer-heading mb-5">Контакты:</h3>
          
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="mailto:hello@ellada.studio"
              className="footer-link flex items-center gap-3"
            >
              <Mail className="footer-brand" size={16} />
              hello@ellada.studio
            </a>

            <a
              href="https://t.me/+380999391627"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в Telegram"
              className="footer-link flex items-center gap-3"
            >
              <Send className="footer-brand" size={16} />
              Telegram
            </a>

            <a
              href="https://wa.me/380999391627"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в WhatsApp"
              className="footer-link flex items-center gap-3"
            >
              <MessageCircle className="footer-brand" size={16} />
              WhatsApp
            </a>

            <a
              href="https://www.instagram.com/sky.nat"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в Instagram"
              className="footer-link flex items-center gap-3"
            >
            <Camera className="footer-brand" size={16} />
              Instagram
            </a>
          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-border text-muted mt-16 flex flex-col gap-4 border-t pt-8 text-sm md:flex-row md:items-center md:justify-between">
        <p>© 2026 Ellada Studio. Все права защищены.</p>
        <p>Разработано с атмосферой.</p>
      </div>
    </footer>
  );
}