/** Clothes, hats, armour and things you hold. The same shapes are worn, dropped on the ground and shown as icons. */
import {Geo, shade} from './geo';
export {cord, hatGeo, held} from './forge';
export const G = () => new Geo();
/** clothes and limbs: rounder and smoother than scenery */
const P = () => new Geo().soft(.2);
const BRASS = '#b98d3e';
/** shirts, armour and robes. The origin is the hip, the shoulders are at y .53 */
export function torso(kind: string, top: string, trim: string, skin = '#c98d62', leg = '#5b4a3c'): Geo {
  const g = P(), dark = shade(top, .72), N = 18;
  if (kind === 'plate') {
    g.as('cloth').loft([[-.1, .14, .1], [.04, .155, .11]], leg, N).as('metal').loft([[-.2, .205, .155], [-.12, .2, .15], [-.03, .175, .128]], [trim, top], N).loft([[-.03, .168, .124], [.08, .16, .12], [.13, .175, .128]], dark, N).loft([[.12, .182, .134], [.26, .208, .158, 0, .008], [.4, .222, .165, 0, .014], [.5, .19, .128], [.56, .1, .085], [.6, .088, .08]], top, N);
    g.box(.018, .3, .02, trim, 0, .33, .168, -.06).loft([[.37, .226, .168, 0, .012], [.405, .226, .168, 0, .012]], trim, N);
    for (const s of [-1, 1]) g.loft([[.38, .1, .1, s * .265], [.47, .112, .112, s * .262], [.555, .085, .09, s * .235], [.585, .03, .04, s * .21]], [trim, top, top], 12); return g.as('cloth').loft([[-.045, .18, .133], [.005, .178, .131]], '#4b301d', N);
  }
  const chest = kind === 'jerkin' ? 1.03 : 1; g.as('cloth');
  g.loft([[0, .158, .113], [.1, .153, .113], [.27, .187 * chest, .134 * chest, 0, .006], [.41, .2 * chest, .142 * chest, 0, .01], [.5, .178, .115], [.55, .1, .078], [.585, .07, .066]], [dark, top, top, top, top, trim], N).as('skin').loft([[.55, .062, .06], [.66, .058, .06]], skin, 8).as('cloth');
  for (const s of [-1, 1]) g.loft([[.36, .062, .07, s * .2], [.46, .082, .086, s * .212], [.53, .066, .072, s * .195], [.56, .02, .03, s * .165]], top, 12);
  if (kind === 'robe') { g.loft([[-.83, .27, .24], [-.78, .262, .232], [-.4, .222, .185], [-.1, .186, .142], [.03, .162, .117]], [trim, top, top, top], 14).box(.09, .72, .012, trim, 0, -.4, .2, -.105).box(.055, .44, .012, trim, 0, .26, .143, -.05).loft([[-.04, .176, .13], [.03, .17, .126]], trim, N).loft([[.44, .2, .146], [.52, .165, .115], [.57, .085, .08]], trim, N); return g; }
  g.loft([[-.24, .212, .168], [-.2, .208, .164], [-.03, .173, .126], [.03, .16, .115]], [trim, dark, top], N).loft([[-.045, .18, .133], [.012, .175, .129]], '#4b301d', N).as('metal').box(.05, .05, .016, BRASS, 0, -.016, .134);
  if (kind === 'jerkin') { g.as('cloth'); for (let i = 0; i < 4; i++) g.box(.085, .012, .012, trim, 0, .13 + i * .085, .134 + i * .006, 0, 0, i % 2 ? .35 : -.35); g.box(.014, .36, .01, dark, 0, .25, .14, -.05); } else { g.as('skin').tri([-.036, .552, .078], [0, .44, .1405], [.036, .552, .078], shade(skin, .92)).as('cloth'); for (const s of [-1, 1]) g.tube([[s * .04, .556, .077, .009], [s * .02, .5, .118, .009], [0, .435, .142, .008]], trim, 5); }
  return g;
}
export const sleeve = (kind: string, top: string, trim: string) => { const g = P(); return kind === 'plate' ? g.as('metal').loft([[-.31, .062, .064], [-.27, .058, .06], [-.12, .062, .066], [.04, .07, .074]], [trim, shade(top, .9), shade(top, .9)], 12) : g.as('cloth').loft([[-.31, kind === 'robe' ? .064 : .05, kind === 'robe' ? .07 : .052], [-.16, .056, .06], [.02, .07, .076], [.06, .058, .064], [.085, .02, .02]], top, 12); };
export const forearm = (kind: string, top: string, trim: string, skin: string, bare: boolean) => {
  const g = P(), hand = kind === 'plate' ? shade(top, .8) : skin; if (kind === 'plate') g.as('metal').loft([[-.25, .056, .058], [-.2, .046, .048], [0, .06, .062]], [trim, top], 12); else if (kind === 'robe') g.as('cloth').loft([[-.24, .092, .1, 0, -.01], [-.2, .086, .094], [.02, .062, .066]], [trim, top], 12); else if (bare) g.as('skin').loft([[-.27, .033, .036], [-.12, .044, .047], [.02, .047, .05]], skin, 8).as('cloth').loft([[-.02, .054, .057], [.03, .055, .058]], trim, 8); else g.as('cloth').loft([[-.24, .046, .048], [-.2, .044, .046], [.02, .05, .053]], [trim, top], 12);
  return g.as(kind === 'plate' ? 'metal' : 'skin').soft(.9).loft([[-.405, .02, .026, 0, .014], [-.385, .036, .043, 0, .012], [-.345, .045, .054, 0, .008], [-.29, .044, .052], [-.24, .034, .037]], hand, 10).loft([[-.352, .012, .013, 0, .062], [-.335, .018, .02, 0, .056], [-.28, .019, .021, 0, .036]], hand, 6);
};
export const thigh = (kind: string, c: string, trim: string) => kind === 'plate' ? P().as('metal').loft([[-.44, .072, .078], [-.36, .07, .078], [-.05, .094, .1], [.03, .09, .095]], [trim, c, c], 12) : P().as('cloth').loft([[-.45, .064, .07], [-.2, .08, .088], [.03, .092, .1]], c, 12);
export const shin = (kind: string, c: string, trim: string, boot: string, cuff: string, soles = true) => { const g = P(); if (kind === 'plate') g.as('metal').loft([[-.38, .056, .06], [-.15, .072, .08], [0, .066, .072]], c, 12).ico(.062, trim, 0, .005, .045, 1); else g.as('cloth').loft([[-.36, .054, .058], [-.14, .068, .074, 0, -.008], [.02, .065, .071]], c, 12); if (soles) g.add(bootGeo(boot, cuff)); return g; };
export function bootGeo(c: string, cuff: string) { const g = P().as('cloth').loft([[-.41, .06, .07], [-.3, .062, .068], [-.17, .076, .084]], c, 8).loft([[-.21, .08, .088], [-.15, .084, .092]], cuff, 8); const f = P().as('cloth').loft([[-.09, .05, .045, 0, .045], [0, .062, .06, 0, .035], [.1, .066, .05, 0, .045], [.19, .05, .034, 0, .06], [.215, .02, .015, 0, .07]], c, 8).turn(1.5708); g.add(f, 0, -.42, .02); return g.box(.118, .03, .27, shade(c, .5), 0, -.485, .055); }
export const capeGeo = (a: string, b: string) => G().as('cloth').loft([[-1.12, .25, .2, 0, -.05], [-1.06, .248, .198, 0, -.05], [-.5, .22, .165, 0, -.02], [-.08, .2, .13], [.02, .165, .1]], [b, a, a, a], 10, [.27, .73], true).loft([[-.05, .185, .15], [.02, .16, .125], [.045, .11, .1]], b, 12);
export const charmGeo = (a: string, b: string, cord = true) => { const g = G(); if (cord) g.as('cloth').tube([[-.075, .1, -.03, .006], [-.05, .02, .012, .006], [0, -.03, .022, .006], [.05, .02, .012, .006], [.075, .1, -.03, .006]], '#5b3d26', 5); g.as('metal').loft([[-.11, 0, 0, 0, .025], [-.07, .03, .014, 0, .025], [-.035, .012, .008, 0, .025]], a, 6); g.glow.ico(.014, b, 0, -.07, .041, 0); return g; };
