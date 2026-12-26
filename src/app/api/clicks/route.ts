import { links } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 모든 링크의 클릭 수를 한 번에 돌려준다: { github: 42, linkedin: 0, ... }
export async function GET() {
  const clicks = await getClicksCollection();
  const docs = await clicks.find({ _id: { $in: links.map((link) => link.id) } }).toArray();

  const counts: Record<string, number> = Object.fromEntries(links.map((link) => [link.id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;

  return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
}
