import { MaterialIconId } from '../types/kuko';

interface MaterialIconProps {
  id: MaterialIconId;
  className?: string;
}

export function MaterialIcon({ id, className = 'w-12 h-12' }: MaterialIconProps) {
  switch (id) {
    case 'cuaderno':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="8" width="40" height="48" rx="6" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
          <rect x="18" y="14" width="28" height="36" rx="3" fill="#FFF9EF" />
          <line x1="23" y1="24" x2="41" y2="24" stroke="#68B9E8" strokeWidth="3" strokeLinecap="round" />
          <line x1="23" y1="32" x2="38" y2="32" stroke="#FFD166" strokeWidth="3" strokeLinecap="round" />
          <line x1="23" y1="40" x2="35" y2="40" stroke="#F58B78" strokeWidth="3" strokeLinecap="round" />
          <circle cx="12" cy="18" r="3" fill="#563826" />
          <circle cx="12" cy="32" r="3" fill="#563826" />
          <circle cx="12" cy="46" r="3" fill="#563826" />
        </svg>
      );
    case 'crayones':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-18 22 36)">
            <rect x="14" y="18" width="12" height="34" rx="2" fill="#F58B78" stroke="#563826" strokeWidth="2.5" />
            <polygon points="14,18 20,7 26,18" fill="#F58B78" stroke="#563826" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="14" y="25" width="12" height="6" fill="#FFF9EF" stroke="#563826" strokeWidth="2" />
          </g>
          <g transform="rotate(6 38 36)">
            <rect x="30" y="18" width="12" height="34" rx="2" fill="#68B9E8" stroke="#563826" strokeWidth="2.5" />
            <polygon points="30,18 36,7 42,18" fill="#68B9E8" stroke="#563826" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="30" y="25" width="12" height="6" fill="#FFF9EF" stroke="#563826" strokeWidth="2" />
          </g>
          <g transform="rotate(24 48 38)">
            <rect x="42" y="22" width="10" height="30" rx="2" fill="#FFD166" stroke="#563826" strokeWidth="2.5" />
            <polygon points="42,22 47,12 52,22" fill="#FFD166" stroke="#563826" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </svg>
      );
    case 'lapiz':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-38 32 32)">
            <rect x="25" y="12" width="14" height="36" rx="2" fill="#FFD166" stroke="#563826" strokeWidth="2.8" />
            <rect x="25" y="8" width="14" height="7" rx="2" fill="#F58B78" stroke="#563826" strokeWidth="2.5" />
            <polygon points="25,48 32,60 39,48" fill="#F7E5C8" stroke="#563826" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="29.5,55 32,60 34.5,55" fill="#563826" />
          </g>
        </svg>
      );
    case 'cojin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 20 Q32 14 52 20 Q56 34 52 48 Q32 54 12 48 Q8 34 12 20 Z" fill="#B8A1E3" stroke="#563826" strokeWidth="3" />
          <circle cx="32" cy="34" r="5" fill="#FFD166" stroke="#563826" strokeWidth="2.2" />
          <path d="M16 24 L26 30 M48 24 L38 30 M16 44 L26 38 M48 44 L38 38" stroke="#563826" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        </svg>
      );
    case 'toalla':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="18" width="40" height="30" rx="6" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
          <line x1="14" y1="28" x2="50" y2="28" stroke="#FFF9EF" strokeWidth="3" />
          <line x1="14" y1="38" x2="50" y2="38" stroke="#FFF9EF" strokeWidth="3" />
          <line x1="16" y1="50" x2="16" y2="54" stroke="#563826" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="24" y1="50" x2="24" y2="54" stroke="#563826" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="32" y1="50" x2="32" y2="54" stroke="#563826" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="50" x2="40" y2="54" stroke="#563826" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1="50" x2="48" y2="54" stroke="#563826" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'hoja':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 48 C14 22 32 10 52 12 C52 34 38 50 14 48 Z" fill="#79C9A4" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
          <path d="M12 52 Q30 34 46 18" fill="none" stroke="#563826" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M26 38 L24 28 M34 30 L42 32" stroke="#563826" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'cuchara':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="22" cy="24" rx="11" ry="14" transform="rotate(-35 22 24)" fill="#E2E8F0" stroke="#563826" strokeWidth="3" />
          <path d="M30 32 L52 54" stroke="#563826" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 32 L52 54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="22" r="3.5" fill="#68B9E8" />
        </svg>
      );
    case 'agua':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 10 C32 10 14 30 14 42 C14 52 22 57 32 57 C42 57 50 52 50 42 C50 30 32 10 32 10 Z" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
          <path d="M24 41 C24 46 27 49 31 50" fill="none" stroke="#FFF9EF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'servilleta':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="10,46 32,14 54,46" fill="#FFF9EF" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="18,46 32,26 46,46" fill="#FFD166" opacity="0.55" />
        </svg>
      );
    case 'fruta':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="37" r="18" fill="#F58B78" stroke="#563826" strokeWidth="3" />
          <path d="M32 19 C32 13 35 10 39 10" fill="none" stroke="#563826" strokeWidth="3" strokeLinecap="round" />
          <path d="M33 17 C41 11 48 14 45 21 C40 22 36 20 33 17 Z" fill="#79C9A4" stroke="#563826" strokeWidth="2.4" />
          <circle cx="25" cy="31" r="3" fill="#FFF9EF" opacity="0.6" />
        </svg>
      );
    case 'pelota':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <path d="M16 19 Q32 32 16 45" fill="none" stroke="#F58B78" strokeWidth="4" />
          <path d="M48 19 Q32 32 48 45" fill="none" stroke="#68B9E8" strokeWidth="4" />
          <circle cx="32" cy="32" r="21" fill="none" stroke="#563826" strokeWidth="3" />
        </svg>
      );
    case 'caja':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="20" width="40" height="32" rx="4" fill="#D9A875" stroke="#563826" strokeWidth="3" />
          <path d="M12 22 L20 12 L44 12 L52 22" fill="#E8C297" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
          <rect x="27" y="20" width="10" height="10" fill="#FFF9EF" stroke="#563826" strokeWidth="2" />
        </svg>
      );
    case 'mesa-luz':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="22" r="10" fill="#FFD166" stroke="#563826" strokeWidth="2.8" />
          <line x1="32" y1="6" x2="32" y2="9" stroke="#563826" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="16" y1="22" x2="19" y2="22" stroke="#563826" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="45" y1="22" x2="48" y2="22" stroke="#563826" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M22 34 L12 52 L52 52 L42 34 Z" fill="#FFD166" opacity="0.35" />
          <line x1="10" y1="52" x2="54" y2="52" stroke="#563826" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'calcetines':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 12 H28 V34 L36 42 C39 45 37 51 32 51 C28 51 22 47 16 40 Z" fill="#68B9E8" stroke="#563826" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M36 14 H48 V36 L55 44 C58 47 56 53 51 53 C47 53 41 49 36 42 Z" fill="#68B9E8" stroke="#563826" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="16" y1="20" x2="28" y2="20" stroke="#FFD166" strokeWidth="3" />
          <line x1="36" y1="22" x2="48" y2="22" stroke="#FFD166" strokeWidth="3" />
        </svg>
      );
    case 'trabajos':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="14" width="28" height="36" rx="4" fill="#FFF9EF" stroke="#563826" strokeWidth="2.6" />
          <rect x="24" y="18" width="28" height="36" rx="4" fill="#FFF9EF" stroke="#563826" strokeWidth="2.6" />
          <polygon points="38,26 40.5,31.5 46.5,32 42,36 43.5,42 38,39 32.5,42 34,36 29.5,32 35.5,31.5" fill="#FFD166" stroke="#563826" strokeWidth="1.8" />
        </svg>
      );
    case 'manos':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M22 34 V18 C22 15 26 15 26 18 V29 V14 C26 11 31 11 31 14 V28 V14 C31 11 36 11 36 14 V28 V18 C36 15 41 15 41 18 V34 L46 29 C48 27 52 30 50 33 L42 46 C39 51 34 54 28 54 C20 54 16 48 16 40 V31 C16 28 21 28 22 34 Z" fill="#F8D2B4" stroke="#563826" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'espacio':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#79C9A4" opacity="0.28" stroke="#563826" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="32" cy="22" r="5" fill="#FFD166" stroke="#563826" strokeWidth="2.5" />
          <path d="M20 34 L32 30 L44 34 M32 30 V44 M32 44 L26 52 M32 44 L38 52" stroke="#563826" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'imaginacion':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M18 40 C11 40 9 32 14 28 C14 20 23 16 30 19 C35 13 46 15 48 23 C55 24 56 35 48 39 Z" fill="#B8A1E3" opacity="0.45" stroke="#563826" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,20 34.5,26 41,26.5 36,30.5 37.5,37 32,33.5 26.5,37 28,30.5 23,26.5 29.5,26" fill="#FFD166" stroke="#563826" strokeWidth="2" />
          <circle cx="20" cy="49" r="3" fill="#B8A1E3" stroke="#563826" strokeWidth="2" />
          <circle cx="14" cy="54" r="2" fill="#B8A1E3" stroke="#563826" strokeWidth="1.8" />
        </svg>
      );
    case 'gestos':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <circle cx="24" cy="27" r="3" fill="#563826" />
          <circle cx="40" cy="27" r="3" fill="#563826" />
          <path d="M21 37 Q32 47 43 37" fill="none" stroke="#563826" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="18" cy="34" r="3" fill="#F58B78" opacity="0.65" />
          <circle cx="46" cy="34" r="3" fill="#F58B78" opacity="0.65" />
        </svg>
      );
  }
}
