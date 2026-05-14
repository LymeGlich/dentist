import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { testimonials } from '../../../mocks/home';

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="testimonials"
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
            {t('testimonials.label')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-navy-700 text-base md:text-lg max-w-xl">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

        {/* Testimonials Grid - 3 columns with masonry-like feel */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {testimonials.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="bg-white rounded-xl p-5 md:p-6 border border-navy-100 hover:shadow-md transition-all"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <i key={si} className="ri-star-fill text-amber-400 text-sm" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-navy-800 text-sm md:text-base leading-relaxed">
                &ldquo;{isRTL ? review.textAr : review.textEn}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-navy-100">
                <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0">
                  <i className="ri-user-line text-navy-500" />
                </div>
                <div>
                  <p className="text-navy-900 font-semibold text-sm">
                    {isRTL ? review.nameAr : review.name}
                  </p>
                  <p className="text-teal-500 text-xs font-medium">
                    {isRTL ? review.treatmentAr : review.treatment}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}