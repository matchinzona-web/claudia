import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export default function MediaDialog({ title, onClose, children }: {title: string; onClose: () => void; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, []);
  return <dialog ref={ref} className="media-dialog" aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <header className="dialog-header"><h3>{title}</h3><button type="button" className="icon-button" onClick={onClose} aria-label="Chiudi finestra" autoFocus><X size={24}/></button></header>
      {children}
    </div>
  </dialog>;
}
