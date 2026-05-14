import { useTranslation } from 'react-i18next';
import { openWhatsAppModal } from '../../hooks/useWhatsAppModal';

export default function WhatsAppFloat() {
  const { t } = useTranslation();

  return (
    <button
      onClick={openWhatsAppModal}
      className="fixed bottom-5 md:bottom-8 z-50 group"
      style={{ right: '20px' }}
      aria-label={t('whatsapp.tooltip')}
    >
      <div className="relative flex items-center gap-2">
        {/* Tooltip */}
        <div className="absolute right-full mr-3 px-3 py-2 bg-navy-900 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {t('whatsapp.tooltip')}
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-navy-900 rotate-45" />
        </div>

        {/* Button */}
        <div className="w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#22c35e] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer">
          <i className="ri-whatsapp-line text-white text-2xl md:text-3xl" />
        </div>
      </div>
    </button>
  );
}