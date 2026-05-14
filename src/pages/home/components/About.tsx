import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-16 md:py-24 bg-white"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full px-4 md:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`mb-10 md:mb-14 ${isRTL ? 'text-right' : ''}`}
        >
          <span className="inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            {t('about.label')}
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight ${
              isRTL ? 'font-arabic' : ''
            }`}
          >
            {t('about.title')}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          {/* Image Side - Real Doctor Photo from Facebook */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 40 : -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://scontent-dfw5-2.xx.fbcdn.net/v/t39.30808-1/508343282_122102262140909161_5125449088621673012_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s720x720&_nc_cat=100&ccb=1-7&_nc_sid=3ab345&_nc_ohc=38eoGZDqZuAQ7kNvwH_Kb3f&_nc_oc=AdruITe8oIQn6nudYfIbbCP9C5q05rBXGK287tqWkMwiPQ5j51BwUf90TvvFkp_8a58&_nc_zt=24&_nc_ht=scontent-dfw5-2.xx&_nc_gid=eGvLFi64AueL30pLx3G65w&_nc_ss=7b289&oh=00_Af6pS9m1wDfx_jxj8GEPFd2avNVu2dFJHV-zU4wT-PdHnw&oe=6A0B65BE"
                alt="Dr. Abd Elrahman Osama - Dental Touch"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              {/* Overlay info card */}
              <div
                className={`absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 md:p-5 shadow-lg ${
                  isRTL ? 'text-right' : ''
                }`}
              >
                <p className="text-navy-900 font-bold text-base md:text-lg">
                  {isRTL ? t('about.doctorName') : t('about.doctorName')}
                </p>
                <p className="text-teal-600 text-xs md:text-sm font-medium mt-1">
                  {t('about.specialty')}
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <i className="ri-award-line text-teal-500 text-sm" />
                  <span className="text-navy-600 text-xs">
                    {t('about.credential')}
                  </span>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-teal-100 rounded-2xl -z-10 hidden lg:block" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={isRTL ? 'text-right' : ''}
          >
            <p
              className={`text-navy-800 text-base md:text-lg leading-relaxed ${
                isRTL ? 'font-arabic' : ''
              }`}
            >
              {t('about.subtitle')}
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-navy-50 rounded-xl p-5 md:p-6">
                <div className="w-10 h-10 md:w-11 md:h-11 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <i className="ri-emotion-happy-line text-teal-500 text-lg md:text-xl" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-navy-900">{t('about.stat1Value')}</p>
                <p className="text-navy-700 text-sm mt-1">{t('about.stat1Label')}</p>
              </div>
              <div className="bg-teal-50 rounded-xl p-5 md:p-6">
                <div className="w-10 h-10 md:w-11 md:h-11 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <i className="ri-time-line text-teal-500 text-lg md:text-xl" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-navy-900">{t('about.stat2Value')}</p>
                <p className="text-navy-700 text-sm mt-1">{t('about.stat2Label')}</p>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-8 p-5 md:p-6 border-l-4 border-teal-400 bg-navy-50/50 rounded-r-xl">
              <p className="text-navy-700 italic text-base md:text-lg leading-relaxed">
                &ldquo;{t('about.quote')}&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}