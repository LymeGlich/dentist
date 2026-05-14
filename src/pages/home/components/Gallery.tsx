import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { clinicPhotos } from '../../../mocks/home';

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative py-16 md:py-24 bg-white"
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
            {t('gallery.label')}
          </span>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight ${isRTL ? 'font-arabic' : ''}`}>
            {t('gallery.title')}
          </h2>
          <p className={`mt-4 text-navy-700 text-base md:text-lg max-w-2xl ${isRTL ? 'font-arabic mr-0 ml-auto text-right' : ''}`}>
            {t('gallery.subtitle')}
          </p>
        </motion.div>

        {/* Photo Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        >
          {clinicPhotos.map((photo, i) => (
            <motion.button
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              onClick={() => setLightbox(i)}
              className={`relative group overflow-hidden rounded-2xl bg-navy-100 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                i === 0 ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-1' : ''
              }`}
            >
              <div className={`w-full ${i === 0 ? 'aspect-square' : 'aspect-square'}`}>
                <img
                  src={photo.src}
                  alt={isRTL ? photo.altAr : photo.altEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/40 transition-all duration-500 flex items-end p-4 md:p-5">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                  {isRTL ? photo.altAr : photo.altEn}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Facebook Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8"
        >
          <a
            href="https://www.facebook.com/people/Dental-Touch/61577274846331/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-teal-500 hover:text-teal-600 font-semibold text-sm transition-colors"
          >
            <i className="ri-facebook-circle-fill text-lg" />
            {isRTL ? 'شاهد المزيد على فيسبوك' : 'See more on Facebook'}
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-navy-950/95 flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <i className="ri-close-line text-xl" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(lightbox > 0 ? lightbox - 1 : clinicPhotos.length - 1);
            }}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <i className="ri-arrow-left-s-line text-xl" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(lightbox < clinicPhotos.length - 1 ? lightbox + 1 : 0);
            }}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <i className="ri-arrow-right-s-line text-xl" />
          </button>
          <div className="max-w-4xl max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={clinicPhotos[lightbox].src}
              alt={isRTL ? clinicPhotos[lightbox].altAr : clinicPhotos[lightbox].altEn}
              className="max-w-full max-h-[80vh] rounded-xl object-contain"
            />
            <p className="text-white/80 text-center text-sm mt-3">
              {isRTL ? clinicPhotos[lightbox].altAr : clinicPhotos[lightbox].altEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}