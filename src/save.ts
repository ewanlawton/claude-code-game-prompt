/** Where saves live. This version keeps them on the device. To move saves to a server later, write another `SaveStore`
 *  and hand it to `main.ts`: nothing else in the game knows how saving works. */
export interface SaveStore { get(key: string): string | null; /** false if there was no room, or saving is not allowed */ set(key: string, value: string): boolean }
export const onDevice: SaveStore = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
};
