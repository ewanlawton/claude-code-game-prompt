/** Where people go once it is dark: three places with a fire and a door. x, z, and the spot they turn to face. Everybody else keeps their own hours. */
export const EVENING: Record<string, [x: number, z: number, fx: number, fz: number]> = {
  // The Last Landing
  garrick: [87, 67, 87, 69], barnaby: [86, 67, 86, 69], grudge: [86, 69, 86, 67], lettie: [87, 69, 87, 67], aldo: [85, 69, 86, 69], isolde: [88, 67, 87, 67], nettie: [90, 66, 90, 68], hettie: [91, 66, 91, 68], morrow: [90, 68, 90, 66], osric: [91, 68, 91, 66], ferrow: [88, 69, 89, 67], kip: [91, 65, 92, 65], pell: [92, 65, 91, 65],
  // The Becalmed Ship
  magda: [146, 81, 147, 81], fenwick: [147, 81, 146, 81], perpetua: [151, 81, 151, 82], oswin: [151, 82, 151, 81], ambrose: [147, 84, 149, 83],
  // The Dry Dock
  dov: [150, 105, 151, 105], nan: [151, 105, 150, 105], twyla: [155, 105, 154, 105], ned: [156, 105, 155, 105], brannagh: [150, 107, 152, 106], minnow: [152, 108, 153, 107],
};
