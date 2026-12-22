import { seededRandom } from "./utils";

// Verified Unsplash photo IDs grouped by audience (all return 200).
const GROUP: Record<string, string[]> = {
  men: [
    "1516257984-b1b4d707412e",
    "1490481651871-ab68de25d43d",
    "1521572163474-6864f9cf17ab",
    "1596755094514-f87e34085b2c",
    "1488161628813-04466f872be2",
    "1473966968600-fa801b869a1a",
    "1542272604-787c3835535d",
    "1544022613-e87ca75a784a",
    "1507680434567-5739c80be1ac",
    "1479064555552-3ef4979f8908",
    "1503341504253-dff4815485f1",
  ],
  women: [
    "1515372039744-b8f02a3ae446",
    "1485968579580-b6d095142e6e",
    "1595777457583-95e059d581b8",
    "1572804013309-59a88b7e92f1",
    "1434389677669-e08b4cac3105",
    "1515886657613-9f3515b0c78f",
    "1539533113208-f6df8cc8b543",
    "1483985988355-763728e1935b",
    "1496747611176-843222e1e57c",
    "1525845859779-54d477ff291f",
    "1487412720507-e7ab37603c6f",
    "1529139574466-a303027c1d8b",
  ],
  unisex: [
    "1527719327859-c6ce80353573",
    "1556821840-3a63f95609a7",
    "1620799139507-2a76f79a2f4d",
    "1618354691373-d851c5c3a990",
    "1553062407-98eeb64c6a62",
    "1548036328-c9fa89d128fa",
    "1588850561407-ed78c282e89b",
    "1576871337622-98d48d1cf531",
  ],
};

const url = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=1000&q=75`;

const picsum = (seed: string) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/1000`;

/**
 * Deterministic editorial gallery for a garment.
 * `group` is the category slug (men | women | unisex); `index` rotates the
 * primary photo through the pool so adjacent products don't repeat.
 */
export function productGallery(seed: string, group: string, index: number, count = 4): string[] {
  const rnd = seededRandom(seed + group);
  const ownIds = GROUP[group] ?? [];
  // primary rotates deterministically across the pool
  const primary = ownIds.length ? url(ownIds[index % ownIds.length]) : picsum(seed);
  const own = ownIds.map(url).sort(() => rnd() - 0.5);
  const others = Object.entries(GROUP)
    .filter(([g]) => g !== group)
    .flatMap(([, ids]) => ids.map(url))
    .sort(() => rnd() - 0.5);

  const seen = new Set<string>([primary]);
  const gallery: string[] = [primary];
  for (const img of [...own, ...others]) {
    if (gallery.length >= count) break;
    if (!seen.has(img)) {
      seen.add(img);
      gallery.push(img);
    }
  }
  let p = 0;
  while (gallery.length < count) gallery.push(picsum(`${seed}-${p++}`));
  return gallery;
}
