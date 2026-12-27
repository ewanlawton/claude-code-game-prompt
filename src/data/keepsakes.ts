/** What stands in one house and no other. [thing, wall, tiles along that wall, tiles wide] or [thing, 'm', x, z, tiles wide, tiles deep, turn], counted from the corner of the house.
 *  Shapes are in view/keepsakes.ts, what you think of them in looks.ts. A thing with no width can be walked over. */
export type Keep = [string, 'n'|'w'|'e', number, number] | [string, 'm', number, number, number?, number?, number?];
export const HOMES: Record<string, Keep[]> = {
  bank_a: [['umbrellas', 'e', 2, 1], ['marbles', 'm', 2, 3]], bank_b: [['scarf', 'm', 2, 2, 1, 1]], bank_c: [['rainjars', 'n', 3, 2]], bank_d: [['birdcage', 'm', 3, 3, 1, 1]], bank_e: [['tinytown', 'm', 3, 2, 2, 1]], bank_f: [['cake', 'm', 3, 3, 1, 1]],
  gardener: [['seedtrays', 'n', 2, 2], ['potswan', 'm', 1, 3, 1, 1]], candle: [['dipping', 'n', 1, 2]], barracks: [['bunk', 'n', 1, 2], ['coatpegs', 'n', 4, 2]], weatherw: [['windsock', 'm', 5, 6, 1, 1]], weathere: [['raingauge', 'm', 5, 6, 1, 1]], towere: [['scope', 'n', 3, 1]],
  clock: [['clockwall', 'n', 3, 2], ['gears', 'm', 1, 4]], becalmed: [['shipwheel', 'n', 2, 1], ['figurehead', 'e', 4, 1], ['hammock', 'm', 4, 6, 2, 1]], armoury: [['dentrow', 'e', 2, 2]], bank2: [['scales', 'm', 5, 2, 1, 1]],
  drydock: [['kegs', 'n', 1, 2], ['bigfish', 'n', 3, 2]], foundry: [['ingots', 'm', 2, 5, 1, 1], ['ingots', 'm', 7, 1, 1, 1, .5]], dyer: [['dyelines', 'm', 1, 2, 1, 3, 1.5708]], cook2: [['bigfish', 'w', 2, 2]], 
  net_a: [['netloom', 'e', 2, 2]], net_b: [['boatbed', 'm', 1.6, 1.2, 2, 1]], net_c: [['shells', 'w', 2, 2], ['lobsterpot', 'm', 5, 4, 1, 1]], net_d: [['bunk', 'e', 3, 2], ['chalkline', 'm', 3, 2.6]], net_e: [['pigbasket', 'm', 5, 3, 1, 1]],
  west_a: [['hens', 'n', 4, 2]], west_b: [['pocketcoat', 'n', 4, 1]], west_c: [['kiterack', 'n', 2, 3], ['kiteframe', 'm', 4, 3, 1, 1]], west_d: [['steamers', 'e', 2, 1]], west_e: [['skittles', 'm', 4.4, 2]], stables: [['saddles', 'n', 2, 2]], tannery: [['hides', 'n', 2, 3]], bakery: [['breadrack', 'e', 2, 2]],
  cottage: [['breadrack', 'n', 1, 2]], cottage2: [['potswan', 'm', 1, 4, 1, 1]], rusk: [['bridgemodel', 'm', 2, 2, 1, 1]], verger: [['parcels', 'm', 3, 3, 1, 1]], moss: [['easel', 'm', 4, 2, 1, 1]], harrow: [['faces', 'e', 2, 2]], farmhouse: [['bootrow', 'n', 1, 2]]};
/** furniture these houses do without, because the thing above is where it would have been */
export const WITHOUT: Record<string, string[]> = {bank_b: ['table', 'stool'], bank_e: ['table', 'stool'], bank_f: ['table'], west_c: ['workbench'], west_e: ['table', 'stool', 'rug'], net_b: ['bed'], net_d: ['rug'], cook2: ['workbench'], dyer: ['workbench'], becalmed: []};
/** how many tiles each one covers, so that a tap on either end of it counts */
export const WIDE: Record<string, number> = {}; for (const l of Object.values(HOMES)) for (const h of l) WIDE[h[0]] = Math.max(WIDE[h[0]] || 1, h[1] === 'm' ? Math.max(h[4] || 1, h[5] || 1) : h[3]); WIDE.skittles = 3;
