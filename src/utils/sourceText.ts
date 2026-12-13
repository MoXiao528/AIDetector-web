import { countVisibleCharacters } from './detectionLength';

// The backend numbers nonblank lines. Keep the original UTF-16 offsets.
export const paragraphLines = (text: string) => Array.from(text.matchAll(/[^\r\n]+/g), (match) => ({
  text: match[0],
  start: match.index!,
  end: match.index! + match[0].length,
})).filter((line) => countVisibleCharacters(line.text) !== 0);

export const codePointToUtf16Offsets = (text: string) => {
  const offsets = [0];
  for (const character of text) {
    offsets.push(offsets[offsets.length - 1] + character.length);
  }
  return offsets;
};
