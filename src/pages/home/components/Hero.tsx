import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { openWhatsAppModal } from '../../../hooks/useWhatsAppModal';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const scrollToBooking = () => {
    const el = document.querySelector('#booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const badges = [
    { icon: 'ri-user-star-line', text: t('hero.badge1') },
    { icon: 'ri-microscope-line', text: t('hero.badge2') },
    { icon: 'ri-shield-check-line', text: t('hero.badge3') },
    { icon: 'ri-heart-3-line', text: t('hero.badge4') },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://storage.readdy-site.link/project_files/f0928933-e9d6-43e4-b251-f68336ab5805/ac41d1a2-bcca-4fe9-87a7-70de687cb332_ChatGPT-Image-May-14-2026-12_50_25-PM.png?v=62c3fdd807e4d89b27575b4eacc642e5"
          alt="Dental Touch Clinic"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-900/60 to-navy-950/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 md:px-8 lg:px-12 pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="max-w-4xl">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight ${
              isRTL ? 'font-arabic' : ''
            }`}
          >
            {t('hero.headline')}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className={`mt-5 md:mt-6 text-base md:text-lg text-white/80 max-w-2xl leading-relaxed ${
              isRTL ? 'font-arabic text-right' : ''
            }`}
          >
            {t('hero.subheadline')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className={`mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 ${
              isRTL ? 'sm:flex-row-reverse' : ''
            }`}
          >
            <button
              onClick={scrollToBooking}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-teal-400 hover:bg-teal-300 text-navy-950 font-semibold text-base rounded-full transition-all whitespace-nowrap"
            >
              <i className="ri-calendar-line" />
              {t('hero.ctaBook')}
            </button>
            <button
              onClick={openWhatsAppModal}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 hover:border-white/70 text-white font-semibold text-base rounded-full transition-all bg-white/5 hover:bg-white/10 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line text-lg" />
              {t('hero.ctaWhatsapp')}
            </button>
          </motion.div>
        </div>

        {/* Floating Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
          className="mt-12 md:mt-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-w-4xl">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="flex items-center gap-2.5 px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-lg bg-teal-400/20 shrink-0">
                  <i className={`${badge.icon} text-teal-300 text-sm md:text-base`} />
                </div>
                <span className="text-white text-xs md:text-sm font-medium leading-tight">
                  {badge.text}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}