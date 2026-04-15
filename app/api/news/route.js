import { NextResponse } from "next/server";
import { CATEGORIES } from "@/lib/categories";
import { fetchAllCategories } from "@/lib/fetchNews";

export const dynamic = "force-dynamic"; // sempre fresco — rota de diagnóstico

export async function GET() {
  const ids = CATEGORIES.map((c) => c.id);
  const results = await fetchAllCategories(ids, { max: 5 });
  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    groups: results,
  });
}
