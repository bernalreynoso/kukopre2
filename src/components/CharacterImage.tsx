import { useState } from 'react';
import {
  ExpressionKey,
  getCharacterById,
  getCharacterExpressionSrc,
  getCharacterFrontSrc,
  getCharacterLineSrc,
  getCharacterSheetSrc,
} from '../characters/charactersData';

interface CharacterImageProps {
  characterId: string;
  variant?: 'front' | 'line' | 'sheet' | 'expression';
  expression?: ExpressionKey;
  className?: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
}

export function CharacterImage({
  characterId,
  variant = 'front',
  expression = 'alegria',
  className = 'w-28 h-28 object-contain',
  alt,
  loading = 'lazy',
}: CharacterImageProps) {
  const character = getCharacterById(characterId);
  const [fallbackToFront, setFallbackToFront] = useState(false);

  const src = (() => {
    if (fallbackToFront) return getCharacterFrontSrc(character.id);
    switch (variant) {
      case 'line':
        return character.hasLineArt
          ? getCharacterLineSrc(character.id)
          : getCharacterFrontSrc(character.id);
      case 'sheet':
        return getCharacterSheetSrc(character.id);
      case 'expression':
        return character.hasExpressions
          ? getCharacterExpressionSrc(character.id, expression)
          : getCharacterFrontSrc(character.id);
      default:
        return getCharacterFrontSrc(character.id);
    }
  })();

  const label =
    alt ??
    (variant === 'line'
      ? `Lámina para colorear de ${character.name}`
      : variant === 'sheet'
        ? `Hoja de referencia de ${character.name}`
        : variant === 'expression'
          ? `${character.name} con gesto de ${expression}`
          : `Ilustración original de ${character.name}`);

  return (
    <img
      src={src}
      alt={label}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!fallbackToFront && variant !== 'front') {
          setFallbackToFront(true);
        }
      }}
      className={className}
    />
  );
}
