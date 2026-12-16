// src/components/SeasonNotice.jsx
// Slim bar at the bottom of every page saying the Hanukkah season is over.
// It stops showing by itself after HANUKKAH_NOTICE_UNTIL (see src/lib/hanukkah.js).
import React, { useState } from "react";
import { HANUKKAH_NOTICE_TEXT, isSeasonNoticeActive } from "../lib/hanukkah";
import "../styles/SeasonNotice.css";

const DISMISS_KEY = "lumiere-season-notice-dismissed";

function wasDismissed() {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export default function SeasonNotice() {
  const [hidden, setHidden] = useState(() => !isSeasonNoticeActive() || wasDismissed());
  if (hidden) return null;

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Storage can be blocked (private mode); the bar still closes for this page view.
    }
    setHidden(true);
  };

  return (
    <div className="season-notice" role="status">
      <p>{HANUKKAH_NOTICE_TEXT}</p>
      <button type="button" className="season-notice-close" aria-label="Close this notice" onClick={dismiss}>
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}
