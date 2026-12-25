import { Fragment } from 'react';
import { normalizePolish, stemPolish } from './search';

interface HighlightTextProps {
  text: string;
  terms: string[];
}

/**
 * Safely wraps matching Polish words (accent- and inflection-insensitive)
 * inside <mark className="search-highlight"> without dangerouslySetInnerHTML.
 */
export function HighlightText({ text, terms }: HighlightTextProps) {
  if (!text || !terms || terms.length === 0) {
    return <>{text}</>;
  }

  const validTerms = terms
    .map(normalizePolish)
    .filter((t) => t.length >= 2 || t === 'i');
  if (validTerms.length === 0) {
    return <>{text}</>;
  }
  const termStems = validTerms.map(stemPolish);

  const tokenRegex = /([A-Za-zÀ-ÖØ-öø-ÿĄąĆćĘęŁłŃńÓóŚśŹźŻż0-9]+)/g;
  const parts = text.split(tokenRegex);

  return (
    <>
      {parts.map((part, idx) => {
        if (idx % 2 === 0 || !part) {
          return <Fragment key={idx}>{part}</Fragment>;
        }
        const norm = normalizePolish(part);
        const stem = stemPolish(norm);
        const isMatch = validTerms.some((t, ti) => {
          if (t === 'i') return norm === 'i';
          if (norm === t) return true;
          if (t.length >= 4 && (stem === termStems[ti] || norm.startsWith(t))) {
            return true;
          }
          return false;
        });

        if (!isMatch) {
          return <Fragment key={idx}>{part}</Fragment>;
        }
        return (
          <mark key={idx} className="search-highlight">
            {part}
          </mark>
        );
      })}
    </>
  );
}
