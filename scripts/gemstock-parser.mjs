const clean = (value) => value.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
export function normalizeTreatment(value) {
  if (/^none$/i.test(value || "")) return "UNHEATED";
  if (/^(heated|heating|heat|low temperature heating)$/i.test(value || "")) return "HEATED";
  return null;
}
export function productLinks(html) {
  return [...new Set([...html.matchAll(/<a\b[^>]*class="[^"]*s-product-wrapper[^"]*"[^>]*href="([^"]+)"/g)].map((match) => new URL(match[1], "https://gemstock.org").href))];
}
export function parseGemstock(html, url, retrievedAt) {
  const json = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((match) => { try { const value = JSON.parse(match[1]); return value["@graph"] || [value]; } catch { return []; } });
  const product = json.find((item) => item["@type"] === "Product");
  if (!product) return { rejected: "Missing structured product" };
  const facts = Object.fromEntries([...html.matchAll(/class="list__var">([\s\S]*?)<\/div>\s*<div class="list__val[^"]*">([\s\S]*?)<\/div>/g)].map((match) => [clean(match[1]), clean(match[2])]));
  const title = product.name || "";
  const variety = /\bsapphire\b/i.test(title) ? "SAPPHIRE" : /\brub(?:y|ies)\b/i.test(title) ? "RUBY" : null;
  if (!variety) return { rejected: "Outside ruby/sapphire scope" };
  if (!/^Sri Lanka(?:\s*\(Ceylon\))?$/i.test(facts.Origin || "")) return { rejected: "Origin not explicitly Sri Lanka" };
  if (!/^Loose stone$/i.test(facts.Selection || "") || /\b(pair|set)\b/i.test(title)) return { rejected: "Pair, set or unconfirmed single stone" };
  if (/padparadscha|bi.colou?r|color.change|star sapphire|\bteal\b/i.test(title)) return { rejected: "Unsupported specialty category" };
  const hue = ({ blue: "BLUE", yellow: "YELLOW", pink: "PINK", purple: "PURPLE", green: "GREEN", white: "COLORLESS", colorless: "COLORLESS", red: "RED" })[(facts["Basic color"] || "").toLowerCase()];
  if (!hue || variety === "RUBY" && hue !== "RED" || variety === "SAPPHIRE" && hue === "RED") return { rejected: "Unsupported or ambiguous basic color" };
  const offers = Array.isArray(product.offers) ? product.offers : [product.offers];
  const offer = offers.find((item) => item?.priceCurrency === "USD" && Number(item.price) > 0);
  const weight = Number((facts.Weight || "").match(/^(\d+(?:\.\d+)?)\s*ct$/i)?.[1]);
  if (!offer || !Number.isFinite(weight) || weight <= 0) return { rejected: "Missing USD asking price or specimen weight" };
  const sku = String(offer["@id"] || "").match(/^\d+$/)?.[0] || html.match(/product-detail__sku[^>]*>ID(?:&nbsp;|\s)+(\d+)/)?.[1];
  if (!sku) return { rejected: "Missing stable seller ID" };
  const dims = (facts.Dimensions || "").match(/^(\d+(?:\.\d+)?)\s*[×xх]\s*(\d+(?:\.\d+)?)\s*[×xх]\s*(\d+(?:\.\d+)?)\s*mm$/i);
  const treatment = normalizeTreatment(facts.Treatment);
  return { record: {
    recordId: `GEMSTOCK-${sku}`, sourceProductId: sku, sourceUrl: new URL(url).href,
    dataKind: "MARKET_REFERENCE", recordType: "INDIVIDUAL_LISTING", variety, hue,
    origin: { value: "Sri Lanka", basis: "SELLER_DECLARED", independentlyVerified: false },
    sourceSection: "Public Sri Lankan gemstone product listing", verificationStatus: "PENDING", engineEligible: false,
    currency: "USD", priceBasis: "RETAIL_ASKING_PRICE", weight: { kind: "REPORTED_VALUE", value: weight },
    price: { kind: "LISTING_QUOTE", quotedTotal: Number(offer.price), derivedPerCarat: Math.round(Number(offer.price) / weight * 100) / 100, perCaratIsDerived: true },
    treatment, treatmentEvidence: "SELLER_DECLARED_NOT_INDEPENDENTLY_VERIFIED", sourceTreatment: facts.Treatment || null,
    shape: facts.Shape || null,
    clarity: facts["Clarity grade"] ? { sourceGrade: facts["Clarity grade"], loupe10x: null, severity: null } : null,
    cut: { dimensions: dims ? { length: Number(dims[1]), width: Number(dims[2]), depth: Number(dims[3]), unit: "mm" } : null, sourceDimensions: facts.Dimensions || null, sourceGrade: facts["Cut grade"] || null, symmetry: null, polish: null, windowing: null, extinction: null, bulging: null },
    tone: null, saturation: null, certification: facts.Certificate || null,
    sourceColorDescription: facts["Trade color"] || facts["Basic color"] || null,
    selection: facts.Selection, availability: offer.availability || null, retrievedAt,
    note: "Public seller asking price; not a completed sale or B2B quote. Certificate wording and observations are seller claims, not independently verified evidence.",
  } };
}
