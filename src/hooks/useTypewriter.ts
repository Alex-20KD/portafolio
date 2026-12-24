import { useEffect, useState } from 'react';

/** Efecto de máquina de escribir que rota entre varias palabras. */
export function useTypewriter(
  words: string[],
  { typeSpeed = 68, deleteSpeed = 32, pause = 1700, enabled = true } = {},
) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'deleting'>('typing');

  useEffect(() => {
    if (!enabled || words.length === 0) return;
    const word = words[index % words.length];

    if (phase === 'typing') {
      if (text.length < word.length) {
        const t = setTimeout(() => setText(word.slice(0, text.length + 1)), typeSpeed);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase('deleting'), pause);
      return () => clearTimeout(t);
    }

    if (text.length > 0) {
      const t = setTimeout(() => setText(word.slice(0, text.length - 1)), deleteSpeed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setPhase('typing');
    }, 260);
    return () => clearTimeout(t);
  }, [text, phase, index, words, typeSpeed, deleteSpeed, pause, enabled]);

  if (!enabled) return words[0] ?? '';
  return text;
}
