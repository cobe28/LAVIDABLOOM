"use client";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalEmbed({ calLink }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { "cal-brand": "#c9b27c", "cal-text": "#2e2e2e", "cal-bg": "#fffdf9" } },
      });
    })();
  }, []);

  return (
    <Cal
      key={calLink}
      calLink={calLink}
      style={{ width: "100%", height: "100%", minHeight: 620 }}
      config={{ layout: "month_view", theme: "light" }}
    />
  );
}
