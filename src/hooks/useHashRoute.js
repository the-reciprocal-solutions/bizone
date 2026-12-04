import { useEffect, useState } from "react";

// Tiny hash router: "#terms" and "#privacy-policy" show the legal pages; any other hash stays on the landing page.
export default function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}
