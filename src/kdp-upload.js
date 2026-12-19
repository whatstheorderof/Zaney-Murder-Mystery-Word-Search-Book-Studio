import { pagePlanFor, slugify, typographyFor } from "./puzzle-engine.js?v=240";
import { escapeHtml, sheet } from "./book-interior.js?v=240";

const TITLE_LIMIT = 200;
const guideTitle = "KDP paperback upload sheet";
const help = "https://kdp.amazon.com/en_US/help/topic/";

const guidance = {
  metadata: ["Metadata", "G201097560"],
  categories: ["Categories", "G200652170"],
  keywords: ["Keywords", "G201298500"],
  trim: ["Trim and bleed", "GVBQ3CMEQW3W2VL6"],
  isbn: ["ISBN", "GTJ8LBXL6Z4WV5QX"],
  upload: ["Upload and preview", "G202175860"],
  pricing: ["Pricing", "G200641280"],
  content: ["Content disclosure", "G200644110"],
  lowContent: ["Low-content books", "GGE5T76TWKA85DJM"]
};

function sourceLinks(keys) {
  return `<div class="kdp-sources"><b>KDP Help</b>${keys.map((key) => {
    const [label, id] = guidance[key];
    return `<a href="${help}${id}">${label}</a>`;
  }).join("")}</div>`;
}

export function kdpFilenames(config) {
  const base = `${slugify(config.title)}-volume-${config.volume}${config.bleed==="full"?(config.binding==="edge"?"-bleed-to-spine":"-bleed"):""}`;
  return { interior: `${base}-interior.pdf`, sheet: `${base}-kdp-uk-us.pdf`, package: `${base}-kdp-package.zip` };
}

export function kdpBookDetails(plan) {
  const { config, puzzles, pages } = plan;
  const sites=new Set(plan.cases.map(c=>c.site));
  const place=sites.size===1?" at "+plan.cases[0].site:" across "+sites.size+" settings";
  const description = [
    `Investigate ${config.caseCount} murder mysteries${place} in ${puzzles.length} word searches.`,
    "Search each scene for hidden words, recover six pieces of evidence and work out who committed the crime, where it happened and what they used.",
    "Each case includes four suspects, a deduction sheet and a complete explanation with marked answer grids."
  ].join(" ");
  const candidates = [
    "cosy crime brain teasers", "whodunit pencil puzzles", "detective activities for adults",
    "hidden word games", "solve the case", "cosy mystery collection", "deductive reasoning",
    "paperback puzzle challenges", "amateur sleuth gifts", "code breaking games"
  ];
  const words = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const metadata = [config.title, config.subtitle, config.author, config.series].map(words);
  const keywords = candidates.filter((candidate) => metadata.every((field) => !` ${field} `.includes(` ${candidate} `))).slice(0, 7);

  return {
    description, keywords,
    titleTooLong: [...`${config.title}${config.subtitle}`].length >= TITLE_LIMIT,
    trim: `${pages.trim.width} x ${pages.trim.height} in`,
    sheetSize: `${pages.paper.width} x ${pages.paper.height} in`,
    bleed: config.bleed === "full" ? "Bleed (PDF only)" : "No bleed",
    ink: config.ink === "color" ? "Standard color interior with white paper" : "Black & white interior with white paper"
  };
}

function facts(entries) {
  return `<dl class="kdp-facts">${entries.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>`;
}

