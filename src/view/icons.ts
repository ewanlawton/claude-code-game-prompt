/** Every icon, drawn as small vector shapes. `a` and `b` are the item's own two colours. */
import {ITEMS} from '../data/items';
export const UI: Record<string, string> = {
bag:`<path d="M15 19c-5 6-7 11-6 17 1 5 4 6 15 6s14-1 15-6c1-6-1-11-6-17z"/><path d="M14 13c3 2 5 1 6-2 2 2 6 2 8 0 1 3 3 4 6 2l-3 5H17z"/><path d="M13 18.700h22" stroke="var(--cut)" stroke-width="2.500"/><path d="M24 25c-5 3-5 8 0 11 5-3 5-8 0-11z" fill="var(--cut)"/>`,
gear:`<path d="M17 8 7 14l3 10 5-2v19c6 2 12 2 18 0V22l5 2 3-10-10-6c-3 5-11 5-14 0z"/><path d="M24 16v23M19 22l5 3 5-3M19 29l5 3 5-3" stroke="var(--cut)" stroke-width="2.300" fill="none"/>`,
skills:`<path d="M22 42V26C11 27 7 21 7 12c10-1 15 3 16 9 1-9 7-15 18-15 0 12-5 18-15 18v18z"/><path d="M12 16c4 1 7 4 10 9M35 11c-5 3-8 7-10 12" stroke="var(--cut)" stroke-width="1.800" fill="none"/><path d="M14 41h20" stroke="currentColor" stroke-width="3.500"/>`,
style:`<path d="M8 6l5 1 18 20-4 4L9 12z"/><path d="M40 6l-5 1-8 9 4 4 8-8zM21 23l-6 6 4 4 5-6z"/><path d="M36 25l-10 10M12 25l10 10" stroke="currentColor" stroke-width="4"/><path d="M32 32l8 9M16 32l-8 9" stroke="currentColor" stroke-width="5"/>`,
spells:`<path d="M25 5c2 8 13 12 13 24 0 8-6 13-14 13S10 37 10 29c0-6 4-9 6-14 2 2 3 4 3 7 4-4 7-9 6-17z"/><path d="M24 37c-5 0-7-4-5-8 2 1 3 1 4-3 4 2 7 4 6 7-1 3-3 4-5 4z" fill="var(--cut)"/>`,
quests:`<path d="M12 7h22c4 0 6 3 6 7h-6v22c0 4-2 6-6 6H12c3-2 4-4 4-7V14c0-4-1-6-4-7z"/><path d="M8 42h16c-3-1-4-3-4-6H5c0 3 1 5 3 6z"/><path d="M21 15h8M21 21h8M21 27h5" stroke="var(--cut)" stroke-width="2.400"/>`,
cog:`<path d="M20 5h8l1 5 5 2 4-3 5 6-3 4 1 5 5 2-2 8-5 0-3 4 1 5-7 3-3-4h-6l-3 4-7-3 1-5-3-4-5 0-2-8 5-2 1-5-3-4 5-6 4 3 5-2z"/><circle cx="24" cy="24" r="7" fill="var(--cut)"/>`,
// skills
might:`<path d="M8 6l6 1 17 19-5 5L8 13z"/><path d="M20 34l14-14 4 4-14 14z"/><path d="M31 33l8 8" stroke="currentColor" stroke-width="6"/>`,
guard:`<path d="M24 5c5 4 10 5 16 5 0 17-3 26-16 33C11 36 8 27 8 10c6 0 11-1 16-5z"/><path d="M24 13v22M15 21h18" stroke="var(--cut)" stroke-width="3"/>`,
aim:`<path d="M12 6c22 4 28 16 30 30" fill="none" stroke="currentColor" stroke-width="5"/><path d="M12 6l30 30" stroke="currentColor" stroke-width="1.800"/><path d="M8 40 32 16" stroke="currentColor" stroke-width="3.500"/><path d="M36 12l-3 10-7-7zM8 40l1-9 8 8z"/>`,
spellcraft:`<path d="M24 4l4 13 13-3-9 10 9 10-13-3-4 13-4-13-13 3 9-10-9-10 13 3z"/><circle cx="24" cy="24" r="4.500" fill="var(--cut)"/>`,
vigour:`<path d="M24 42C8 31 5 23 7 15c2-7 12-9 17-1 5-8 15-6 17 1 2 8-1 16-17 27z"/><path d="M9 24h8l4-7 5 13 4-6h9" fill="none" stroke="var(--cut)" stroke-width="3"/>`,
woodcutting:`<path d="M13 43 27 15l5 3-14 27z"/><path d="M22 10c6-7 17-4 21 6-5 1-9 5-10 11L23 21c-3-2-3-7-1-11z"/>`,
mining:`<path d="M10 42 28 16l5 4L15 45z"/><path d="M13 7c14-3 26 7 28 25-7-10-14-16-23-17-4-1-6-4-5-8z"/>`,
fishing:`<path d="M5 25c9-14 22-13 29-2l9-8c-2 8-2 12 0 20l-9-8c-8 11-21 10-29-2z"/><circle cx="13" cy="22" r="2.500" fill="var(--cut)"/><path d="M20 17c2 5 2 11 0 16" fill="none" stroke="var(--cut)" stroke-width="2.300"/>`,
foraging:`<path d="M24 44V19" stroke="currentColor" stroke-width="4"/><path d="M24 34C11 35 7 28 7 21c10 0 16 4 17 13zM24 27c1-12 8-14 17-14 0 9-6 14-17 14zM24 18c-7-5-6-10 0-15 6 5 7 10 0 15z"/>`,
smithing:`<path d="M6 17h13v-4h22v5c-8 0-12 4-12 9 0 4 3 6 6 7v7H12v-7c4-1 6-3 6-6-7 0-12-4-12-11z"/>`,
cooking:`<path d="M9 21h30v11c0 7-5 10-15 10S9 39 9 32z"/><path d="M4 24h5M39 24h5" stroke="currentColor" stroke-width="4"/><path d="M17 15c-3-4 3-5 0-10M25 15c-3-4 3-5 0-10M33 15c-3-4 3-5 0-10" fill="none" stroke="currentColor" stroke-width="3"/>`,
binding:`<path d="M10 5c0 11 8 13 14 14 6-1 14-3 14-14" fill="none" stroke="currentColor" stroke-width="3.500"/><path d="M24 18l11 11-11 15-11-15z"/><path d="M24 22l4 7-4 9-4-9z" fill="var(--cut)"/>`,
// spells
gust:`<path d="M5 17h24c7 0 7-10 0-10-4 0-5 3-5 5M5 25h32c8 0 8 11 0 11-4 0-5-3-5-5M5 33h15c6 0 6 9 0 9" fill="none" stroke="currentColor" stroke-width="4"/>`,
needle:`<path d="M6 42 42 6 30 30zM8 26 26 8M20 42l20-20" stroke="currentColor" stroke-width="2.500"/>`,
hail:`<path d="M24 4v18M14 9l10 6 10-6M24 26v18M8 14l14 8M40 14l-14 8M8 34l14-8M40 34l-14-8" stroke="currentColor" stroke-width="4"/>`,
thunder:`<path d="M28 3 9 27h12l-4 18 22-26H27z"/>`,
home:`<path d="M24 4 6 20h5v22h26V20h5z"/><path d="M24 20c-6 5-5 13 0 15 5-2 6-10 0-15z" fill="var(--cut)"/>`,
mend:`<path d="M18 7h12v11h11v12H30v11H18V30H7V18h11z"/>`,
fleet:`<path d="M10 9h14l3 14c6 2 14 4 15 10v5H10z"/><path d="M4 16h8M2 24h8M4 32h6" stroke="currentColor" stroke-width="3"/>`,
};
export const icon = (k: string, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 48 48" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">${UI[k] || ''}</svg>`;
const hd = '#9a6a3e';
const ART: Record<string, (a: string, b: string) => string> = {
log:(a,b)=>`<path fill="${a}" d="M10 24 30 8c5-1 9 4 7 9L18 34z"/><path d="M15 23 31 11M21 27l12-10" opacity=".5"/><ellipse cx="14" cy="29" rx="6" ry="7" fill="${b}" transform="rotate(-35 14 29)"/><ellipse cx="14" cy="29" rx="2.800" ry="3.500" fill="none" transform="rotate(-35 14 29)"/>`,
ore:(a,b)=>`<path fill="#8f8a86" d="M6 28 11 14 22 8l12 7 3 13-9 8H13z"/><path fill="#b5b0a9" d="M11 14 22 8l4 9-10 5z"/><path fill="${a}" d="M20 25l6-4 5 4-3 6-6-1zM11 24l5-2 2 6-5 2zM26 13l5 1 0 4-4-1z"/><path fill="${b}" stroke="none" d="M23 25l3-2 2 2z"/>`,
bar:(a,b)=>`<path fill="${a}" d="M4 29 10 17h21l6 12-4 5H8z"/><path fill="${b}" d="M10 17h21l6 12H4z"/><path d="M14 21h14" stroke="#fff" opacity=".7"/>`,
sword:(a,b)=>`<path fill="${a}" d="M34 5l2 0 0 3-19 21-5-5z"/><path fill="${b}" stroke="none" d="M33 7 14 25l1.500 1.500z"/><path fill="#c99a45" d="M8 21l12 12-3 3L5 24z"/><path fill="#6d4426" d="M10 28l3 3-5 6-4-4z"/>`,
mace:(a,b)=>`<path fill="${hd}" d="M6 33 20 17l4 4L10 37z"/><path fill="${a}" d="M20 8l4-4 4 4 6-1 1 6 3 4-4 4-1 6-6-1-4 3-4-4-5-1 1-6-2-4 4-3z"/><circle cx="26" cy="15" r="4" fill="${b}"/>`,
bow:(a,b)=>`<path d="M9 6C30 8 35 20 35 34" fill="none" stroke-width="6"/><path d="M9 6C30 8 35 20 35 34" fill="none" stroke="${a}" stroke-width="3.500"/><path d="M9 6l26 28" stroke="${b}" stroke-width="1.500"/><path d="M6 35 25 16" stroke-width="2.500"/><path fill="#d8dde0" d="M29 12l-2 7-5-5z"/>`,
staff:(a,b)=>`<path d="M8 36 27 13" stroke-width="6"/><path d="M8 36 27 13" stroke="${a}" stroke-width="3.500"/><path fill="${a}" d="M23 14c-2-7 4-11 9-10 5 1 7 8 3 12-3 3-9 2-12-2z"/><circle cx="29.500" cy="10.500" r="4.200" fill="${b}"/>`,
shield:(a,b)=>`<path fill="${a}" d="M20 4c4 3 9 4 14 4 0 14-3 22-14 29C9 30 6 22 6 8c5 0 10-1 14-4z"/><path fill="${b}" d="M20 11c3 2 5 2 8 2 0 9-2 13-8 18-6-5-8-9-8-18 3 0 5 0 8-2z"/><circle cx="20" cy="19" r="3" fill="#c99a45"/>`,
helm:(a,b)=>`<path fill="${a}" d="M7 30V20C7 10 13 5 20 5s13 5 13 15v10l-8 4v-9h-3v-6h-4v6h-3v9z"/><path fill="${b}" d="M18 3h4v14h-4zM6 18h28v4H6z"/>`,
plate:(a,b)=>`<path fill="${a}" d="M12 6 4 11l3 9 4-1v15c5 3 13 3 18 0V19l4 1 3-9-8-5c-3 5-13 5-16 0z"/><path fill="${b}" d="M13 15c4 3 10 3 14 0v8c-4 3-10 3-14 0z"/><path d="M20 17v17"/>`,
jerkin:(a,b)=>`<path fill="${a}" d="M12 6 4 12l4 8 3-1v15h18V19l3 1 4-8-8-6-8 6z"/><path d="M20 12v22" /><path d="M17 17l6 3M17 22l6 3M17 27l6 3" stroke="${b}"/><path fill="${b}" d="M11 29h18v3H11z"/>`,
robe:(a,b)=>`<path fill="${a}" d="M14 5 5 15l4 5 4-3-5 19h24l-5-19 4 3 4-5-9-10-6 5z"/><path fill="${b}" d="M8 33h24l1 4H7zM18 10h4v26h-4z"/>`,
legs:(a,b)=>`<path fill="${a}" d="M10 5h20l3 31h-9l-4-19-4 19H7z"/><path fill="${b}" d="M10 5h20v5H10z"/>`,
boots:(a,b)=>`<path fill="${a}" d="M7 7h10v16l7 4c2 1 2 3 2 6H7z"/><path fill="${a}" d="M20 4h10v15l6 4c2 1 2 3 2 6H24" /><path fill="${b}" d="M6 7h12v4H6zM19 4h12v4H19zM6 31h20v4H6z"/>`,
cape:(a,b)=>`<path fill="${a}" d="M13 6h14l7 28c-3 3-5 0-7 1-3 2-5 1-7 0s-4 2-7 0c-2-1-4 2-7-1z"/><path fill="${b}" d="M12 4h16l1 5H11z"/><path d="M16 12l-2 20M24 12l2 20" opacity=".5"/>`,
cap:(a,b)=>`<path fill="${a}" d="M6 25C5 13 12 7 20 7s14 5 14 17z"/><path fill="${b}" d="M4 24c9-3 23-3 33 1l-2 5c-9-3-20-3-29 0z"/>`,
wizhat:(a,b)=>`<path fill="${a}" d="M9 29 18 11C20 6 27 3 33 7c-4 0-6 2-5 6l4 16z"/><ellipse cx="20" cy="30" rx="17" ry="5" fill="${a}"/><path fill="${b}" d="M11 24c6 2 13 2 20 0l1 5c-7 2-15 2-23 0z"/>`,
charm:(a,b)=>`<path d="M9 5c0 9 7 10 11 11 4-1 11-2 11-11" fill="none" stroke="#7a5233" stroke-width="2.500"/><path fill="${a}" d="M20 14l9 10-9 13-9-13z"/><path fill="${b}" d="M20 14l4 10-4 13-4-13z"/>`,
axe:(a,b)=>`<path fill="${hd}" d="M7 35 25 10l4 3L11 37z"/><path fill="${a}" d="M19 8c5-6 13-3 17 5-3 1-6 4-7 9l-8-6c-2-2-3-5-2-8z"/><path d="M35 13c-3 1-5 4-6 7" stroke="${b}" stroke-width="2.500"/>`,
pick:(a,b)=>`<path fill="${hd}" d="M8 34 24 12l4 3L12 37z"/><path fill="${a}" d="M10 8c10-3 22 4 26 19-6-7-13-12-19-13-3-1-6-3-7-6z"/><path d="M13 9c8-1 16 4 20 12" stroke="${b}" fill="none"/>`,
rod:(a,b)=>`<path fill="none" stroke-width="4.500" d="M6 36 28 6"/><path fill="none" stroke="${a}" stroke-width="2.200" d="M6 36 28 6"/><path fill="none" d="M28 6c4 8 6 12 6 18"/><path fill="${b}" d="M34 20l5 6-5 8-5-8z"/>`,
arrow:(a,b)=>`<path d="M7 34 30 11" stroke-width="4"/><path d="M7 34 30 11" stroke="#c89a5a" stroke-width="2"/><path fill="${a}" d="M36 5l-3 12-9-9z"/><path fill="${b}" d="M5 28l6-2 3 3-2 6-3 1-5-5z"/>`,
fish:(a,b)=>`<path fill="${a}" d="M5 21c8-12 19-11 25-2l7-6c-1 6-1 10 0 16l-7-6c-7 9-18 8-25-2z"/><path fill="${b}" d="M18 11c2-6 8-6 9-6 0 5-1 7-2 9z"/><path d="M15 15c2 4 2 8 0 12" fill="none"/><circle cx="11" cy="20" r="1.500" fill="#2a190e"/>`,
cooked:(a,b)=>`<ellipse cx="20" cy="27" rx="17" ry="8" fill="#efe6d2"/><path fill="${a}" d="M6 23c8-11 17-10 23-2l6-5v14l-6-5c-7 8-17 7-23-2z"/><path d="M14 17l3 10M20 16l3 11" stroke="${b}" stroke-width="2.500"/>`,
herb:(a,b)=>`<path fill="none" stroke="#3f6b2c" stroke-width="3" d="M20 37V14"/><path fill="${a}" d="M20 27C10 28 7 22 7 17c7 0 12 3 13 10zM20 22c1-9 7-11 13-11 0 7-5 11-13 11z"/><path fill="${b}" d="M20 15c-5-4-4-8 0-12 4 4 5 8 0 12z"/>`,
bulb:(a,b)=>`<path fill="${a}" d="M20 12c9 4 12 9 11 15-1 7-6 9-11 9S10 34 9 27c-1-6 2-11 11-15z"/><path d="M20 14c-4 6-5 14-2 21M20 14c4 6 5 14 2 21" fill="none" opacity=".5"/><path fill="#7fa63f" d="M20 13c-6-2-7-6-7-9 5 1 7 4 7 9zM20 13c5-2 7-6 6-10-4 2-6 5-6 10z"/><circle cx="14" cy="26" r="2" fill="${b}" stroke="none"/>`,
berry:(a,b)=>`<path fill="#5f9440" d="M20 14C15 6 9 7 6 9c2 6 8 8 14 5zM20 14c3-8 9-9 13-7-1 6-7 9-13 7z"/><circle cx="14" cy="23" r="7" fill="${a}"/><circle cx="26" cy="22" r="7" fill="${b}"/><circle cx="20" cy="31" r="7" fill="${a}"/>`,
grain:(a,b)=>`<path d="M20 37V9" stroke="${a}" stroke-width="3"/><path fill="${a}" d="M20 14c-6-1-7-5-7-9 5 1 7 4 7 9zM20 14c6-1 7-5 7-9-5 1-7 4-7 9zM20 22c-7-1-9-5-9-9 6 0 9 4 9 9zM20 22c7-1 9-5 9-9-6 0-9 4-9 9z"/><path fill="${b}" d="M20 30c-7-1-9-5-9-9 6 0 9 4 9 9zM20 30c7-1 9-5 9-9-6 0-9 4-9 9z"/>`,
sack:(a,b)=>`<path fill="${a}" d="M13 13C6 20 5 28 8 34c6 3 18 3 24 0 3-6 2-14-5-21z"/><path fill="${b}" d="M12 6c4 3 12 3 16 0l-2 7H14z"/><path d="M13 13h14" stroke="#8a5a32" stroke-width="2.500"/>`,
bread:(a,b)=>`<path fill="${a}" d="M5 24c0-9 7-13 15-13s15 4 15 13c0 6-3 8-15 8S5 30 5 24z"/><path d="M12 15l4 7M19 13l4 7M26 14l4 7" stroke="${b}" stroke-width="3"/>`,
pot:(a,b)=>`<path fill="${a}" d="M6 18h28v7c0 8-6 11-14 11S6 33 6 25z"/><ellipse cx="20" cy="18" rx="14" ry="5" fill="${b}"/><path d="M14 11c-2-3 2-4 0-7M21 11c-2-3 2-4 0-7M28 11c-2-3 2-4 0-7" fill="none" opacity=".5"/>`,
gem:(a,b)=>`<path fill="${a}" d="M20 4l10 9 3 12-13 12L7 25l3-12z"/><path fill="${b}" d="M20 4l4 11-4 22-4-22z"/><path d="M10 13h20" fill="none" opacity=".5"/>`,
mote:(a,b)=>`<circle cx="20" cy="20" r="11" fill="${a}"/><path d="M12 20c3-6 12-6 13 0 0 4-6 4-6 1" fill="none" stroke="${b}" stroke-width="2.500"/><circle cx="33" cy="9" r="3" fill="${a}"/><circle cx="8" cy="33" r="3.500" fill="${a}"/>`,
twine:(a,b)=>`<ellipse cx="20" cy="21" rx="14" ry="12" fill="${a}"/><path d="M8 16c8 2 16 8 20 16M6 22c7 1 13 5 17 11M13 10c8 2 15 9 19 17" fill="none" stroke="${b}" stroke-width="2.500"/><path d="M32 27c4 1 5 4 3 8" fill="none" stroke="${a}" stroke-width="3"/>`,
feather:(a,b)=>`<path fill="${a}" d="M8 33C8 17 18 6 34 5c0 16-9 25-22 25z"/><path d="M6 36 30 10" stroke="${b}" stroke-width="2"/><path d="M15 26l1-8M21 20l1-8M16 25l8 0M22 19l8-1" opacity=".5"/>`,
star:(a,b)=>`<path fill="${a}" d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/><path fill="${b}" stroke="none" d="M20 10l2 7 6 1-5 3 1 6-4-3-4 3 1-6-5-3 6-1z"/>`,
scroll:(a,b)=>`<path fill="${a}" d="M10 6h20c4 0 4 6 0 6v20c0 4-3 4-4 4H9c4-1 4-3 4-5V12c0-3-1-5-3-6z"/><path d="M17 15h9M17 20h9M17 25h6" stroke="${b}" stroke-width="2.200"/>`,
key:(a,b)=>`<circle cx="13" cy="13" r="8" fill="${a}"/><circle cx="13" cy="13" r="3.500" fill="${b}"/><path fill="${a}" d="M18 17l17 17-3 3-4-4-3 3-3-3 3-3-9-9z"/>`,
};
export function itemSvg(id: string) { const i = ITEMS[id]; return `<svg viewBox="0 0 42 42" class="it"><g stroke="#2a190e" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round" fill="none">${(ART[i.shape] || ART.ore)(i.c[0], i.c[1] || i.c[0])}</g></svg>`; }
export const hasArt = (shape: string) => shape in ART;
/** a small portrait for conversations */
export function face(l: {skin: string; hair: string; style: string; top: string; hat?: string; beard?: boolean}) {
  const O = 'stroke="#2a190e" stroke-width="2" stroke-linejoin="round"', h = l.hair; const hatc: any = {straw: '#dcb45c', helm: '#7f8b99', cap: '#6a4a8a', wiz: '#5a4a86'};
  return `<svg viewBox="0 0 80 80" class="face"><g ${O}><path fill="${l.top}" d="M10 82c0-18 14-24 30-24s30 6 30 24z"/><path fill="${l.skin}" d="M33 48h14v14c-4 4-10 4-14 0z"/>${l.style === 'long' ? `<path fill="${h}" d="M18 30c0-26 44-26 44 0v28H52V36H28v22H18z"/>` : ''}<ellipse cx="40" cy="36" rx="17" ry="19" fill="${l.skin}"/>${l.beard ? `<path fill="${h}" d="M23 38c2 6 8 6 17 5 9 1 15 1 17-5 1 14-6 24-17 24S22 52 23 38z"/>` : ''}<path d="M34 ${l.beard ? 49 : 47}c4 3 8 3 12 0" fill="none"/><circle cx="33" cy="37" r="1.800" fill="#2a190e"/><circle cx="47" cy="37" r="1.800" fill="#2a190e"/><path d="M29 31l7-1M44 30l7 1" stroke="${h}" stroke-width="2.500"/>${l.style === 'bald' ? '' : `<path fill="${h}" d="M22 34c-3-22 8-26 18-26s21 4 18 26c-2-8-6-11-9-13-7 3-15 3-20 1-4 3-6 6-7 12z"/>`}${l.style === 'bun' ? `<circle cx="40" cy="7" r="7" fill="${h}"/>` : ''}${l.style === 'wild' ? `<path fill="${h}" d="M20 26 12 20l10-3-5-9 11 4 2-9 9 7 8-8 3 9 11-3-4 9 9 4-9 5c-9-10-28-10-37 0z"/>` : ''}${l.hat === 'straw' ? `<path fill="${hatc.straw}" d="M8 24c10-6 54-6 64 0-10 6-54 6-64 0zM25 20C26 6 54 6 55 20z"/>` : l.hat === 'helm' ? `<path fill="${hatc.helm}" d="M20 34C16 8 30 4 40 4s24 4 20 30l-6-3V23H26v8z"/>` : l.hat === 'cap' ? `<path fill="${hatc.cap}" d="M21 24C20 8 32 5 40 5s20 3 19 19c-12-4-26-4-38 0z"/>` : l.hat === 'wiz' ? `<path fill="${hatc.wiz}" d="M10 24c12-5 48-5 60 0-12 5-48 5-60 0zM24 21 44-6l12 27z"/>` : ''}</g></svg>`;
}
