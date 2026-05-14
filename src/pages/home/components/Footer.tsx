import { useTranslation } from 'react-i18next';
import { homeData } from '../../../mocks/home';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const navLinks = [
    { key: 'home', href: '#hero' },
    { key: 'about', href: '#about' },
    { key: 'services', href: '#services' },
    { key: 'gallery', href: '#gallery' },
    { key: 'testimonials', href: '#testimonials' },
    { key: 'booking', href: '#booking' },
    { key: 'faq', href: '#faq' },
    { key: 'location', href: '#location' },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative bg-navy-900 rounded-t-3xl mt-8 mx-2 md:mx-4"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full px-6 md:px-10 lg:px-14 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-teal-400 flex items-center justify-center">
                <i className="ri-tooth-line text-navy-900 text-lg" />
              </div>
              <span className="text-white text-lg font-bold">{t('footer.clinicName')}</span>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed mb-5">
              {t('footer.tagline')}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/people/Dental-Touch/61577274846331/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group"
              >
                <i className="ri-facebook-fill text-navy-300 group-hover:text-navy-900 text-sm" />
              </a>
              <a
                href="https://wa.me/201556967965"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group"
              >
                <i className="ri-whatsapp-line text-navy-300 group-hover:text-navy-900 text-sm" />
              </a>
              <a
                href={`mailto:${homeData.email}`}
                className="w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group"
              >
                <i className="ri-mail-line text-navy-300 group-hover:text-navy-900 text-sm" />
              </a>
              <a
                href="tel:+201556967965"
                className="w-9 h-9 bg-navy-800 hover:bg-teal-400 rounded-lg flex items-center justify-center transition-colors group"
              >
                <i className="ri-phone-line text-navy-300 group-hover:text-navy-900 text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-navy-300 hover:text-teal-400 text-sm transition-colors"
                  >
                    {t(`nav.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <i className="ri-phone-line text-teal-400 mt-0.5 text-sm" />
                <a
                  href={`tel:${homeData.phoneRaw}`}
                  className="text-navy-300 hover:text-teal-400 text-sm transition-colors"
                >
                  {homeData.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="ri-mail-line text-teal-400 mt-0.5 text-sm" />
                <a
                  href={`mailto:${homeData.email}`}
                  className="text-navy-300 hover:text-teal-400 text-sm transition-colors"
                >
                  {homeData.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="ri-map-pin-line text-teal-400 mt-0.5 text-sm" />
                <span className="text-navy-300 text-sm leading-relaxed">
                  {isRTL ? homeData.addressAr : homeData.address}
                </span>
              </li>
            </ul>

            <h4 className="text-white font-semibold text-sm mt-6 mb-4">{t('footer.hours')}</h4>
            <ul className="space-y-2">
              {homeData.workingHours.map((wh, i) => (
                <li key={i} className="flex justify-between text-sm">
                  <span className="text-navy-300">
                    {isRTL ? wh.dayAr : wh.dayEn}
                  </span>
                  <span className="text-white font-medium">{wh.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map + Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.followUs')}</h4>
            {/* Google Maps Embed */}
            <div className="rounded-xl overflow-hidden mb-5 h-32 md:h-36 bg-navy-800">
              <iframe
                title="Dental Touch Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.588292687938!2d32.711!3d26.1551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzE4LjQiTiAzMsKwNDInMzkuNiJF!5e0!3m2!1sen!2seg!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(20%) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Google Review CTA */}
            <div className="mb-5 p-3 bg-navy-800 rounded-xl border border-navy-700">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-amber-500/20 shrink-0">
                  <i className="ri-star-fill text-amber-400 text-sm" />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">
                    {t('footer.googleReviewTitle')}
                  </p>
                  <p className="text-navy-400 text-xs mt-0.5">
                    {t('footer.googleReviewDesc')}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-navy-300 text-sm mb-3">{t('footer.newsletter')}</p>
            <form
              data-readdy-form
              action="https://readdy.ai/api/form/d82p0dnp40588l3v5pug"
              method="POST"
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new URLSearchParams();
                const formData = new FormData(form);
                formData.forEach((value, key) => data.append(key, value as string));
                fetch(form.action, {
                  method: 'POST',
                  body: data,
                  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                });
                form.reset();
              }}
            >
              <input
                type="email"
                name="email"
                placeholder={t('footer.newsletterPlaceholder')}
                required
                className="flex-1 px-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-white text-sm placeholder-navy-400 focus:outline-none focus:border-teal-400 transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-teal-400 hover:bg-teal-500 text-navy-950 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                {t('footer.newsletterBtn')}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-navy-400 text-xs text-center sm:text-left">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-navy-400 hover:text-teal-400 text-xs transition-colors">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-navy-400 hover:text-teal-400 text-xs transition-colors">
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}