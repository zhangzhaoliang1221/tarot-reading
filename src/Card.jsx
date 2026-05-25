import { MAJOR_ICONS, SUIT_SYMBOLS, COURT_SILHOUETTES, SUIT_COLORS } from './data';

// Render a court card silhouette
function CourtFigure({ suit, rankType }) {
  const colors = SUIT_COLORS[suit];
  const silhouette = COURT_SILHOUETTES[rankType];
  const suitSym = SUIT_SYMBOLS[suit];

  return (
    <g>
      {/* Figure silhouette */}
      <path d={silhouette} fill={colors.accent} opacity="0.9" transform="translate(20, 15) scale(0.9)" />
      {/* Head/halo */}
      <circle cx="60" cy="35" r="8" fill="none" stroke={colors.gold} strokeWidth="0.8" opacity="0.6" />
      {/* Suit symbol in hand */}
      <path d={suitSym.path} fill={colors.light} transform="translate(48, 80) scale(0.5)" opacity="0.8" />
      {/* Ground line */}
      <line x1="30" y1="105" x2="90" y2="105" stroke={colors.accent} strokeWidth="0.7" opacity="0.5" />
      {rankType === 'king' && <circle cx="60" cy="25" r="4" fill={colors.gold} opacity="0.7" />}
      {rankType === 'queen' && <circle cx="60" cy="25" r="3" fill={colors.gold} opacity="0.6" />}
    </g>
  );
}

// Gothic decorative border
function GothicBorder({ color1, color2 }) {
  return (
    <g>
      {/* Outer border */}
      <rect x="2" y="2" width="116" height="156" rx="4" fill="none" stroke={color1 || '#4a1942'} strokeWidth="1.5" />
      {/* Inner border */}
      <rect x="6" y="6" width="108" height="148" rx="3" fill="none" stroke={color2 || '#8b0000'} strokeWidth="0.8" opacity="0.7" />
      {/* Corner ornaments */}
      {[[8, 8], [104, 8], [8, 144], [104, 144]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="0" r="6" fill="none" stroke={color2 || '#8b0000'} strokeWidth="0.7" opacity="0.8" />
          <circle cx="0" cy="0" r="2.5" fill={color2 || '#8b0000'} opacity="0.5" />
          {[0, 90, 180, 270].map((deg, j) => (
            <line key={j} x1="0" y1="-5" x2="0" y2="-9"
              stroke={color1 || '#4a1942'} strokeWidth="0.4"
              transform={`rotate(${deg + i * 90})`} opacity="0.5" />
          ))}
        </g>
      ))}
      {/* Decorative gothic arches */}
      {[[30, 4], [60, 4], [90, 4]].map(([x, y], i) => (
        <path key={i} d={`M${x - 8} ${y + 8} Q${x} ${y - 4} ${x + 8} ${y + 8}`}
          fill="none" stroke={color1 || '#4a1942'} strokeWidth="0.5" opacity="0.6" />
      ))}
      {[[30, 156], [60, 156], [90, 156]].map(([x, y], i) => (
        <path key={i + 3} d={`M${x - 8} ${y - 8} Q${x} ${y + 4} ${x + 8} ${y - 8}`}
          fill="none" stroke={color1 || '#4a1942'} strokeWidth="0.5" opacity="0.6" />
      ))}
    </g>
  );
}

// Major Arcana front face
function MajorCardFront({ card }) {
  const icon = MAJOR_ICONS[card.icon];
  if (!icon) return <text x="60" y="80" textAnchor="middle" fill="#9b8ec4" fontSize="11">{card.nameEn}</text>;

  return (
    <g>
      {/* Title banner */}
      <rect x="8" y="16" width="104" height="22" rx="3" fill={card.colors[0]} opacity="0.9" stroke={card.colors[1]} strokeWidth="0.8" />
      <text x="60" y="32" textAnchor="middle" fill="#e8d5f5" fontSize="8" fontFamily="Cinzel Decorative, serif" fontWeight="bold">
        {card.roman} · {card.nameZh}
      </text>

      {/* Central icon area */}
      <rect x="14" y="44" width="92" height="72" rx="2" fill={card.colors[0]} opacity="0.4" stroke={card.colors[1]} strokeWidth="0.5" />
      <g transform="translate(30, 50) scale(0.5)">
        {icon.paths.map((d, i) => (
          <path key={i} d={d} fill={card.colors[1]} opacity="0.9" />
        ))}
      </g>

      {/* Bottom name banner */}
      <rect x="8" y="122" width="104" height="18" rx="3" fill={card.colors[0]} opacity="0.9" stroke={card.colors[1]} strokeWidth="0.8" />
      <text x="60" y="135" textAnchor="middle" fill="#c9a0dc" fontSize="7" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
        {card.nameEn}
      </text>
    </g>
  );
}

