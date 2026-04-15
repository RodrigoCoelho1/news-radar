import Dashboard from "@/components/Dashboard";
import { CATEGORIES } from "@/lib/categories";
import { fetchAllCategories } from "@/lib/fetchNews";

export const revalidate = 10800; // regenera a cada 3h (8 categorias × 1 req = 64 req/dia no plano free)

export default async function HomePage() {
  const ids = CATEGORIES.map((c) => c.id);
  const groups = await fetchAllCategories(ids, { max: 5 });
  const data = { updatedAt: new Date().toISOString(), groups };
  return <Dashboard initialData={data} />;
}
