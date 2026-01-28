import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";
import reportWebVitals from "./reportWebVitals";

import { hydrateRoot, createRoot } from "react-dom/client";

if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    value: function (index) {
      const len = this.length >>> 0;
      let relativeIndex = Number(index) || 0;
      if (relativeIndex < 0) relativeIndex += len;
      if (relativeIndex < 0 || relativeIndex >= len) return undefined;
      return this[relativeIndex];
    },
    writable: true,
    enumerable: false,
    configurable: true,
  });
}

const container = document.getElementById("root");

// Defer hydration by one frame to reduce main-thread contention during LCP
if (container.hasChildNodes()) {
  requestAnimationFrame(() => {
    hydrateRoot(container, <App />);
  });
} else {
  createRoot(container).render(<App />);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
if (process.env.NODE_ENV === "development") {
  reportWebVitals(console.log);
} else {
  reportWebVitals(() => {});
}
