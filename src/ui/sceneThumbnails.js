/**
 * Thumbnails — captura liviana del canvas visible para el historial.
 *
 * No conoce escenas ni historial: recibe/encuentra un canvas, lo reduce y
 * devuelve un data URL JPEG. Cualquier fallo devuelve null para no romper la
 * reproducción.
 */

export function fitThumbnailSize(width, height, maxWidth = 160, maxHeight = 100) {
  const w = Math.max(0, Number(width) || 0);
  const h = Math.max(0, Number(height) || 0);
  if (!w || !h) return { width: 0, height: 0 };
  const scale = Math.min(1, maxWidth / w, maxHeight / h);
  return {
    width: Math.max(1, Math.round(w * scale)),
    height: Math.max(1, Math.round(h * scale))
  };
}

/**
 * Encuentra el canvas de escena visible, ignorando thumbnails chicos.
 * @param {Document|HTMLElement} [root]
 */
export function findVisibleCanvas(root = document) {
  if (!root || typeof root.querySelectorAll !== 'function') return null;
  const nodes = root.querySelectorAll('#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas');
  const seen = new Set();
  const candidates = [];
  for (const node of nodes) {
    if (!node || seen.has(node)) continue;
    seen.add(node);
    if (node.hidden) continue;
    if (node.style && node.style.display === 'none') continue;
    if (!node.width || !node.height) continue;
    if (node.width < 200 || node.height < 120) continue;
    candidates.push(node);
  }
  if (candidates.length === 0) return null;
  return candidates.find((node) => node.classList?.contains('uv-engine-canvas'))
    || candidates.find((node) => node.classList?.contains('p5Canvas'))
    || candidates.sort((a, b) => b.width * b.height - a.width * a.height)[0];
}

/**
 * @param {{
 *   canvas: HTMLCanvasElement|null,
 *   maxWidth?:number,
 *   maxHeight?:number,
 *   quality?:number,
 *   type?:string,
 *   createCanvas?:()=>HTMLCanvasElement,
 *   contextFactory?:(canvas:HTMLCanvasElement)=>CanvasRenderingContext2D|null
 * }} options
 * @returns {string|null}
 */
export function captureThumbnail(options = {}) {
  const source = options.canvas;
  if (!source || !source.width || !source.height) return null;
  const { width, height } = fitThumbnailSize(
    source.width,
    source.height,
    options.maxWidth ?? 160,
    options.maxHeight ?? 100
  );
  if (!width || !height) return null;

  let target;
  try {
    target = options.createCanvas
      ? options.createCanvas()
      : document.createElement('canvas');
  } catch {
    return null;
  }
  target.width = width;
  target.height = height;

  let ctx;
  try {
    ctx = options.contextFactory
      ? options.contextFactory(target)
      : target.getContext('2d');
  } catch {
    ctx = null;
  }
  if (!ctx) return null;

  try {
    ctx.drawImage(source, 0, 0, width, height);
    const type = options.type || 'image/jpeg';
    const quality = Number.isFinite(options.quality) ? options.quality : 0.6;
    return target.toDataURL(type, quality);
  } catch {
    return null;
  }
}

/**
 * Atajo: busca el canvas visible y devuelve su thumbnail.
 * @param {object} [options]
 */
export function captureVisibleThumbnail(options = {}) {
  const canvas = options.canvas || findVisibleCanvas(options.root);
  return captureThumbnail({ ...options, canvas });
}
