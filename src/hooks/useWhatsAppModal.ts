import { useState, useCallback, useEffect } from 'react';

let isOpen = false;
const listeners = new Set<(open: boolean) => void>();

function notify() {
  listeners.forEach((cb) => cb(isOpen));
}

export function openWhatsAppModal() {
  isOpen = true;
  notify();
}

export function closeWhatsAppModal() {
  isOpen = false;
  notify();
}

export function useWhatsAppModal() {
  const [open, setOpen] = useState(isOpen);

  useEffect(() => {
    const cb = (o: boolean) => setOpen(o);
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  }, []);

  const openModal = useCallback(() => {
    openWhatsAppModal();
  }, []);

  const closeModal = useCallback(() => {
    closeWhatsAppModal();
  }, []);

  return { open, openModal, closeModal };
}