export function kdpUploadSheet(plan) {
  const { config, pages } = plan;
  const details = kdpBookDetails(plan);
  const filenames = kdpFilenames(config);
  // Put the working guide on its own US Letter pages, independently of the book's trim and ink.
  const guide = {
    config: { ...config, title: `${guideTitle} - ${config.title}`, bleed: "none", ink: "bw", brand: "mono" },
    typography: typographyFor({ stylePack: "editorial" }),
    pages: pagePlanFor({ trim: "8.5x11", bleed: "none" })
  };
  const detailsPage = `<div class="kdp-guide">
    <header><p class="kdp-kicker">Amazon.co.uk / Amazon.com</p><h1>${guideTitle}</h1>
      <p>Use this as a reference in your KDP Bookshelf. Upload the separate interior PDF as the manuscript.</p></header>
    <section><h2>Paperback details</h2>${facts([
      ["Title", config.title], ["Subtitle", config.subtitle || "Leave blank"],
      ["Primary author", config.author], ["Language", "English"],
      ["Series", `${config.series} - Volume ${config.volume}`], ["Imprint in interior", config.imprint]
    ])}
      <p class="kdp-note">Match the title, subtitle and author on your cover. Use ${config.volume} as the series number if adding it as an ordered volume. Set edition separately if applicable.</p>
      ${details.titleTooLong ? `<p class="kdp-note kdp-flag"><b>Check title length.</b> Shorten the title and subtitle to under 200 characters combined and rebuild the book before uploading.</p>` : ""}
    </section>
    <section><h2>Description to paste</h2><p class="kdp-description">${escapeHtml(details.description)}</p></section>
    <section><h2>Categories and keywords</h2>
      <p>Check the live category picker for your primary marketplace. Look for relevant placements such as Logic &amp; Brain Teasers or Word Searches where offered. Choose up to three that fit.</p>
      <p class="kdp-note">Suggested keyword phrases, one per field. Skip any already covered by your final metadata or categories.</p>
      <ol class="kdp-keywords">${details.keywords.map((keyword, index) => `<li><b>${index + 1}.</b> ${escapeHtml(keyword)}</li>`).join("")}</ol>
    </section>
    ${sourceLinks(["metadata", "categories", "keywords"])}
  </div>`;

  const contentPage = `<div class="kdp-guide">
    <header><p class="kdp-kicker">${escapeHtml(config.series)} / Volume ${config.volume}</p><h1>Content and pricing</h1>
      <p>${escapeHtml(config.title)}</p></header>
    <section><h2>Paperback content</h2>${facts([
      ["Manuscript", filenames.interior], ["Finished trim", details.trim], ["Bleed setting", details.bleed],
      ["PDF page size", details.sheetSize], ["Interior page count", String(pages.pageCount)], ["Ink and paper", details.ink]
    ])}
      <p class="kdp-note"><b>Print check.</b> ${config.bleed==="full"?"Select Bleed in KDP. The PDF includes 0.125 in extra on the top, bottom and outside. Only extended scenery goes past the cut. "+(config.binding==="edge"?"Check the art at the spine.":"The panorama leaves a binding margin."):"Select No bleed in KDP. The PDF matches the finished trim."} Upload the PDF at its original size.</p>
      <p class="kdp-note"><b>Cover.</b> Upload a separate paperback cover or use Cover Creator. Base the cover on the finished trim, final page count and paper above. Choose matte or glossy in KDP.</p>
      <p class="kdp-note"><b>ISBN.</b> Puzzle books with varied content are generally regular paperbacks. Choose a free KDP ISBN if eligible, or use your own with its registered imprint. KDP's free ISBN shows “Independently published”.</p>
    </section>
    <section><h2>UK and US marketplace settings</h2>
      <p>Use the same paperback setup for both stores. Choose one primary marketplace based on where you expect most sales. Select only territories you have the rights to sell in.</p>
      <div class="kdp-markets">
        <div><h3>United Kingdom</h3><p>Amazon.co.uk · GBP</p><p>UK list price: £ __________</p></div>
        <div><h3>United States</h3><p>Amazon.com · USD</p><p>US list price: $ __________</p></div>
      </div>
      <p class="kdp-note">Review each store's printing cost, minimum price and estimated royalty in KDP before setting or approving the local price.</p>
    </section>
    <section><h2>Before publishing</h2>
      <p>Complete KDP's AI-generated content questions based on the final text, images and translations, including the cover. Open Print Previewer and check the gutter, page count, cover and trim.</p>
    </section>
    ${sourceLinks(["trim", "isbn", "upload", "pricing", "content", "lowContent"])}
  </div>`;
  return { plan: guide, pages: [sheet(guide, 1, detailsPage), sheet(guide, 2, contentPage)] };
}
