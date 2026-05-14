import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { openWhatsAppModal } from '../../../hooks/useWhatsAppModal';
import { services, homeData } from '../../../mocks/home';

export default function Booking() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get('name') as string) || '';
    const phone = (formData.get('phone') as string) || '';
    const treatment = (formData.get('treatment') as string) || '';
    const date = (formData.get('preferred_date') as string) || '';
    const time = (formData.get('preferred_time') as string) || '';
    const notes = (formData.get('notes') as string) || '';

    const selectedService = services.find((s) => s.id === treatment);
    const serviceName = selectedService
      ? isRTL
        ? selectedService.titleAr
        : selectedService.titleEn
      : '';

    const timeLabel =
      time === 'morning'
        ? isRTL
          ? '١٠ ص - ٢ م'
          : '10:00 AM - 2:00 PM'
        : time === 'afternoon'
          ? isRTL
            ? '٢ م - ٥ م'
            : '2:00 PM - 5:00 PM'
          : time === 'evening'
            ? isRTL
              ? '٥ م - ٩ م'
              : '5:00 PM - 9:00 PM'
            : '';

    setSubmitting(true);

    try {
      // --- 1. Submit to Readdy form (primary / reliable) ---
      // Send human-readable values for selects instead of raw IDs
      const data = new URLSearchParams();
      data.append('name', name);
      data.append('phone', phone);
      data.append('treatment', serviceName || treatment);
      data.append('preferred_date', date);
      data.append('preferred_time', timeLabel || time);
      data.append('notes', notes);
      data.append('language', i18n.language);
      await fetch('https://readdy.ai/api/form/d82pdhe790nif88f6seg', {
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
    } catch {
      // continue regardless — email is the real fallback
    }

    // --- 2. Send to Google Sheet via Apps Script (if configured) ---
    const hasGoogleScript = homeData.googleScriptUrl && homeData.googleScriptUrl.length > 10;
    if (hasGoogleScript) {
      try {
        fetch(homeData.googleScriptUrl, {
          method: 'POST',
          body: JSON.stringify({
            name,
            phone,
            service: serviceName,
            date,
            time: timeLabel,
            notes,
            language: i18n.language,
            source: 'Website Booking Form',
          }),
          headers: { 'Content-Type': 'application/json' },
          mode: 'no-cors',
        }).catch(() => {});
      } catch {
        // ignore
      }
    }

    // --- 3. Open email client (reliable: use window.location.href, NOT window.open) ---
    const subject = isRTL
      ? `طلب موعد جديد - ${name}`
      : `New Appointment Request - ${name}`;

    const bodyLines = isRTL
      ? [
          'مرحباً فريق Dental Touch،',
          '',
          'تم استلام طلب موعد جديد عبر الموقع:',
          '',
          `الاسم: ${name}`,
          `رقم الهاتف: ${phone}`,
          `العلاج المطلوب: ${serviceName}`,
          `التاريخ المفضل: ${date}`,
          `الوقت المفضل: ${timeLabel}`,
          notes ? `ملاحظات: ${notes}` : '',
          '',
          'يرجى التواصل مع المريض لتأكيد الموعد.',
          '',
          'مع التحية،',
          'نظام حجز Dental Touch',
        ]
      : [
          'Hello Dental Touch Team,',
          '',
          'A new appointment request has been submitted via the website:',
          '',
          `Patient Name: ${name}`,
          `Phone: ${phone}`,
          `Treatment: ${serviceName}`,
          `Preferred Date: ${date}`,
          `Preferred Time: ${timeLabel}`,
          notes ? `Notes: ${notes}` : '',
          '',
          'Please contact the patient to confirm the appointment.',
          '',
          'Best regards,',
          'Dental Touch Booking System',
        ];

    const body = bodyLines.filter(Boolean).join('%0D%0A');
    const mailtoLink = `mailto:${homeData.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

    // Use a hidden anchor click for mailto — more reliable than window.open and cleaner than window.location
    const a = document.createElement('a');
    a.href = mailtoLink;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      ref={ref}
      className="relative py-16 md:py-24 bg-white"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-12"
          >
            <span className="inline-block text-teal-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
              {t('booking.label')}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
              {t('booking.title')}
            </h2>
            <p className="mt-4 text-navy-700 text-base md:text-lg">
              {t('booking.subtitle')}
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-navy-50 rounded-2xl p-6 md:p-10"
          >
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-teal-500 text-2xl" />
                </div>
                <h3 className="text-navy-900 font-bold text-lg mb-2">
                  {isRTL ? 'تم إرسال طلبك!' : 'Request Submitted!'}
                </h3>
                <p className="text-navy-600 text-sm">
                  {isRTL
                    ? 'تم فتح تطبيق البريد الإلكتروني الخاص بك. أرسل البريد لتأكيد الحجز.'
                    : 'Your email app was opened. Send the email to confirm the booking.'}
                </p>
                <p className="text-navy-500 text-xs mt-2">
                  {isRTL
                    ? `إذا لم يفتح البريد، يمكنك مراسلتنا يدوياً على: ${homeData.email}`
                    : `If email didn't open, you can manually email us at: ${homeData.email}`}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-teal-500 text-sm font-medium hover:text-teal-600 transition-colors"
                >
                  {isRTL ? 'إرسال طلب آخر' : 'Submit another request'}
                </button>
              </div>
            ) : (
              <>
                {/* Google Sheet connection notice */}
                {homeData.googleSheetUrl && (
                  <div className="mb-5 p-3 bg-teal-50 border border-teal-100 rounded-xl flex items-start gap-2.5">
                    <i className="ri-database-2-line text-teal-500 text-base shrink-0 mt-0.5" />
                    <div>
                      <p className="text-teal-700 text-xs md:text-sm font-medium">
                        {isRTL
                          ? 'يتم حفظ الحجوزات تلقائياً في Google Sheet'
                          : 'Bookings are automatically saved to Google Sheet'}
                      </p>
                      <a
                        href={homeData.googleSheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-500 text-xs hover:underline"
                      >
                        {isRTL ? 'عرض الجدول' : 'View Sheet'} ↗
                      </a>
                    </div>
                  </div>
                )}

                <form
                  data-readdy-form
                  action="https://readdy.ai/api/form/d82pdhe790nif88f6seg"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4 md:space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                    <div>
                      <label className="block text-navy-700 text-sm font-medium mb-2">
                        {t('booking.namePlaceholder')}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder={t('booking.namePlaceholder')}
                        className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-navy-700 text-sm font-medium mb-2">
                        {t('booking.phonePlaceholder')}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder={t('booking.phonePlaceholder')}
                        className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                    <div>
                      <label className="block text-navy-700 text-sm font-medium mb-2">
                        {t('booking.treatmentLabel')}
                      </label>
                      <select
                        name="treatment"
                        required
                        className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                        style={{ backgroundImage: 'none' }}
                      >
                        <option value="">{t('booking.treatmentLabel')}</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {isRTL ? s.titleAr : s.titleEn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-navy-700 text-sm font-medium mb-2">
                        {isRTL ? 'التاريخ المفضل' : 'Preferred Date'}
                      </label>
                      <input
                        type="date"
                        name="preferred_date"
                        required
                        className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-2">
                      {t('booking.timeLabel')}
                    </label>
                    <select
                      name="preferred_time"
                      required
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                    >
                      <option value="">{t('booking.timeLabel')}</option>
                      <option value="morning">
                        {isRTL ? '١٠ ص - ٢ م' : '10:00 AM - 2:00 PM'}
                      </option>
                      <option value="afternoon">
                        {isRTL ? '٢ م - ٥ م' : '2:00 PM - 5:00 PM'}
                      </option>
                      <option value="evening">
                        {isRTL ? '٥ م - ٩ م' : '5:00 PM - 9:00 PM'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-2">
                      {isRTL ? 'ملاحظات (اختياري)' : 'Notes (Optional)'}
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      maxLength={500}
                      placeholder={
                        isRTL
                          ? 'أي تفاصيل إضافية عن حالتك...'
                          : 'Any details about your condition...'
                      }
                      className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-teal-500 hover:bg-teal-600 disabled:bg-navy-200 disabled:text-navy-400 text-white font-semibold text-base rounded-full transition-all whitespace-nowrap flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin" />
                        {isRTL ? 'جاري الإرسال...' : 'Sending...'}
                      </>
                    ) : (
                      <>
                        <i className="ri-mail-send-line" />
                        {isRTL ? 'إرسال الحجز' : 'Send Booking'}
                      </>
                    )}
                  </button>

                  {/* Clinic email + sheet display */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
                    <p className="text-navy-600 text-xs">
                      {isRTL
                        ? `سيتم إرسال الحجز إلى: ${homeData.email}`
                        : `Booking will be sent to: ${homeData.email}`}
                    </p>
                    {homeData.googleSheetUrl && (
                      <span className="hidden sm:inline text-navy-200">|</span>
                    )}
                    {homeData.googleSheetUrl && (
                      <a
                        href={homeData.googleSheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-500 text-xs hover:underline flex items-center gap-1"
                      >
                        <i className="ri-google-line" />
                        {isRTL ? 'حفظ في Sheet' : 'Saved to Sheet'}
                      </a>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-navy-200" />
                    <span className="text-navy-400 text-xs font-medium">
                      {isRTL ? 'أو' : 'OR'}
                    </span>
                    <div className="flex-1 h-px bg-navy-200" />
                  </div>

                  {/* WhatsApp booking button */}
                  <button
                    type="button"
                    onClick={openWhatsAppModal}
                    className="w-full py-3.5 bg-[#25D366] hover:bg-[#22c35e] text-white font-semibold text-base rounded-full transition-all whitespace-nowrap flex items-center justify-center gap-2"
                  >
                    <i className="ri-whatsapp-line text-lg" />
                    {isRTL ? 'احجز عبر واتساب' : 'Book via WhatsApp'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}