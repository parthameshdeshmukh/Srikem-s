/**
 * Generates a static, watermarked Srikem Laboratories API Product List PDF
 * directly from src/data/products.ts with ZERO runtime JS or SEO overhead.
 *
 * Output: public/downloads/srikem-api-product-list.pdf
 * Usage:  npm.cmd run generate:pdf
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// Parse products cleanly from src/data/products.ts (single source of truth)
const productsSource = fs.readFileSync(
  path.join(rootDir, "src/data/products.ts"),
  "utf8"
);

const arrayMatch = productsSource.match(
  /export const products: Product\[] = \[([\s\S]*?)\];/
);
if (!arrayMatch) {
  throw new Error("Could not locate products array in src/data/products.ts");
}

const objectBlocks = [...arrayMatch[1].matchAll(/\{([\s\S]*?)\},/g)].map(
  (m) => m[1]
);

const products = objectBlocks.map((block) => {
  const pick = (key) => {
    const m = block.match(new RegExp(`${key}:\\s*"([\\s\\S]*?)"`));
    return m ? m[1].replace(/\s+/g, " ").replace(/’/g, "'").replace(/–/g, "-").trim() : "";
  };
  return {
    name: pick("name"),
    gradeLabel: pick("gradeLabel"),
    category: pick("category"),
    description: pick("description"),
  };
});

// Brand colors (matched directly to finalized Option B theme tokens in globals.css)
const NAVY = rgb(0.008, 0.2, 0.369); // #02335E (deep brand sapphire)
const DEEP_BLUE = rgb(0.004, 0.122, 0.231); // #011F3B (cinematic shadow accent)
const BLUE = rgb(0.0157, 0.3725, 0.6627); // #045FA9 (primary brand blue)
const GOLD = rgb(0.9608, 0.6745, 0.1255); // #F5AC20 (primary brand orange/gold)
const INK = rgb(0.051, 0.133, 0.22); // #0D2238
const MUTED = rgb(0.302, 0.384, 0.471); // #4D6278
const LIGHT_BG = rgb(0.957, 0.969, 0.984); // #F4F7FB
const BORDER = rgb(0.867, 0.902, 0.941); // #DDE6F0
const WHITE = rgb(1, 1, 1);

const PAGE_W = 595.28; // A4 width pt
const PAGE_H = 841.89; // A4 height pt
const MARGIN_X = 40;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const pdfDoc = await PDFDocument.create();
pdfDoc.setTitle("Srikem Laboratories — API Product List");
pdfDoc.setAuthor("Srikem Laboratories Pvt. Ltd.");
pdfDoc.setSubject(
  "Active Pharmaceutical Ingredients (APIs) Catalogue — BP, EP, IP, USP, JP, INH"
);
pdfDoc.setCreator("Srikem Laboratories Official Website");

const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

const logoBytes = fs.readFileSync(
  path.join(rootDir, "public/images/srikem-logo.png")
);
const logoImage = await pdfDoc.embedPng(logoBytes);

const logoLightBytes = fs.readFileSync(
  path.join(rootDir, "public/images/srikem-logo-light.png")
);
const logoLightImage = await pdfDoc.embedPng(logoLightBytes);

function wrapText(text, font, size, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) <= maxWidth) {
      line = test;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawWatermark(page) {
  // Centered subtle transparent Srikem logo watermark
  const wmWidth = 340;
  const wmHeight = (logoImage.height / logoImage.width) * wmWidth;
  page.drawImage(logoImage, {
    x: (PAGE_W - wmWidth) / 2,
    y: (PAGE_H - wmHeight) / 2 - 20,
    width: wmWidth,
    height: wmHeight,
    opacity: 0.065,
  });

  // Subtle diagonal brand security text watermark
  page.drawText("SRIKEM LABORATORIES PVT. LTD.  •  OFFICIAL PRODUCT LIST", {
    x: 112,
    y: 190,
    size: 16,
    font: fontBold,
    color: BLUE,
    opacity: 0.045,
    rotate: degrees(42),
  });
}

function drawFooter(page, pageNum, totalPages) {
  page.drawLine({
    start: { x: MARGIN_X, y: 52 },
    end: { x: PAGE_W - MARGIN_X, y: 52 },
    thickness: 0.6,
    color: BORDER,
  });
  page.drawText(
    "Srikem Laboratories Pvt. Ltd.  |  sales@srikem.com  |  +91-9082414536 / +91-9324393727  |  https://srikem.com",
    {
      x: MARGIN_X,
      y: 36,
      size: 7.5,
      font: fontRegular,
      color: MUTED,
    }
  );
  const label = `Page ${pageNum} of ${totalPages}`;
  page.drawText(label, {
    x: PAGE_W - MARGIN_X - fontBold.widthOfTextAtSize(label, 7.5),
    y: 36,
    size: 7.5,
    font: fontBold,
    color: NAVY,
  });
}

function createContentPage(isFirst) {
  const page = pdfDoc.addPage([PAGE_W, PAGE_H]);

  if (isFirst) {
    // Primary Option B Srikem Blue header band with deep sapphire shadow corner
    page.drawRectangle({
      x: 0,
      y: PAGE_H - 134,
      width: PAGE_W,
      height: 134,
      color: BLUE,
    });
    page.drawRectangle({
      x: 0,
      y: PAGE_H - 134,
      width: 245,
      height: 134,
      color: NAVY,
      opacity: 0.48,
    });
    page.drawRectangle({
      x: 0,
      y: PAGE_H - 138,
      width: PAGE_W,
      height: 4,
      color: GOLD,
    });
    page.drawRectangle({
      x: 0,
      y: PAGE_H - 140,
      width: PAGE_W,
      height: 2,
      color: DEEP_BLUE,
      opacity: 0.35,
    });

    const headerLogoH = 38;
    const headerLogoW = (logoLightImage.width / logoLightImage.height) * headerLogoH;
    page.drawImage(logoLightImage, {
      x: MARGIN_X,
      y: PAGE_H - 64,
      width: headerLogoW,
      height: headerLogoH,
    });

    page.drawText("ACTIVE PHARMACEUTICAL INGREDIENTS (API) PRODUCT LIST", {
      x: MARGIN_X,
      y: PAGE_H - 96,
      size: 13,
      font: fontBold,
      color: WHITE,
    });
    page.drawText(
      "cGMP & ICH Q7 Aligned  •  DSIR-Approved R&D  •  MIDC Taloja, Navi Mumbai  •  Est. 1994",
      {
        x: MARGIN_X,
        y: PAGE_H - 115,
        size: 8.5,
        font: fontRegular,
        color: rgb(0.91, 0.94, 0.98),
      }
    );
    return { page, y: PAGE_H - 166 };
  }

  // Continuation slim header matching Option B primary theme
  page.drawRectangle({
    x: 0,
    y: PAGE_H - 54,
    width: PAGE_W,
    height: 54,
    color: BLUE,
  });
  page.drawRectangle({
    x: 0,
    y: PAGE_H - 54,
    width: 220,
    height: 54,
    color: NAVY,
    opacity: 0.42,
  });
  page.drawRectangle({
    x: 0,
    y: PAGE_H - 56.5,
    width: PAGE_W,
    height: 2.5,
    color: GOLD,
  });
  const miniH = 22;
  const miniW = (logoLightImage.width / logoLightImage.height) * miniH;
  page.drawImage(logoLightImage, {
    x: MARGIN_X,
    y: PAGE_H - 38,
    width: miniW,
    height: miniH,
  });
  const rightText = "API PRODUCT PORTFOLIO";
  page.drawText(rightText, {
    x: PAGE_W - MARGIN_X - fontBold.widthOfTextAtSize(rightText, 8.5),
    y: PAGE_H - 31,
    size: 8.5,
    font: fontBold,
    color: GOLD,
  });
  return { page, y: PAGE_H - 82 };
}

function drawTableHeader(page, y) {
  page.drawRectangle({
    x: MARGIN_X,
    y: y - 22,
    width: CONTENT_W,
    height: 22,
    color: NAVY,
  });
  page.drawRectangle({
    x: MARGIN_X,
    y: y - 1.5,
    width: CONTENT_W,
    height: 1.5,
    color: GOLD,
  });
  page.drawText("#", { x: MARGIN_X + 8, y: y - 14.5, size: 8, font: fontBold, color: WHITE });
  page.drawText("ACTIVE INGREDIENT", {
    x: MARGIN_X + 28,
    y: y - 14.5,
    size: 8,
    font: fontBold,
    color: WHITE,
  });
  page.drawText("CATEGORY", {
    x: MARGIN_X + 186,
    y: y - 14.5,
    size: 8,
    font: fontBold,
    color: WHITE,
  });
  page.drawText("GRADES", {
    x: MARGIN_X + 266,
    y: y - 14.5,
    size: 8,
    font: fontBold,
    color: WHITE,
  });
  page.drawText("THERAPEUTIC OVERVIEW", {
    x: MARGIN_X + 346,
    y: y - 14.5,
    size: 8,
    font: fontBold,
    color: WHITE,
  });
  return y - 22;
}

let { page, y } = createContentPage(true);

// Intro line on page 1
page.drawText(
  `Complete portfolio of ${products.length} Active Pharmaceutical Ingredients & excipients manufactured to BP, EP, IP, USP, JP, and INH specifications.`,
  {
    x: MARGIN_X,
    y,
    size: 8.2,
    font: fontRegular,
    color: MUTED,
  }
);
y -= 15;
y = drawTableHeader(page, y);

products.forEach((product, idx) => {
  const nameLines = wrapText(product.name, fontBold, 8.2, 142);
  const gradeLines = wrapText(product.gradeLabel, fontRegular, 7.1, 74);
  const descLines = wrapText(product.description, fontRegular, 6.8, 162);

  const maxLines = Math.max(nameLines.length, gradeLines.length, descLines.length, 1);
  const rowH = Math.max(22, maxLines * 8.4 + 9);

  if (y - rowH < 72) {
    drawWatermark(page);
    const next = createContentPage(false);
    page = next.page;
    y = next.y;
    y = drawTableHeader(page, y);
  }

  if (idx % 2 === 1) {
    page.drawRectangle({
      x: MARGIN_X,
      y: y - rowH,
      width: CONTENT_W,
      height: rowH,
      color: LIGHT_BG,
    });
  }

  // Row bottom border
  page.drawLine({
    start: { x: MARGIN_X, y: y - rowH },
    end: { x: PAGE_W - MARGIN_X, y: y - rowH },
    thickness: 0.45,
    color: BORDER,
  });

  const textTop = y - 11.5;
  page.drawText(String(idx + 1).padStart(2, "0"), {
    x: MARGIN_X + 7,
    y: textTop,
    size: 7.2,
    font: fontBold,
    color: MUTED,
  });

  nameLines.forEach((ln, i) => {
    page.drawText(ln, {
      x: MARGIN_X + 28,
      y: textTop - i * 8.6,
      size: 8.2,
      font: fontBold,
      color: NAVY,
    });
  });

  page.drawText(product.category, {
    x: MARGIN_X + 186,
    y: textTop,
    size: 7.3,
    font: fontRegular,
    color: BLUE,
  });

  gradeLines.forEach((ln, i) => {
    page.drawText(ln, {
      x: MARGIN_X + 266,
      y: textTop - i * 8.2,
      size: 7.1,
      font: fontBold,
      color: INK,
    });
  });

  descLines.forEach((ln, i) => {
    page.drawText(ln, {
      x: MARGIN_X + 346,
      y: textTop - i * 8.2,
      size: 6.8,
      font: fontRegular,
      color: MUTED,
    });
  });

  y -= rowH;
});

// Subtle watermark across table rows (keeps dark contact box spotless)
drawWatermark(page);

// Company contact summary box at end
if (y < 142) {
  const next = createContentPage(false);
  page = next.page;
  y = next.y;
  drawWatermark(page);
}

y -= 18;
page.drawRectangle({
  x: MARGIN_X,
  y: y - 70,
  width: CONTENT_W,
  height: 70,
  color: NAVY,
});
page.drawRectangle({
  x: MARGIN_X,
  y: y - 70,
  width: 5,
  height: 70,
  color: BLUE,
});
page.drawRectangle({
  x: MARGIN_X,
  y: y - 3,
  width: CONTENT_W,
  height: 3,
  color: GOLD,
});
page.drawText("CORPORATE & MANUFACTURING CONTACT", {
  x: MARGIN_X + 16,
  y: y - 18,
  size: 8,
  font: fontBold,
  color: GOLD,
});
page.drawText(
  "Head Office: 904-905, Signature Business Park, Postal Colony Rd, Chembur, Mumbai 400071, India",
  { x: MARGIN_X + 16, y: y - 32, size: 7.6, font: fontRegular, color: WHITE }
);
page.drawText(
  "Manufacturing Plant: Plot No. 17/24, 17/23, 17/22, 17/13, MIDC Taloja, Navi Mumbai - 410208, India",
  { x: MARGIN_X + 16, y: y - 45, size: 7.6, font: fontRegular, color: WHITE }
);
page.drawText(
  "Registered Office: #311, Bldg No. 6, Jogani Industrial Estate, Chunabhatti, Mumbai - 400022, India  |  Info: info@srikem.com",
  {
    x: MARGIN_X + 16,
    y: y - 58,
    size: 7.4,
    font: fontRegular,
    color: rgb(0.79, 0.84, 0.9),
  }
);

const allPages = pdfDoc.getPages();
allPages.forEach((p, idx) => drawFooter(p, idx + 1, allPages.length));

const outDir = path.join(rootDir, "public/downloads");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "srikem-api-product-list.pdf");
const bytes = await pdfDoc.save();
fs.writeFileSync(outPath, bytes);
console.log(
  `Generated ${outPath} (${allPages.length} pages, ${products.length} products, ${(
    bytes.length / 1024
  ).toFixed(1)} KB)`
);
