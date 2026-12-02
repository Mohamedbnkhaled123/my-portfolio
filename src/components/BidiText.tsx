import React from 'react';

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;
const MIXED_TOKEN_RE =
  /(?:[#+-]?[A-Za-z0-9]+(?:[.+/#&_-][A-Za-z0-9]+)*[+%]?(?:(?:\s+(?:[/&]\s+)?|,\s*)[#+-]?[A-Za-z0-9]+(?:[.+/#&_-][A-Za-z0-9]+)*[+%]?)*)/g;

/**
 * Isolates embedded Latin terms, product names, and numbers inside Arabic copy
 * with `<bdi dir="ltr">` so RTL punctuation and directionality never scramble.
 */
export const BidiText: React.FC<{ text: string }> = ({ text }) => {
  if (!text || !ARABIC_CHAR_RE.test(text)) {
    return <>{text}</>;
  }

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(MIXED_TOKEN_RE)) {
    const start = match.index ?? 0;
    const token = match[0];

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    nodes.push(
      <bdi key={start} dir="ltr">
        {token}
      </bdi>
    );

    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
};
