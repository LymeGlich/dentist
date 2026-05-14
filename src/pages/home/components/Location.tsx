import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { homeData } from '../../../mocks/home';

export default function Location() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const mapSrc =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.588292687938!2d32.711!3d26.1551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzE4LjQiTiAzMsKwNDInMzkuNiJF!5e0!3m2!1sen!2seg!4v1700000000000';

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=26.1551,32.7160`;

  return (
    <section
      id="location"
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
            {t('location.label')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
            {t('location.title')}
          </h2>
          <p className="mt-4 text-navy-700 text-base md:text-lg max-w-xl">
            {t('location.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 rounded-2xl overflow-hidden border border-navy-200 bg-white h-[320px] md:h-[440px]"
          >
            <iframe
              title="Dental Touch Location"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(10%) contrast(1.05)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-5 md:p-6 border border-navy-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0">
                  <i className="ri-map-pin-line text-teal-500 text-lg" />
                </div>
                <div>
                  <p className="text-navy-900 font-semibold text-sm md:text-base">
                    {t('location.addressTitle')}
                  </p>
                  <p className="text-navy-600 text-sm mt-1 leading-relaxed">
                    {isRTL ? homeData.addressAr : homeData.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl p-5 md:p-6 border border-navy-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0">
                  <i className="ri-time-line text-teal-500 text-lg" />
                </div>
                <div className="flex-1">
                  <p className="text-navy-900 font-semibold text-sm md:text-base">
                    {t('footer.hours')}
                  </p>
                  <ul className="mt-2 space-y-2">
                    {homeData.workingHours.map((wh, i) => (
                      <li key={i} className="flex justify-between text-sm">
                        <span className="text-navy-600">
                          {isRTL ? wh.dayAr : wh.dayEn}
                        </span>
                        <span className="text-navy-900 font-medium">
                          {wh.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-5 md:p-6 border border-navy-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-teal-50 shrink-0">
                  <i className="ri-phone-line text-teal-500 text-lg" />
                </div>
                <div>
                  <p className="text-navy-900 font-semibold text-sm md:text-base">
                    {t('location.phoneTitle')}
                  </p>
                  <a
                    href={`tel:${homeData.phoneRaw}`}
                    className="text-teal-500 text-sm font-medium mt-1 inline-block hover:underline"
                  >
                    {homeData.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-1">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-full transition-all whitespace-nowrap"
              >
                <i className="ri-direction-line" />
                {t('location.directionsBtn')}
              </a>
              <a
                href={`https://wa.me/${homeData.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#22c35e] text-white font-semibold text-sm rounded-full transition-all whitespace-nowrap"
              >
                <i className="ri-whatsapp-line" />
                {t('location.whatsappBtn')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}