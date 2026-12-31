import React from 'react';

interface RoadSignSvgProps {
  signId: string;
  className?: string;
}

/**
 * Hand-crafted, MTO Ontario MUTCD-inspired vector road signs.
 * Crisp at any size (48px thumbnails up to 240px flashcard hero views).
 */
export const RoadSignSvg: React.FC<RoadSignSvgProps> = ({ signId, className = 'w-28 h-28' }) => {
  switch (signId) {
    case 'stop':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Stop sign">
          <polygon
            points="36,6 84,6 114,36 114,84 84,114 36,114 6,84 6,36"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
          />
          <polygon
            points="39,11 81,11 109,39 109,81 81,109 39,109 11,81 11,39"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, Arial, sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="1.2"
          >
            STOP
          </text>
        </svg>
      );

    case 'yield':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Yield sign">
          <polygon
            points="10,16 110,16 60,108"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="27,26 93,26 60,86"
            fill="#FFFFFF"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="47"
            textAnchor="middle"
            fill="#DC2626"
            fontFamily="Plus Jakarta Sans, Arial, sans-serif"
            fontWeight="800"
            fontSize="13.5"
            letterSpacing="0.5"
          >
            YIELD
          </text>
        </svg>
      );

    case 'speed-limit':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Maximum speed 50 km/h sign">
          <rect x="20" y="6" width="80" height="108" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="25" y="11" width="70" height="98" rx="4" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <text x="60" y="33" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="11.5" letterSpacing="0.6">
            MAXIMUM
          </text>
          <text x="60" y="79" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="42">
            50
          </text>
          <text x="60" y="99" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="12">
            km/h
          </text>
        </svg>
      );

    case 'do-not-enter':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Do Not Enter sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <circle cx="60" cy="60" r="39" fill="#DC2626" />
          <rect x="30" y="52" width="60" height="16" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'one-way':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="One Way sign">
          <rect x="6" y="32" width="108" height="56" rx="7" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="11" y="37" width="98" height="46" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M24,60 L78,60 L78,48 L98,60 L78,72 L78,60" fill="#FFFFFF" />
          <rect x="24" y="54" width="56" height="12" fill="#FFFFFF" />
          <text x="48" y="63.5" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="9.5" letterSpacing="0.4">
            ONE WAY
          </text>
        </svg>
      );

    case 'no-left-turn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Left Turn sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          {/* Left turn arrow */}
          <path d="M72,88 L72,56 C72,49 67,46 60,46 L44,46" fill="none" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="48,34 30,46 48,58" fill="#0F172A" />
          {/* Red prohibition ring & slash */}
          <circle cx="60" cy="60" r="38" fill="none" stroke="#DC2626" strokeWidth="9" />
          <line x1="34" y1="34" x2="86" y2="86" stroke="#DC2626" strokeWidth="9" />
        </svg>
      );

    case 'no-u-turn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No U-Turn sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <path d="M74,84 L74,52 C74,38 46,38 46,52 L46,72" fill="none" stroke="#0F172A" strokeWidth="8.5" strokeLinecap="round" />
          <polygon points="36,68 46,85 56,68" fill="#0F172A" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#DC2626" strokeWidth="9" />
          <line x1="34" y1="34" x2="86" y2="86" stroke="#DC2626" strokeWidth="9" />
        </svg>
      );

    case 'no-parking':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Parking sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <text x="60" y="77" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="52">
            P
          </text>
          <circle cx="60" cy="60" r="38" fill="none" stroke="#DC2626" strokeWidth="9" />
          <line x1="34" y1="34" x2="86" y2="86" stroke="#DC2626" strokeWidth="9" />
        </svg>
      );

    case 'no-stopping':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Stopping sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          {/* Black octagon inside red prohibition ring */}
          <polygon points="50,38 70,38 82,50 82,70 70,82 50,82 38,70 38,50" fill="#0F172A" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#DC2626" strokeWidth="9" />
          <line x1="34" y1="34" x2="86" y2="86" stroke="#DC2626" strokeWidth="9" />
        </svg>
      );

    case 'keep-right':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Keep Right of Traffic Island sign">
          <rect x="18" y="8" width="84" height="104" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          {/* Traffic island pill */}
          <path d="M40,96 L40,68 C40,61 48,61 48,68 L48,96 Z" fill="#0F172A" />
          {/* Keep right curved arrow */}
          <path d="M46,24 C66,24 76,38 76,56 L76,84" fill="none" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          <polygon points="64,76 76,96 88,76" fill="#0F172A" />
        </svg>
      );

    case 'mandatory-straight':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Straight Ahead Only sign">
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#15803D" strokeWidth="9.5" />
          <line x1="60" y1="84" x2="60" y2="44" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          <polygon points="46,50 60,30 74,50" fill="#0F172A" />
        </svg>
      );

    case 'school-zone':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="School Zone Ahead sign">
          <polygon
            points="60,8 108,42 98,110 22,110 12,42"
            fill="#BEF264"
            stroke="#0F172A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Larger child silhouette */}
          <circle cx="48" cy="48" r="7" fill="#0F172A" />
          <path d="M41,60 L54,60 L57,78 L52,78 L54,96 L48,96 L46,80 L43,96 L37,96 L40,76 Z" fill="#0F172A" />
          {/* Smaller child silhouette */}
          <circle cx="74" cy="56" r="6" fill="#0F172A" />
          <path d="M68,66 L80,66 L83,82 L78,82 L80,96 L74,96 L73,83 L70,96 L65,96 L67,79 Z" fill="#0F172A" />
        </svg>
      );

    case 'pedestrian-crossover':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Pedestrian Crossover sign">
          <rect x="20" y="6" width="80" height="108" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          {/* Big black X at top */}
          <line x1="36" y1="20" x2="84" y2="54" stroke="#0F172A" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="84" y1="20" x2="36" y2="54" stroke="#0F172A" strokeWidth="7.5" strokeLinecap="round" />
          {/* Walking pedestrian below */}
          <circle cx="60" cy="65" r="5.5" fill="#0F172A" />
          <path d="M56,74 L64,74 L68,88 L73,102 L67,103 L61,89 L55,103 L49,102 L54,85 Z" fill="#0F172A" />
          <line x1="48" y1="81" x2="72" y2="78" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'sharp-curve-right':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Sharp Curve Right Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M48,88 L48,60 C48,48 56,44 74,44" fill="none" stroke="#0F172A" strokeWidth="10" strokeLinecap="round" />
          <polygon points="68,32 88,44 68,56" fill="#0F172A" />
        </svg>
      );

    case 'winding-road':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Winding Road Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M56,92 C56,82 72,78 72,68 C72,58 48,56 48,46 C48,39 58,36 60,32" fill="none" stroke="#0F172A" strokeWidth="8.5" strokeLinecap="round" />
          <polygon points="50,36 62,21 71,38" fill="#0F172A" />
        </svg>
      );

    case 'slippery-when-wet':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Slippery When Wet sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Car silhouette */}
          <rect x="44" y="42" width="32" height="14" rx="3" fill="#0F172A" />
          <path d="M49,42 L53,33 L67,33 L71,42 Z" fill="#0F172A" />
          <rect x="47" y="55" width="7" height="6" rx="1.5" fill="#0F172A" />
          <rect x="66" y="55" width="7" height="6" rx="1.5" fill="#0F172A" />
          {/* Wavy skid marks */}
          <path d="M48,65 C42,72 56,77 47,87" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M72,65 C66,72 80,77 71,87" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'hidden-intersection':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Concealed Intersection Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <rect x="54" y="28" width="12" height="64" rx="1" fill="#0F172A" />
          <rect x="28" y="54" width="64" height="12" rx="1" fill="#0F172A" />
        </svg>
      );

    case 'merging-traffic':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Merging Traffic Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="54" y1="90" x2="54" y2="38" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          <polygon points="42,44 54,24 66,44" fill="#0F172A" />
          <path d="M78,84 L55,58" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'deer-crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Deer Crossing sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Stylized leaping deer */}
          <path
            d="M36,68 C45,62 58,56 70,53 L75,41 L82,38 L80,45 L75,55 L84,64 L80,68 L71,61 L65,64 L72,82 L66,83 L59,67 L46,72 L38,83 L33,80 L40,70 L32,69 Z"
            fill="#0F172A"
          />
          <path d="M74,42 L70,32 M74,38 L78,31" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'railway-crossing-ahead':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Railway Crossing Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Road & crossing track */}
          <rect x="54" y="28" width="12" height="64" fill="#0F172A" />
          <line x1="28" y1="54" x2="92" y2="54" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="28" y1="66" x2="92" y2="66" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="36" y1="50" x2="36" y2="70" stroke="#0F172A" strokeWidth="3" />
          <line x1="45" y1="50" x2="45" y2="70" stroke="#0F172A" strokeWidth="3" />
          <line x1="75" y1="50" x2="75" y2="70" stroke="#0F172A" strokeWidth="3" />
          <line x1="84" y1="50" x2="84" y2="70" stroke="#0F172A" strokeWidth="3" />
        </svg>
      );

    case 'construction-workers':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Road Work Construction Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Worker shoveling mound */}
          <circle cx="56" cy="40" r="6" fill="#0F172A" />
          <path d="M51,48 L63,50 L62,67 L70,84 L64,86 L57,72 L52,85 L46,84 L51,66 Z" fill="#0F172A" />
          <line x1="59" y1="55" x2="40" y2="76" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M32,86 C36,74 47,74 51,86 Z" fill="#0F172A" />
        </svg>
      );

    case 'flagperson-ahead':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Traffic Control Person Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Person holding paddle */}
          <circle cx="54" cy="39" r="6" fill="#0F172A" />
          <rect x="48" y="48" width="12" height="22" rx="3" fill="#0F172A" />
          <line x1="51" y1="69" x2="49" y2="88" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <line x1="57" y1="69" x2="60" y2="88" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <line x1="60" y1="54" x2="77" y2="54" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="77" y1="42" x2="77" y2="88" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="73,33 81,33 85,37 85,45 81,49 73,49 69,45 69,37" fill="#0F172A" />
        </svg>
      );

    case 'lane-closed':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Right Lane Closed Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Left solid line */}
          <line x1="46" y1="30" x2="46" y2="90" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          {/* Dashed center line */}
          <line x1="60" y1="56" x2="60" y2="88" stroke="#0F172A" strokeWidth="3.5" strokeDasharray="7 5" />
          {/* Right lane narrowing in */}
          <path d="M74,90 L74,64 L62,48 L62,30" fill="none" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'detour-ahead':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Detour Ahead sign">
          <polygon points="60,6 114,60 60,114 6,60" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,13 107,60 60,107 13,60" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <text x="60" y="55" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="14.5" letterSpacing="0.5">
            DETOUR
          </text>
          <path d="M36,70 L72,70" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
          <polygon points="68,61 86,70 68,79" fill="#0F172A" />
        </svg>
      );

    case 'hov-lane':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="High Occupancy Vehicle HOV Lane sign">
          <rect x="18" y="6" width="84" height="108" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          {/* Black top header with white diamond */}
          <rect x="22" y="10" width="76" height="44" rx="4" fill="#0F172A" />
          <polygon points="60,17 75,32 60,47 45,32" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <text x="60" y="75" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="22">
            2+
          </text>
          <text x="60" y="96" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="11" letterSpacing="0.6">
            HOV ONLY
          </text>
        </svg>
      );

    case 'community-safety-zone':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Community Safety Zone sign">
          <rect x="16" y="8" width="88" height="104" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="21" y="13" width="78" height="94" rx="4" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <text x="60" y="36" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="10.5">
            COMMUNITY
          </text>
          <text x="60" y="52" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="14.5">
            SAFETY
          </text>
          <text x="60" y="68" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="14.5">
            ZONE
          </text>
          <line x1="28" y1="77" x2="92" y2="77" stroke="#0F172A" strokeWidth="1.5" />
          <text x="60" y="92" textAnchor="middle" fill="#DC2626" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="9.2">
            FINES INCREASED
          </text>
        </svg>
      );

    case 'slow-moving-vehicle':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Slow Moving Vehicle sign">
          <polygon
            points="60,12 110,100 10,100"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="60,30 92,88 28,88"
            fill="#FB923C"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'railway-crossbuck':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Railway Crossing Crossbuck sign">
          <g transform="rotate(45 60 60)">
            <rect x="10" y="50" width="100" height="20" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4" />
          </g>
          <g transform="rotate(-45 60 60)">
            <rect x="10" y="50" width="100" height="20" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4" />
          </g>
          {/* Clean white centre blend */}
          <polygon points="52,60 60,52 68,60 60,68" fill="#FFFFFF" />
        </svg>
      );

    case 'hospital':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Hospital sign">
          <rect x="10" y="10" width="100" height="100" rx="10" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.5" />
          <rect x="16" y="16" width="88" height="88" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          <text x="60" y="81" textAnchor="middle" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="60">
            H
          </text>
        </svg>
      );

    case 'highway-401':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Ontario Highway 401 Shield">
          {/* Classic Ontario King's Highway crown shield */}
          <path
            d="M24,26 L36,34 L48,20 L60,32 L72,20 L84,34 L96,26 L98,42 L22,42 Z"
            fill="#0F172A"
          />
          <rect x="20" y="40" width="80" height="72" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <text x="60" y="58" textAnchor="middle" fill="#0F172A" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="10.5" letterSpacing="1">
            ONTARIO
          </text>
          <text x="60" y="96" textAnchor="middle" fill="#0F172A" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="34" letterSpacing="-1">
            401
          </text>
        </svg>
      );

    case 'flashing-green':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Flashing Green Traffic Light">
          <rect x="34" y="6" width="52" height="108" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          {/* Red dim */}
          <circle cx="60" cy="28" r="12" fill="#450A0A" />
          {/* Amber dim */}
          <circle cx="60" cy="60" r="12" fill="#451A03" />
          {/* Green glowing + flashing rays */}
          <circle cx="60" cy="92" r="14" fill="#22C55E" />
          <circle cx="60" cy="92" r="9" fill="#86EFAC" />
          <line x1="20" y1="92" x2="29" y2="92" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="91" y1="92" x2="100" y2="92" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="24" y1="77" x2="31" y2="81" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="89" y1="81" x2="96" y2="77" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="24" y1="107" x2="31" y2="103" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="89" y1="103" x2="96" y2="107" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'double-solid-yellow':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Double Solid Yellow Pavement Lines">
          <rect x="10" y="10" width="100" height="100" rx="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          {/* Left lane arrows (down) */}
          <line x1="32" y1="32" x2="32" y2="74" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <polygon points="24,69 32,85 40,69" fill="#CBD5E1" />
          {/* Double solid yellow centre lines */}
          <line x1="55" y1="14" x2="55" y2="106" stroke="#FACC15" strokeWidth="5.5" />
          <line x1="65" y1="14" x2="65" y2="106" stroke="#FACC15" strokeWidth="5.5" />
          {/* Right lane arrows (up) */}
          <line x1="88" y1="88" x2="88" y2="46" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <polygon points="80,51 88,35 96,51" fill="#CBD5E1" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Road sign">
          <rect x="12" y="12" width="96" height="96" rx="12" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
          <text x="60" y="66" textAnchor="middle" fill="#334155" fontWeight="700" fontSize="14">
            SIGN
          </text>
        </svg>
      );
  }
};
