import { useEffect, useState } from "react";

// Steps an index 0..length-1 every `ms` milliseconds. Pausable (e.g. on hover).
export default function useCycle(length, ms, paused = false) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || length < 2) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(t);
  }, [length, ms, paused]);
  return [index, setIndex];
}
