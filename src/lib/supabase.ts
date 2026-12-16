import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

// Returns true when real credentials are present (supports both legacy eyJ... and new sb_publishable_... keys)
export const supabaseConfigured =
  url.startsWith("https://") &&
  !url.includes("your-project") &&
  (key.startsWith("sb_publishable_") || key.startsWith("eyJ")) &&
  key.length > 20;

export const supabase = createClient(
  supabaseConfigured ? url : "https://placeholder.supabase.co",
  supabaseConfigured ? key : "placeholder"
);
