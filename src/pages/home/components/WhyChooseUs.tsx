import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { whyChooseUs } from '../../../mocks/home';

export default function WhyChooseUs() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative py-16 md:py-24 bg-navy-900"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full px-4 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`mb-10 md:mb-14 ${isRTL ? 'text-right' : ''}`}
        >
          <span className="inline-block text-teal-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            {t('whyUs.label')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl">
            {t('whyUs.title')}
          </h2>
          <p className="mt-4 text-navy-300 text-base md:text-lg max-w-xl">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="group bg-navy-800/60 hover:bg-navy-800 rounded-xl p-5 md:p-6 border border-navy-700/50 hover:border-teal-400/30 transition-all duration-300"
            >
              <div className="w-11 h-11 md:w-12 md:h-12 bg-teal-400/10 group-hover:bg-teal-400/20 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <i
                  className={`${item.icon} text-teal-400 text-lg md:text-xl`}
                />
              </div>
              <h3 className="text-white font-semibold text-sm md:text-base mb-2">
                {isRTL ? item.titleAr : item.titleEn}
              </h3>
              <p className="text-navy-300 text-xs md:text-sm leading-relaxed">
                {isRTL ? item.descAr : item.descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}