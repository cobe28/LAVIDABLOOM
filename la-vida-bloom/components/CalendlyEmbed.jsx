"use client";
import { InlineWidget } from "react-calendly";

export default function CalendlyEmbed({ url }) {
  return (
    <InlineWidget
      key={url}
      url={url}
      styles={{ height: "700px", minWidth: "320px" }}
      pageSettings={{
        backgroundColor: "fffdf9",
        textColor: "2e2e2e",
        primaryColor: "c9b27c",
        hideGdprBanner: true,
      }}
    />
  );
}