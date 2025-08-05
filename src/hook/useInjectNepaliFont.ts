import { useEffect } from "react";

export const useInjectNepaliFont = () => {
  useEffect(() => {
    const linkId = "noto-sans-devanagari-font";
    if (document.getElementById(linkId)) return; // Avoid duplicate loads

    const link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari&display=swap";
    document.head.appendChild(link);
  }, []);
};
