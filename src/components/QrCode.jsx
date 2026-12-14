import qrcode from 'qrcode-generator';
import { normalizeUrl } from '../lib/links.js';

// QR sebagai SVG murni (tanpa gambar), tajam saat dicetak.
export default function QrCode({ value, size = 84 }) {
  if (!value) return null;
  const qr = qrcode(0, 'M');
  qr.addData(normalizeUrl(value));
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return (
    <svg className="qr" width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} role="img" aria-label="Kode QR portofolio" shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
      <path d={d} fill="#17130f" />
    </svg>
  );
}
