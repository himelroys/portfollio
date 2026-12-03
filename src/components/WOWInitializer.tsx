"use client";

import { useEffect } from "react";

export default function WOWInitializer() {
  useEffect(() => {
    import("wowjs").then(({ WOW }) => {
      const wow = new WOW({
        boxClass: "wow",
        animateClass: "animate__animated",
        offset: 0,
        mobile: true,
        live: true,
      });
      wow.init();
    });
  }, []);

  return null;
}
