import { useCallback, useEffect, useState } from "react";

function getInitialCreatorMode(): boolean {
  try {
    return localStorage.getItem("creatorMode") === "true";
  } catch {
    return false;
  }
}

export function useCreatorMode() {
  const [creatorMode, setCreatorMode] = useState<boolean>(getInitialCreatorMode);

  useEffect(() => {
    document.documentElement.classList.toggle("creator-mode", creatorMode);
    try {
      localStorage.setItem("creatorMode", String(creatorMode));
    } catch {
      // ignore
    }
  }, [creatorMode]);

  const toggle = useCallback(() => {
    setCreatorMode((c) => !c);
  }, []);

  const enable = useCallback(() => {
    setCreatorMode(true);
  }, []);

  return { creatorMode, toggle, enable };
}
