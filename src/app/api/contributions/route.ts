import { NextResponse } from "next/server";
import { fetchContributions } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await fetchContributions(5000);
    if (!data) {
      throw new Error("GitHub contributions API returned invalid or empty payload");
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error("Error fetching contributions:", message);
    return NextResponse.json(
      { total: {}, contributions: [] },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  }
}
