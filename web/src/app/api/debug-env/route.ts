import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? null;
  return NextResponse.json({
    supabaseUrl: url,
    supabaseUrlHost: url ? new URL(url).host : null,
    hasAnonKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    anonKeyPrefix: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.slice(0, 20) ?? null,
    vercelEnv: process.env.VERCEL_ENV ?? null,
    vercelGitCommit: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
  });
}
