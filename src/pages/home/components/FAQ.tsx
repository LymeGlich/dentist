import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { faqData } from '../../../mocks/home';

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      ref={ref}
      className="relative py-16 md:py-24 bg-navy-100"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-14"
          >
            <span className="inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
              {t('faq.label')}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
              {t('faq.title')}
            </h2>
            <p className="mt-4 text-navy-700 text-base md:text-lg">
              {t('faq.subtitle')}
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            {faqData.map((faq, i) => (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-navy-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`w-full flex items-center justify-between px-5 py-4 md:px-6 md:py-5 text-left transition-colors hover:bg-navy-50/50 ${
                    openIndex === i ? 'bg-navy-50/50' : ''
                  }`}
                >
                  <span className="text-navy-900 font-semibold text-sm md:text-base pr-4">
                    {isRTL ? faq.questionAr : faq.questionEn}
                  </span>
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full bg-navy-100 shrink-0 transition-all ${
                      openIndex === i ? 'bg-teal-400 rotate-180' : ''
                    }`}
                  >
                    <i
                      className={`ri-arrow-down-s-line text-navy-600 transition-colors ${
                        openIndex === i ? 'text-navy-900' : ''
                      }`}
                    />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 md:px-6 md:pb-6">
                    <p className="text-navy-700 text-sm md:text-base leading-relaxed">
                      {isRTL ? faq.answerAr : faq.answerEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}