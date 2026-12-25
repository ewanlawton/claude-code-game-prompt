/** Changes only what is different, so a list keeps its place under your finger, pictures never blink and a flick keeps rolling. */
export function morph(host: HTMLElement, html: string) { const t = document.createElement('template'); t.innerHTML = html; kids(host, t.content); }
function kids(a: Node, b: Node) {
  const A = [...a.childNodes], B = [...b.childNodes]; for (let i = 0; i < B.length; i++) { const x = A[i], y = B[i]; if (!x) { a.appendChild(y); continue; } if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); continue; }
    if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; } const p = x as HTMLElement, q = y as HTMLElement; if (p.isEqualNode(q)) continue;
    for (const {name, value} of [...q.attributes]) if (p.getAttribute(name) !== value) p.setAttribute(name, value); for (const {name} of [...p.attributes]) if (!q.hasAttribute(name)) p.removeAttribute(name); if (!/INPUT|TEXTAREA|CANVAS/.test(p.nodeName)) kids(p, q); }
  for (let i = B.length; i < A.length; i++) a.removeChild(A[i]);
}
