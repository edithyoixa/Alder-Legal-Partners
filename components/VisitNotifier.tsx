"use client";

import { useEffect } from "react";

const VISIT_MARKER = "alder-visit-notified";

export default function VisitNotifier() {
  useEffect(() => {
    if (sessionStorage.getItem(VISIT_MARKER)) return;

    void fetch("/api/visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pathname: window.location.pathname }),
    })
      .then((response) => {
        if (response.ok) sessionStorage.setItem(VISIT_MARKER, "1");
        else console.error("Visit notification request failed.");
      })
      .catch(() => console.error("Visit notification request failed."));
  }, []);

  return null;
}
