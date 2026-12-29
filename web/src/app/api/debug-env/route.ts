import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  let adminOk = false;
  let adminError: string | null = null;
  try {
    const admin = createAdminClient();
    const { error } = await admin.auth.admin.listUsers({ perPage: 1 });
    adminOk = !error;
    adminError = error?.message ?? null;
  } catch (e) {
    adminError = e instanceof Error ? e.message : String(e);
  }

  return NextResponse.json({
    supabaseUrlHost: process.env.NEXT_PUBLIC_SUPABASE_URL
      ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host
      : null,
    anonKeyPrefix: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.slice(0, 20) ?? null,
    adminOk,
    adminError,
    vercelGitCommit: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
  });
}
