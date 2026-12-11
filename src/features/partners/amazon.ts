const amazonAssociateTag = "islandtech04-20";
const amazonOrigin = "https://www.amazon.com";

export const amazonDisclosure = "As an Amazon Associate I earn from qualifying purchases.";

export function amazonAffiliateUrl(product: string, asin?: string) {
  const url = new URL(asin ? `/dp/${asin}` : "/s", amazonOrigin);
  if (!asin) url.searchParams.set("k", product);
  url.searchParams.set("tag", amazonAssociateTag);
  return url.toString();
}
