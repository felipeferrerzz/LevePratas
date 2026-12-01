import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';
import { type Product, formatPrice } from '../data/products';
import { store } from '../data/store';
import { formatPhoneDisplay, getContactMessage, getWhatsAppUrl } from '../lib/contact';

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>;
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.25L3.5 20.5l1.42-4.45A8.2 8.2 0 1 1 20.2 11.8Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
      <path d="M8.44 7.6c.22-.23.55-.23.72.11l.85 1.69c.12.24.08.47-.13.7l-.52.58c.53 1.12 1.45 2.04 2.61 2.57l.61-.64c.18-.2.42-.25.66-.13l1.68.81c.34.16.38.42.25.73-.27.69-.9 1.17-1.63 1.17-2.78-.01-6.74-3.68-6.7-6.16.01-.55.23-1.04.6-1.43Z" fill="currentColor" />
    </svg>
  );
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className="brand" href="#inicio" aria-label="Leve Pratas, pagina inicial">
      <img src={`images/logo-${light ? 'white' : 'teal'}.png`} alt="leve pratas" width="659" height="215" />
    </a>
  );
}

interface ContactActionProps {
  product?: Product;
  onUnavailable: (product?: Product) => void;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
}

export function ContactAction({ product, onUnavailable, className = '', children, ariaLabel }: ContactActionProps) {
  const url = getWhatsAppUrl(product);
  const content = <><WhatsAppIcon /><span>{children ?? 'Tenho interesse'}</span></>;
  return url ? (
    <a
      className={className}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={(event) => {
        // Em pre-visualizacoes dentro de iframe, api.whatsapp.com recusa conexao (ERR_BLOCKED_BY_RESPONSE).
        if (window.self !== window.top) {
          event.preventDefault();
          onUnavailable(product);
        }
      }}
    >
      {content}
    </a>
  ) : (
    <button type="button" className={className} onClick={() => onUnavailable(product)} aria-label={ariaLabel}>{content}</button>
  );
}

export function ProductCard({ product, onSelect, onContact }: {
  product: Product;
  onSelect: (product: Product) => void;
  onContact: (product?: Product) => void;
}) {
  return (
    <article className="product-card">
      <button className="product-image-button" type="button" onClick={() => onSelect(product)} aria-label={`Ver detalhes de ${product.name}`}>
        <img src={product.images[0].src} alt={product.images[0].alt} width="850" height="1050" loading="lazy" decoding="async" />
        <span className="product-image-cta">Conhecer a joia <ArrowRight size={16} /></span>
      </button>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <button className="product-name" type="button" onClick={() => onSelect(product)}><h3>{product.name}</h3></button>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
        <ContactAction className="product-contact" product={product} onUnavailable={onContact} ariaLabel={`Tenho interesse em ${product.name}`} />
      </div>
    </article>
  );
}

