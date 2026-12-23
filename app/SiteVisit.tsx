"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Anonymous visit counter for the 77sense CRM: page path, where the visitor came from, and a random
// browser id (no name, phone or IP). Same browser + page within 30 minutes counts once (in the database).
const URL = "https://zaisbuhkfzbynpofvmhe.supabase.co/rest/v1/rpc/log_site_visit";
const KEY = "sb_publishable_v-oLb-bhJ_vr1FFOLo6lqw_mnm2KaOj";

function source(): string {
  const q = new URLSearchParams(location.search);
  const utm = (q.get("utm_source") || "").toLowerCase();
  const ref = document.referrer.toLowerCase();
  if (utm.startsWith("ig") || utm.includes("instagram") || ref.includes("instagram.")) return "instagram";
  if (utm.startsWith("fb") || utm.includes("facebook") || q.has("fbclid") || ref.includes("facebook.")) return "facebook";
  if (q.has("gclid") || utm.includes("google") || ref.includes("google.")) return "google";
  if (!ref || ref.includes("77sense.com")) return "direct";
  return "other";
}

function visitorId(): string {
  try {
    let id = localStorage.getItem("77s_vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("77s_vid", id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export default function SiteVisit() {
  const path = usePathname();
  useEffect(() => {
    if (location.hostname === "localhost" || navigator.webdriver) return;
    fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: KEY },
      body: JSON.stringify({ p_path: path || "/", p_src: source(), p_vid: visitorId() }),
      keepalive: true,
    }).catch(() => {});
  }, [path]);
  return null;
}