// Minor Arcana pip card front (Ace-10)
function PipCardFront({ card }) {
  const colors = SUIT_COLORS[card.suit];
  const suitSym = SUIT_SYMBOLS[card.suit];
  const count = card.rank + 1;
  const isAce = card.rankType === 'ace';

  // Position layout for pips (traditional patterns, viewBox 0-120 x 0-160)
  const positions = {
    1: [[60, 80, 1.6]],
    2: [[60, 45, 1.0], [60, 115, 1.0]],
    3: [[60, 40, 0.9], [60, 80, 0.9], [60, 120, 0.9]],
    4: [[35, 42, 0.8], [85, 42, 0.8], [35, 118, 0.8], [85, 118, 0.8]],
    5: [[35, 42, 0.7], [85, 42, 0.7], [60, 80, 0.7], [35, 118, 0.7], [85, 118, 0.7]],
    6: [[35, 38, 0.65], [85, 38, 0.65], [35, 80, 0.65], [85, 80, 0.65], [35, 122, 0.65], [85, 122, 0.65]],
    7: [[35, 36, 0.6], [60, 52, 0.6], [85, 36, 0.6], [35, 80, 0.6], [85, 80, 0.6], [35, 124, 0.6], [85, 124, 0.6]],
    8: [[35, 36, 0.55], [60, 52, 0.55], [85, 36, 0.55], [35, 80, 0.55], [85, 80, 0.55], [35, 108, 0.55], [60, 124, 0.55], [85, 108, 0.55]],
    9: [[35, 36, 0.5], [60, 36, 0.5], [85, 36, 0.5], [35, 72, 0.5], [60, 72, 0.5], [85, 72, 0.5], [35, 108, 0.5], [60, 108, 0.5], [85, 108, 0.5]],
    10: [[35, 32, 0.45], [60, 32, 0.45], [85, 32, 0.45], [35, 62, 0.45], [85, 62, 0.45], [35, 92, 0.45], [85, 92, 0.45], [35, 122, 0.45], [60, 122, 0.45], [85, 122, 0.45]],
  };

  const pos = positions[count] || positions[1];

  return (
    <g>
      {/* Rank banner */}
      <rect x="8" y="14" width="104" height="20" rx="3" fill={colors.bg} opacity="0.9" stroke={colors.accent} strokeWidth="0.8" />
      <text x="60" y="28" textAnchor="middle" fill={colors.gold} fontSize="9" fontFamily="Cinzel Decorative, serif" fontWeight="bold">
        {card.roman}
      </text>

      {/* Central icon area */}
      <rect x="14" y="38" width="92" height="82" rx="2" fill={colors.bg} opacity="0.4" stroke={colors.accent} strokeWidth="0.5" />

      {/* Pip symbols */}
      {pos.map(([x, y, scale], i) => (
        <g key={i} transform={`translate(${x}, ${y}) scale(${isAce ? 2.0 : scale})`}>
          <path d={suitSym.path} fill={isAce ? colors.light : colors.accent} opacity="0.85" />
        </g>
      ))}

      {/* Bottom banner */}
      <rect x="8" y="126" width="104" height="16" rx="3" fill={colors.bg} opacity="0.9" stroke={colors.accent} strokeWidth="0.8" />
      <text x="60" y="138" textAnchor="middle" fill={colors.gold} fontSize="7" fontFamily="Cormorant Garamond, serif">
        {card.nameZh}
      </text>

      {/* Suit indicator */}
      <path d={suitSym.path} fill={colors.accent} transform="translate(52, 144) scale(0.35)" opacity="0.6" />
    </g>
  );
}

// Court card front (Page, Knight, Queen, King)
function CourtCardFront({ card }) {
  const colors = SUIT_COLORS[card.suit];
  const rankLabels = { page: '侍从', knight: '骑士', queen: '皇后', king: '国王' };

  return (
    <g>
      {/* Rank banner */}
      <rect x="8" y="14" width="104" height="20" rx="3" fill={colors.bg} opacity="0.9" stroke={colors.accent} strokeWidth="0.8" />
      <text x="60" y="28" textAnchor="middle" fill={colors.gold} fontSize="9" fontFamily="Cinzel Decorative, serif" fontWeight="bold">
        {rankLabels[card.rankType]}
      </text>

      {/* Central area with figure */}
      <rect x="14" y="38" width="92" height="82" rx="2" fill={colors.bg} opacity="0.4" stroke={colors.accent} strokeWidth="0.5" />
      <CourtFigure suit={card.suit} rankType={card.rankType} />

      {/* Bottom banner */}
      <rect x="8" y="126" width="104" height="16" rx="3" fill={colors.bg} opacity="0.9" stroke={colors.accent} strokeWidth="0.8" />
      <text x="60" y="138" textAnchor="middle" fill={colors.gold} fontSize="7" fontFamily="Cormorant Garamond, serif">
        {card.nameZh}
      </text>

      {/* Suit indicator */}
      <path d={SUIT_SYMBOLS[card.suit].path} fill={colors.accent} transform="translate(52, 144) scale(0.35)" opacity="0.6" />
    </g>
  );
}

