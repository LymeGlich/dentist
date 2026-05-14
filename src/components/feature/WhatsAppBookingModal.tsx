import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useWhatsAppModal } from '../../hooks/useWhatsAppModal';
import { services, homeData } from '../../mocks/home';

export default function WhatsAppBookingModal() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { open, closeModal } = useWhatsAppModal();

  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const timeSlots = [
    { value: 'morning', label: isRTL ? '١٠ ص - ٢ م' : '10 AM - 2 PM' },
    { value: 'afternoon', label: isRTL ? '٢ م - ٥ م' : '2 PM - 5 PM' },
    { value: 'evening', label: isRTL ? '٥ م - ٩ م' : '5 PM - 9 PM' },
  ];

  const handleSend = () => {
    const selectedService = services.find((s) => s.id === service);
    const serviceName = selectedService
      ? isRTL
        ? selectedService.titleAr
        : selectedService.titleEn
      : '';

    const greeting = isRTL ? 'مرحباً' : 'Hello';
    const intro = isRTL
      ? `أود حجز موعد في Dental Touch`
      : `I would like to book an appointment at Dental Touch`;
    const nameLine = name ? (isRTL ? `الاسم: ${name}` : `Name: ${name}`) : '';
    const serviceLine = serviceName
      ? isRTL
        ? `العلاج: ${serviceName}`
        : `Treatment: ${serviceName}`
      : '';
    const dateLine = date
      ? isRTL
        ? `التاريخ المفضل: ${date}`
        : `Preferred Date: ${date}`
      : '';
    const timeLine = time
      ? isRTL
        ? `الوقت المفضل: ${timeSlots.find((t) => t.value === time)?.label}`
        : `Preferred Time: ${timeSlots.find((t) => t.value === time)?.label}`
      : '';
    const msgLine = message
      ? isRTL
        ? `ملاحظات: ${message}`
        : `Notes: ${message}`
      : '';

    const lines = [greeting, intro, nameLine, serviceLine, dateLine, timeLine, msgLine].filter(
      Boolean
    );
    const fullMessage = lines.join('\n');
    const encoded = encodeURIComponent(fullMessage);
    window.open(`${homeData.whatsappLink}?text=${encoded}`, '_blank');
    closeModal();
  };

  const reset = () => {
    setService('');
    setDate('');
    setTime('');
    setName('');
    setMessage('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          dir={isRTL ? 'rtl' : 'ltr'}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              reset();
              closeModal();
            }
          }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-navy-900 to-navy-800 p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center shrink-0">
                    <i className="ri-whatsapp-line text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base md:text-lg">
                      {isRTL ? 'احجز عبر واتساب' : 'Book via WhatsApp'}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm">
                      {isRTL
                        ? 'أرسل تفاصيل موعدك مباشرة'
                        : 'Send your appointment details directly'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    reset();
                    closeModal();
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <i className="ri-close-line" />
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="p-5 md:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Name */}
              <div>
                <label className="block text-navy-700 text-sm font-medium mb-1.5">
                  {isRTL ? 'الاسم' : 'Your Name'}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isRTL ? 'اكتب اسمك' : 'Enter your name'}
                  className="w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-navy-700 text-sm font-medium mb-1.5">
                  {isRTL ? 'العلاج المطلوب' : 'Treatment Needed'}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                  style={{ backgroundImage: 'none' }}
                >
                  <option value="">
                    {isRTL ? 'اختر العلاج' : 'Select a treatment'}
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {isRTL ? s.titleAr : s.titleEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-1.5">
                    {isRTL ? 'التاريخ المفضل' : 'Preferred Date'}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-1.5">
                    {isRTL ? 'الوقت' : 'Time'}
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                    style={{ backgroundImage: 'none' }}
                  >
                    <option value="">{isRTL ? 'اختر الوقت' : 'Select time'}</option>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-navy-700 text-sm font-medium mb-1.5">
                  {isRTL ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isRTL
                      ? 'أي تفاصيل إضافية عن حالتك...'
                      : 'Any details about your condition...'
                  }
                  rows={3}
                  maxLength={500}
                  className="w-full px-4 py-2.5 bg-navy-50 border border-navy-200 rounded-xl text-navy-900 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                />
                <p className="text-navy-400 text-xs mt-1 text-right">{message.length}/500</p>
              </div>

              {/* Send Button */}
              <button
                onClick={handleSend}
                disabled={!name || !service}
                className="w-full py-3 bg-[#25D366] hover:bg-[#22c35e] disabled:bg-navy-200 disabled:text-navy-400 text-white font-semibold text-base rounded-full transition-all flex items-center justify-center gap-2"
              >
                <i className="ri-whatsapp-line text-lg" />
                {isRTL ? 'إرسال الحجز على واتساب' : 'Send Booking on WhatsApp'}
              </button>

              <p className="text-center text-navy-400 text-xs">
                {isRTL
                  ? 'سيتم فتح محادثة واتساب مباشرة مع العيادة'
                  : 'A WhatsApp chat with the clinic will open directly'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}