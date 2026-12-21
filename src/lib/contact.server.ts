import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

type Submission = Database["public"]["Tables"]["contact_submissions"]["Insert"];

/**
 * Stores a submission with the public key and the insert-only policy on contact_submissions,
 * so it works on any host (Lovable, Netlify) without a private key. The VITE_* fallbacks are
 * inlined at build time from .env, for hosts that set no runtime variables.
 */
export async function storeSubmission(row: Submission): Promise<boolean> {
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const key =
    process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    console.error("contact_submissions: backend URL or public key missing");
    return false;
  }
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send only apikey, not the default Authorization bearer.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  // No .select(): visitors may insert but never read.
  const { error } = await client.from("contact_submissions").insert(row);
  if (error) console.error("contact_submissions insert failed", error.message);
  return !error;
}
