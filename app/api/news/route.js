import { NextResponse } from "next/server";
import { CATEGORIES } from "@/lib/categories";
import { fetchAllCategories } from "@/lib/fetchNews";

export const revalidate = 10800; // 3h

export async function GET() {
  const ids = CATEGORIES.map((c) => c.id);
  const results = await fetchAllCategories(ids, { max: 5 });
  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    groups: results,
  });
}
