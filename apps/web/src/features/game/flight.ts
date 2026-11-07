// Vol des cartes jusqu'au pli (technique FLIP) : on note d'où part la carte (ma main au
// moment où je joue, sinon la pastille du joueur), puis, une fois la carte posée dans le pli,
// une copie fixée à l'écran vole de ce point à sa place en décrivant un arc. La copie
// passe au-dessus de tout (le tapis rogne ce qui en dépasse) ; la vraie carte apparaît à
// l'arrivée.

const launches = new Map<string, DOMRect>();

/** Note la place, dans ma main, des cartes que je joue (avant qu'elles n'en sortent). */
export function rememberLaunch(cards: readonly string[]) {
  for (const c of cards) {
    const el = document.querySelector(`[data-hand] [data-card="${c}"]`);
    if (el) launches.set(c, el.getBoundingClientRect());
  }
}

function origin(card: string, seat: number): { rect: DOMRect; fromHand: boolean } | null {
  const launched = launches.get(card);
  launches.delete(card);
  if (launched) return { rect: launched, fromHand: true };
  const chip = document.querySelector(`[data-seat="${seat}"]`);
  return chip ? { rect: chip.getBoundingClientRect(), fromHand: false } : null;
}

/**
 * Fait voler jusqu'à leur place les cartes d'un coup tout juste posé. Renvoie faux si rien
 * n'a pu voler (l'appelant garde alors son animation CSS).
 */
export function flyIn(play: HTMLElement, seat: number, rotation: number): boolean {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const cards = [...play.querySelectorAll<HTMLElement>('[data-card]')];
  let flew = false;
  cards.forEach((el, i) => {
    const from = origin(el.dataset.card!, seat);
    if (!from) return;
    flew = true;
    const to = el.getBoundingClientRect();
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const ghost = el.cloneNode(true) as HTMLElement;
    Object.assign(ghost.style, {
      position: 'fixed',
      left: `${to.left + to.width / 2 - w / 2}px`,
      top: `${to.top + to.height / 2 - h / 2}px`,
      width: `${w}px`,
      height: `${h}px`,
      margin: '0',
      zIndex: '60',
      pointerEvents: 'none',
      animation: 'none',
      transition: 'none',
    });
    document.body.append(ghost);
    el.style.visibility = 'hidden';
    const dx = from.rect.left + from.rect.width / 2 - (to.left + to.width / 2);
    const dy = from.rect.top + from.rect.height / 2 - (to.top + to.height / 2);
    const s = from.fromHand ? from.rect.width / w : 0.35;
    const flight = ghost.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(0deg)`, opacity: from.fromHand ? 1 : 0 },
        {
          transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 48}px) scale(${Math.max(s, 1) * 1.1}) rotate(${rotation * 2 - 8}deg)`,
          opacity: 1,
          offset: 0.55,
        },
        { transform: `translate(0, 0) scale(1) rotate(${rotation}deg)`, opacity: 1 },
      ],
      { duration: 520, delay: i * 45, easing: 'cubic-bezier(0.3, 0.9, 0.35, 1)', fill: 'backwards' },
    );
    const land = () => {
      ghost.remove();
      el.style.visibility = '';
    };
    flight.finished.then(land, land);
  });
  return flew;
}
