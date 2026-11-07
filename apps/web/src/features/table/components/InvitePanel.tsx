'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Confetti } from '@/components/ui/Confetti/Confetti';
import { Button } from '@/components/ui/Button/Button';
import { Logo } from '@/components/ui/Decor/Decor';
import styles from './InvitePanel.module.css';

const noop = () => () => {};
const WIDE = '(width >= 760px)';
const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/**
 * Le « boleto » d'invitation : code en grandes cases (un appui le copie), lien, partage, et
 * QR code (visible d'emblée sur grand écran, où l'on scanne depuis son téléphone).
 */
export function InvitePanel({ code }: { code: string }) {
  const origin = useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => '',
  );
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const url = origin ? `${origin}/t/${code}` : '';
  const [qr, setQr] = useState('');
  const [qrToggle, setQrToggle] = useState<boolean | null>(null);
  const showQr = qrToggle ?? wide;
  const [copied, setCopied] = useState<'code' | 'link' | null>(null);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (!showQr || !url || qr) return;
    // Bibliothèque QR chargée seulement à la demande ; correction H : le logo au centre ne gêne pas la lecture.
    void import('qrcode').then((QRCode) =>
      QRCode.toString(url, {
        type: 'svg',
        margin: 1,
        errorCorrectionLevel: 'H',
        color: { dark: '#2b1a12', light: '#fff4dc' },
      }).then(setQr),
    );
  }, [showQr, url, qr]);

  const copy = async (what: 'code' | 'link') => {
    const text = what === 'code' ? code : url;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setBurst((b) => b + 1);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      window.prompt('Copiez :', text);
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'El Presidente', text: '¡Ven a jugar! Rejoins ma table de Président :', url });
        return;
      } catch {
        // partage annulé : on retombe sur la copie
      }
    }
    await copy('link');
  };

  return (
    <section className={styles.ticket} aria-labelledby="invite-title">
      <div className={styles.main}>
        <h2 id="invite-title" className={`${styles.kicker} title-rye`}>
          Invitación
        </h2>
        <button
          type="button"
          className={styles.code}
          onClick={() => void copy('code')}
          aria-label={`Code de la table : ${code.split('').join(' ')}. Copier le code`}
        >
          {code.split('').map((c, i) => (
            <span key={i} className={styles.tile} style={{ animationDelay: `${i * 60}ms` }}>
              {c}
            </span>
          ))}
        </button>
        <p className={styles.hint} aria-live="polite">
          {copied === 'code' ? 'Code copié ✓' : copied === 'link' ? 'Lien copié ✓' : 'Touchez le code pour le copier'}
        </p>
        <p className={styles.url}>{url}</p>
        <div className={styles.actions}>
          <Button size="small" onClick={share}>
            📨 Inviter
          </Button>
          <Button size="small" variant="gold" onClick={() => void copy('link')}>
            {copied === 'link' ? 'Copié ✓' : '🔗 Copier le lien'}
          </Button>
          <Button size="small" variant="green" onClick={() => setQrToggle(!showQr)} aria-expanded={showQr}>
            {showQr ? 'Masquer le QR' : '▦ QR code'}
          </Button>
        </div>
      </div>
      {showQr && (
        <div className={styles.stub}>
          <div className={styles.qr}>
            {qr ? (
              <>
                <div
                  className={styles.qrCode}
                  role="img"
                  aria-label="QR code du lien de la table"
                  dangerouslySetInnerHTML={{ __html: qr }}
                />
                <span className={styles.qrLogo} aria-hidden="true">
                  <Logo size={44} />
                </span>
              </>
            ) : (
              <span className={styles.qrWait} aria-hidden="true" />
            )}
          </div>
          <p className={styles.scan}>Scannez pour rejoindre</p>
        </div>
      )}
      <Confetti burst={burst} />
    </section>
  );
}