function Modal({ titleId, className = '', onClose, children, onArrow }: {
  titleId: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
  onArrow?: (direction: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`modal ${className}`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (onArrow && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          onArrow(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <motion.div className="modal-surface" initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}>
        <button className="modal-close icon-button" type="button" onClick={onClose} aria-label="Fechar janela"><X size={21} /></button>
        {children}
      </motion.div>
    </dialog>
  );
}

export function ProductDialog({ product, onClose, onContact }: {
  product: Product;
  onClose: () => void;
  onContact: (product?: Product) => void;
}) {
  const [photo, setPhoto] = useState(0);
  const nextPhoto = (direction: number) => setPhoto((current) => (current + direction + product.images.length) % product.images.length);
  const image = product.images[photo];

  return (
    <Modal titleId="product-title" className="product-modal" onClose={onClose} onArrow={nextPhoto}>
      <div className="product-dialog-layout">
        <div className="product-gallery">
          <div className="gallery-main">
            <motion.img key={image.src} src={image.src} alt={image.alt} initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} width="850" height="1050" />
            <button className="gallery-arrow gallery-prev" type="button" onClick={() => nextPhoto(-1)} aria-label="Foto anterior"><ArrowLeft size={19} /></button>
            <button className="gallery-arrow gallery-next" type="button" onClick={() => nextPhoto(1)} aria-label="Proxima foto"><ArrowRight size={19} /></button>
          </div>
          <div className="gallery-bottom">
            <div className="gallery-thumbnails" aria-label="Fotos do produto">
              {product.images.map((item, index) => (
                <button key={item.src} className={index === photo ? 'is-selected' : ''} type="button" onClick={() => setPhoto(index)} aria-label={item.label} aria-pressed={index === photo}>
                  <img src={item.src} alt="" width="56" height="66" />
                </button>
              ))}
            </div>
            <span className="gallery-caption" aria-live="polite">{image.label}<br />{photo + 1} / {product.images.length}</span>
          </div>
        </div>
        <div className="product-dialog-info">
          <span className="eyebrow">{product.category} &middot; Leve Pratas</span>
          <h2 id="product-title">{product.name}</h2>
          <p className="dialog-price">{formatPrice(product.price)}</p>
          <p className="dialog-description">{product.description}</p>
          <dl className="product-specifications">
            <div><dt>Material</dt><dd>Prata 925</dd></div>
            <div><dt>Categoria</dt><dd>{product.category}</dd></div>
          </dl>
          <p className="availability-note">Converse com a gente para consultar medidas, tamanhos e disponibilidade.</p>
          <ContactAction product={product} className="button button-primary dialog-contact" onUnavailable={onContact}>Tenho interesse</ContactAction>
          <p className="personal-service">Sua joia favorita come&ccedil;a com uma boa conversa.</p>
        </div>
      </div>
    </Modal>
  );
}

export function ContactDialog({ product, onClose }: { product?: Product; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const message = getContactMessage(product);
  const whatsappUrl = getWhatsAppUrl(product);
  const phoneDisplay = formatPhoneDisplay();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(false);
    } catch {
      messageRef.current?.focus();
      messageRef.current?.select();
      setCopyError(true);
    }
  }

  return (
    <Modal titleId="contact-dialog-title" className="contact-modal" onClose={onClose}>
      <div className="contact-dialog-content">
        <span className="eyebrow">{whatsappUrl ? 'Atendimento pelo WhatsApp' : 'Um atendimento de perto'}</span>
        <h2 id="contact-dialog-title">Vamos conversar?</h2>
        {whatsappUrl ? (
          <p>
            Nesta pr&eacute;-visualiza&ccedil;&atilde;o, o navegador pode bloquear a abertura do WhatsApp dentro da janela.
            No site publicado, o bot&atilde;o abre direto no n&uacute;mero <strong>{phoneDisplay}</strong>.
          </p>
        ) : (
          <p>Nosso n&uacute;mero de WhatsApp ainda n&atilde;o foi informado. Enquanto isso, fale diretamente com a Leve pelo Instagram.</p>
        )}
        <label className="message-label" htmlFor="contact-message">Sua mensagem j&aacute; est&aacute; pronta:</label>
        <textarea ref={messageRef} id="contact-message" value={message} readOnly rows={4} />
        <button className="copy-message" type="button" onClick={copyMessage} aria-live="polite">
          {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Mensagem copiada!' : 'Copiar mensagem'}
        </button>
        {copyError && <p className="copy-hint" role="status">Selecione e copie a mensagem acima para enviar.</p>}
        {whatsappUrl ? (
          <>
            <a className="button button-primary instagram-contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Abrir no WhatsApp<ArrowRight size={17} /></a>
            <a className="contact-handle contact-handle-link" href={store.instagramDirect} target="_blank" rel="noopener noreferrer">Ou converse pelo Instagram ({store.instagramHandle})</a>
          </>
        ) : (
          <>
            <a className="button button-primary instagram-contact" href={store.instagramDirect} target="_blank" rel="noopener noreferrer"><InstagramIcon size={19} />Conversar no Instagram<ArrowRight size={17} /></a>
            <span className="contact-handle">{store.instagramHandle}</span>
          </>
        )}
      </div>
    </Modal>
  );
}