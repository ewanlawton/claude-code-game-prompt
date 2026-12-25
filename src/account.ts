/** Accounts, for now kept on this phone only: there is no server yet, and the screens say so plainly.
 *  A password is never stored. What is stored is a scrambled fingerprint of it (PBKDF2, 210,000 rounds, its own salt).
 *  When there is a server, replace this file: `main.ts` only uses the functions below. */
import type {SaveStore} from './save';
interface Entry { salt: string; hash: string; rounds: number; made: number }
const BOOK = 'thornwake.accounts', LAST = 'thornwake.last', ROUNDS = 210000;
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as any)].map(q => q.toString(16).padStart(2, '0')).join(''), bytes = (h: string) => new Uint8Array(h.match(/../g)!.map(q => parseInt(q, 16)));
export const tidy = (email: string) => email.trim().toLowerCase();
export const looksLikeEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(tidy(e));
export class Accounts {
  /** the email of whoever is logged in, or '' for a guest */
  who = ''; /** where their save is kept, added to the usual name */ slot = '';
  constructor(private store: SaveStore) {}
  /** older or insecure pages cannot scramble a password safely, so accounts are switched off there */
  get able() { return !!globalThis.crypto?.subtle; }
  get last() { return this.store.get(LAST) || ''; }
  private book(): Record<string, Entry> { try { return JSON.parse(this.store.get(BOOK) || '{}'); } catch { return {}; } }
  private async scramble(password: string, salt: string, rounds: number) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations: rounds}, k, 256)); }
  private async enter(email: string) { this.who = email; this.slot = '.' + hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email))).slice(0, 16); this.store.set(LAST, email); }
  /** each of these gives back what went wrong, in words, or nothing at all when it worked */
  async create(raw: string, password: string, again: string): Promise<string> {
    const email = tidy(raw), b = this.book(); if (!looksLikeEmail(email)) return 'That does not look like an email address.'; if (Object.hasOwn(b, email)) return 'There is already an account with that email here. Try logging in.'; if (password.length < 8) return 'Pick a password with at least 8 characters.'; if (password !== again) return 'The two passwords are not the same.';
    const salt = hex(crypto.getRandomValues(new Uint8Array(16))); b[email] = {salt, hash: await this.scramble(password, salt, ROUNDS), rounds: ROUNDS, made: Date.now()}; if (!this.store.set(BOOK, JSON.stringify(b))) return 'This phone will not let me keep an account here. You can still play without one.'; await this.enter(email); return '';
  }
  async login(raw: string, password: string): Promise<string> {
    const email = tidy(raw), b = this.book(), e = Object.hasOwn(b, email) ? b[email] : null; if (!email || !password) return 'Fill in your email and your password.'; const h = await this.scramble(password, e?.salt || '00'.repeat(16), e?.rounds || ROUNDS); if (!e || h !== e.hash) return 'That email and password do not match an account on this phone.'; await this.enter(email); return '';
  }
  logout() { this.who = this.slot = ''; }
}
