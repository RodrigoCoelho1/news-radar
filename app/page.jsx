import Dashboard from "@/components/Dashboard";
import { CATEGORIES } from "@/lib/categories";
import { fetchAllCategories } from "@/lib/fetchNews";

export const revalidate = 900; // regenera a cada 15 min

export default async function HomePage() {
  const ids = CATEGORIES.map((c) => c.id);
  const groups = await fetchAllCategories(ids, { max: 5 });
  const data = { updatedAt: new Date().toISOString(), groups };
  return <Dashboard initialData={data} />;
}
