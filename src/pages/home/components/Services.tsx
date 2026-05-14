import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { services } from '../../../mocks/home';

export default function Services() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-16 md:py-24 bg-navy-100"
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
          <span className="inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            {t('services.label')}
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight max-w-2xl ${
              isRTL ? 'font-arabic ml-auto mr-0' : ''
            }`}
          >
            {t('services.title')}
          </h2>
          <p
            className={`mt-4 text-navy-500 text-base md:text-lg max-w-xl ${
              isRTL ? 'font-arabic ml-auto mr-0' : ''
            }`}
          >
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
              className="group bg-white rounded-xl p-5 md:p-6 border border-navy-100 hover:border-teal-200 hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="w-11 h-11 md:w-12 md:h-12 bg-navy-50 group-hover:bg-teal-50 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <i
                  className={`${service.icon} text-navy-600 group-hover:text-teal-500 text-lg md:text-xl transition-colors`}
                />
              </div>
              <h3 className="text-navy-900 font-semibold text-sm md:text-base mb-2">
                {isRTL ? service.titleAr : service.titleEn}
              </h3>
              <p className="text-navy-700 text-xs md:text-sm leading-relaxed">
                {isRTL ? service.descAr : service.descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}