import type { Product } from "@/content";

/**
 * Иллюстрации десертов, нарисованные кодом: без стоковых фото, весят ноль килобайт.
 * В рабочей версии здесь будут фото товаров заказчика.
 */
export default function ProductArt({ product, className = "" }: { product: Pick<Product, "art" | "colors" | "alt">; className?: string }) {
  const [a, b, c] = product.colors;
  return (
    <svg viewBox="0 0 200 160" role="img" aria-label={product.alt} className={className}>
      <ellipse cx="100" cy="136" rx="78" ry="12" fill="#2b1d16" opacity="0.08" />
      {art(product.art, a, b, c)}
    </svg>
  );
}

function art(kind: Product["art"], a: string, b: string, c: string) {
  switch (kind) {
    case "cake":
      return (
        <g>
          <ellipse cx="100" cy="128" rx="66" ry="12" fill="#fff" />
          <path d="M48 66v52a52 14 0 0 0 104 0V66Z" fill={a} />
          <path d="M48 88a52 14 0 0 0 104 0" stroke={b} strokeWidth="5" fill="none" />
          <path d="M48 104a52 14 0 0 0 104 0" stroke={b} strokeWidth="5" fill="none" opacity="0.8" />
          <ellipse cx="100" cy="66" rx="52" ry="14" fill={b} />
          <path d="M50 70c4 10 8 10 10 2 3 12 8 12 10 3 3 9 7 9 9 2" stroke={b} strokeWidth="6" strokeLinecap="round" fill="none" />
          {[70, 86, 100, 114, 130].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 60 : 64} r="5" fill={c} />
          ))}
        </g>
      );
    case "bento":
      return (
        <g>
          <rect x="44" y="104" width="112" height="26" rx="6" fill="#fff" />
          <path d="M60 78v34a40 11 0 0 0 80 0V78Z" fill={a} />
          <ellipse cx="100" cy="78" rx="40" ry="11" fill={b} />
          <path d="M80 78c6-6 10 4 16-2s10 4 16-2 8 2 8 2" stroke={c} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {[64, 76, 88, 100, 112, 124, 136].map((x) => (
            <circle key={x} cx={x} cy={x === 64 || x === 136 ? 82 : 87} r="3.5" fill={b} />
          ))}
        </g>
      );
    case "eclair":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${i * 12 - 12} ${i * 22 - 10}) rotate(-8 100 90)`}>
              <rect x="40" y="76" width="120" height="30" rx="15" fill={a} />
              <rect x="44" y="74" width="112" height="16" rx="8" fill={b} />
              <path d="M58 80h84" stroke={c} strokeWidth="2.5" strokeDasharray="8 6" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "macaron":
      return (
        <g>
          {[a, b, c].map((col, i) => (
            <g key={i} transform={`translate(0 ${i * -26})`}>
              <ellipse cx="100" cy="122" rx="40" ry="11" fill={col} />
              <rect x="62" y="108" width="76" height="8" rx="4" fill="#fff8f0" />
              <ellipse cx="100" cy="106" rx="40" ry="11" fill={col} />
              <ellipse cx="92" cy="103" rx="14" ry="3" fill="#fff" opacity="0.35" />
            </g>
          ))}
        </g>
      );
    case "cupcake":
      return (
        <g>
          <path d="M66 92h68l-9 40H75Z" fill={a} />
          {[78, 90, 100, 110, 122].map((x) => (
            <path key={x} d={`M${x} 94l${(x - 100) * 0.12} 36`} stroke="#fff" strokeWidth="2" opacity="0.5" />
          ))}
          <circle cx="80" cy="86" r="16" fill={b} />
          <circle cx="120" cy="86" r="16" fill={b} />
          <circle cx="100" cy="80" r="20" fill={b} />
          <circle cx="100" cy="60" r="14" fill={b} />
          <circle cx="100" cy="42" r="8" fill={c} />
          <path d="M100 34c2-8 8-10 12-10" stroke="#5c8a3a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case "zephyr":
      return (
        <g>
          {[
            [70, 104],
            [130, 104],
            [100, 74],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="27" fill={i === 2 ? c : a} />
              <path d={`M${x} ${y}m-16 0a16 16 0 1 1 16 16a10 10 0 1 1 10-10a5 5 0 1 1-5-5`} stroke={b} strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "box":
      return (
        <g>
          <rect x="46" y="70" width="108" height="62" rx="6" fill={a} />
          <rect x="40" y="56" width="120" height="20" rx="5" fill={a} />
          <rect x="40" y="56" width="120" height="20" rx="5" fill="#000" opacity="0.12" />
          <rect x="92" y="56" width="16" height="76" fill={c} />
          <path d="M100 56c-16-22-36-8-20 0Zm0 0c16-22 36-8 20 0Z" fill={c} />
          <rect x="54" y="88" width="30" height="5" rx="2.5" fill={b} opacity="0.6" />
        </g>
      );
    case "slice":
      return (
        <g>
          <ellipse cx="100" cy="128" rx="62" ry="11" fill="#fff" />
          <path d="M44 84l112-26v56l-112 12Z" fill={a} />
          <path d="M44 84l112-26 0 0" stroke="#fff" strokeWidth="2" />
          <path d="M44 114l112-12v12l-112 12Z" fill={b} />
          <path d="M44 84l112-26-30 6-82 20Z" fill="#fff" opacity="0.35" />
          <path d="M104 70c8-3 20-6 30-6 2 10-2 18-6 26-2-8-8-10-10-4-4-6-8-10-14-16Z" fill={c} />
        </g>
      );
    case "truffle":
      return (
        <g>
          {[
            [68, 108],
            [104, 112],
            [138, 104],
            [100, 78],
          ].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx="22" ry="18" fill={a} />
              <ellipse cx={x} cy={y} rx="22" ry="18" fill={b} opacity="0.35" />
              <circle cx={x - 4} cy={y - 10} r="4" fill={c} />
              <circle cx={x + 5} cy={y - 9} r="3" fill={c} />
            </g>
          ))}
        </g>
      );
  }
}
