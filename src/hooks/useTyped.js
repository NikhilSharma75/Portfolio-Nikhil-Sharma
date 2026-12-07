import { useEffect, useState } from "react";

export default function useTyped(words, { type = 55, hold = 1600, erase = 28 } = {}) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : "");
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    if (reduce) return;
    const word = words[i];
    let id;
    if (phase === "typing") {
      if (text.length < word.length) id = setTimeout(() => setText(word.slice(0, text.length + 1)), type);
      else id = setTimeout(() => setPhase("erasing"), hold);
    } else if (text.length > 0) {
      id = setTimeout(() => setText(word.slice(0, text.length - 1)), erase);
    } else {
      setI((i + 1) % words.length);
      setPhase("typing");
    }
    return () => clearTimeout(id);
  }, [text, phase, i, words, type, hold, erase, reduce]);

  return text;
}