// Card back design
function CardBack() {
  return (
    <g>
      {/* Background */}
      <rect x="2" y="2" width="116" height="156" rx="5" fill="#1a0a2e" stroke="#4a1942" strokeWidth="1.5" />
      <rect x="6" y="6" width="108" height="148" rx="4" fill="#0d0221" stroke="#2d1b69" strokeWidth="0.8" />

      {/* Central pentagram/star */}
      <g transform="translate(60, 80)">
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <line key={i} x1="0" y1="-30" x2="0" y2="-50"
            stroke="#4a1942" strokeWidth="1.2" opacity="0.6"
            transform={`rotate(${deg})`} />
        ))}
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <line key={i + 5} x1="0" y1="-30" x2="0" y2="-12"
            stroke="#8b0000" strokeWidth="0.8" opacity="0.5"
            transform={`rotate(${deg})`} />
        ))}
        {/* Inner pentagram */}
        <polygon points="0,-45 -14,-14 -47,-14 -21,8 -32,40 0,20 32,40 21,8 47,-14 14,-14"
          fill="#4a1942" opacity="0.3" stroke="#8b0000" strokeWidth="0.8" transform="scale(0.5)" />
        {/* Center eye */}
        <circle cx="0" cy="0" r="10" fill="none" stroke="#4a1942" strokeWidth="1.5" opacity="0.7" />
        <circle cx="0" cy="0" r="5" fill="none" stroke="#8b0000" strokeWidth="1" opacity="0.5" />
        <ellipse cx="0" cy="0" rx="3" ry="5" fill="#8b0000" opacity="0.4" />
      </g>

      {/* Corner moons */}
      {[[15, 15], [105, 15], [15, 145], [105, 145]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="0" r="8" fill="none" stroke="#4a1942" strokeWidth="0.8" opacity="0.7" />
          <circle cx="3" cy="-2" r="6" fill="#0d0221" stroke="none" />
          <path d="M0 -8 L0 8 Q6 0 0 -8Z" fill="#4a1942" opacity="0.3" />
        </g>
      ))}

      {/* Decorative text */}
      <text x="60" y="155" textAnchor="middle" fill="#4a1942" fontSize="6" fontFamily="Cinzel Decorative, serif" opacity="0.5">
        ✦ FATE ✦
      </text>
    </g>
  );
}

// Main card component
export default function Card({ card, flipped, reversed, onClick, style }) {
  if (!card) {
    return (
      <div className="card-container" style={style}>
        <div className="card-placeholder">
          <svg viewBox="0 0 120 160" className="card-svg">
            <rect x="2" y="2" width="116" height="156" rx="5" fill="none" stroke="#4a1942" strokeWidth="1" opacity="0.3" strokeDasharray="6,4" />
          </svg>
        </div>
      </div>
    );
  }

  const getSuitColors = () => {
    if (card.type === 'minor') return SUIT_COLORS[card.suit];
    return { bg: card.colors[0], accent: card.colors[1], light: card.colors[1], gold: '#c9a0dc' };
  };

  const suitColors = getSuitColors();

  const renderFront = () => {
    if (card.type === 'major') return <MajorCardFront card={card} />;
    if (['page', 'knight', 'queen', 'king'].includes(card.rankType)) return <CourtCardFront card={card} />;
    return <PipCardFront card={card} />;
  };

  return (
    <div className="card-container" style={style} onClick={onClick}>
      <div className={`card-inner ${flipped ? 'flipped' : ''} ${reversed ? 'reversed' : ''}`}>
        {/* Back face */}
        <div className="card-face card-back">
          <svg viewBox="0 0 120 160" className="card-svg">
            <CardBack />
          </svg>
        </div>

        {/* Front face */}
        <div className="card-face card-front">
          <svg viewBox="0 0 120 160" className="card-svg">
            {/* Card background */}
            <rect x="2" y="2" width="116" height="156" rx="5" fill={suitColors.bg || card.colors[0]} />
            <GothicBorder color1="#4a1942" color2={suitColors.accent || card.colors[1]} />
            {/* Radial glow */}
            <radialGradient id={`glow-${card.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={suitColors.accent || card.colors[1]} stopOpacity="0.3" />
              <stop offset="100%" stopColor={suitColors.bg || card.colors[0]} stopOpacity="0" />
            </radialGradient>
            <rect x="2" y="2" width="116" height="156" rx="5" fill={`url(#glow-${card.id})`} />
            {renderFront()}
          </svg>
        </div>
      </div>
    </div>
  );
}
