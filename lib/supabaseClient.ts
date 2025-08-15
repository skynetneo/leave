import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Supabase credentials should be stored in environment variables. When deploying, set
// NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY accordingly.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

// Create a single supabase client for the entire app. See:
// https://supabase.com/docs/guides/with-nextjs
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export interface CachedResult {
  id: string;
  query: string;
  category: string;
  data: unknown;
  created_at: string;
}

/**
 * Representation of a donor pledge. Donations recorded through this site
 * include the donor's name, email, donation amount (in USD), optional
 * message and a timestamp. Payments are not processed; this just stores
 * pledges.
 */
export interface Donation {
  id: string;
  name: string;
  email: string;
  amount: number;
  message?: string;
  created_at: string;
}

/**
 * Representation of an assistance application. People who need help can
 * submit a request describing their circumstances and the amount of
 * assistance they need. These applications are stored for review by
 * community organizations.
 */
export interface AssistanceApplication {
  id: string;
  name: string;
  email: string;
  reason: string;
  amount_requested?: number;
  created_at: string;
}

/**
 * Retrieve cached search results for a specific query/category pair.
 * Returns null if no cache entry exists.
 */
export async function getCachedResult(query: string, category: string): Promise<CachedResult | null> {
  const { data, error } = await supabase
    .from<CachedResult>("search_cache")
    .select("*")
    .eq("query", query)
    .eq("category", category)
    .single();
  if (error) {
    // It's okay if there's no row found; supabase returns 406. We'll handle it gracefully.
    return null;
  }
  return data || null;
}

/**
 * Save a search result to the cache. Overwrites existing entry if present.
 */
export async function saveCachedResult(query: string, category: string, data: unknown) {
  const existing = await getCachedResult(query, category);
  if (existing) {
    await supabase
      .from("search_cache")
      .update({ data, created_at: new Date().toISOString() })
      .eq("id", existing.id);
  } else {
    await supabase
      .from("search_cache")
      .insert({ query, category, data });
  }
}

/**
 * Save a new donation pledge to the database. This function inserts a
 * new row into the `donations` table. If there is an error, it will
 * throw so the caller can handle it appropriately.
 */
export async function createDonation(name: string, email: string, amount: number, message?: string) {
  const { error } = await supabase.from<Donation>("donations").insert({ name, email, amount, message });
  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Save a new assistance application to the database. This function inserts a
 * new row into the `assistance_applications` table. It does not perform
 * payment or further processing; those steps are handled offline by
 * volunteers.
 */
export async function createAssistanceApplication(name: string, email: string, reason: string, amount_requested?: number) {
  const { error } = await supabase.from<AssistanceApplication>("assistance_applications").insert({ name, email, reason, amount_requested });
  if (error) {
    throw new Error(error.message);
  }
}