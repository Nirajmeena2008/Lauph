const { URL } = require("url");

const PRODUCTS = {
  "RL-W01": {
    id: "RL-W01",
    brand: "KHAITE Collection",
    name: "Ivory Satin Bias Dress & Camel Coat",
    priceUsd: 1490,
    category: "Collection",
    sizes: ["XS", "S", "M", "L"],
    color: "ivory",
    colorName: "Classic Ivory",
    imageUrl: "https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg",
    description:
      "Fluid Italian mulberry satin bias-cut dress layered beneath a tailored double-faced camel coat.",
  },
  "RL-W02": {
    id: "RL-W02",
    brand: "KHAITE Collection",
    name: "Cream Cashmere Wrap Coat",
    priceUsd: 2290,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L"],
    color: "ivory",
    colorName: "Alabaster Cream",
    imageUrl: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
    description:
      "Spun from pure brushed cashmere with wide notch lapels and a self-tie waist belt.",
  },
  "RL-W03": {
    id: "RL-W03",
    brand: "KHAITE Atelier",
    name: "Charcoal Tailored Coat & Ivory Dress",
    priceUsd: 895,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L"],
    color: "charcoal",
    colorName: "Charcoal",
    imageUrl: "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg",
    description:
      "Structured worsted wool overcoat paired with a belted ivory midi dress for effortless day-to-evening dressing.",
  },
  "RL-W04": {
    id: "RL-W04",
    brand: "KHAITE Studio",
    name: "Black Silk Evening Dress & Trench",
    priceUsd: 640,
    category: "Eveningwear",
    sizes: ["XS", "S", "M", "L"],
    color: "rl-navy",
    colorName: "Obsidian & Camel",
    imageUrl: "https://i.pinimg.com/736x/cc/99/d3/cc99d3e4e42f3b70782904474013f7d3.jpg",
    description:
      "Draped silk georgette evening silhouette finished with a belted water-repellent gabardine trench.",
  },
  "RL-W05": {
    id: "RL-W05",
    brand: "KHAITE Collection",
    name: "Midnight Navy Column Gown",
    priceUsd: 1850,
    category: "Dresses & Jumpsuits",
    sizes: ["XXS", "XS", "S", "M", "L"],
    color: "navy",
    colorName: "Midnight Navy",
    imageUrl: "https://i.pinimg.com/736x/e2/2b/6e/e22b6e943c33f5502224d537a8620470.jpg",
    description: "Sculpted floor-length navy crepe column gown paired with a relaxed camel overcoat.",
  },
  "RL-W06": {
    id: "RL-W06",
    brand: "KHAITE Atelier",
    name: "Alabaster Draped Gown & Winter Coat",
    priceUsd: 1620,
    category: "Dresses & Jumpsuits",
    sizes: ["XS", "S", "M", "L"],
    color: "white",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/1a/4b/76/1a4b76e8dd9b33f18cfe0c429994f89a.jpg",
    description: "Luminous winter white evening dress with asymmetrical waist pleating and structured wool coat.",
  },
  "RL-W07": {
    id: "RL-W07",
    brand: "KHAITE Studio",
    name: "Heritage Belted Camel Trench Coat",
    priceUsd: 1380,
    category: "Jackets & Coats",
    sizes: ["XS", "S", "M", "L"],
    color: "camel",
    colorName: "Warm Camel",
    imageUrl: "https://i.pinimg.com/736x/98/dd/32/98dd32525945d92ef04a9da5840307e0.jpg",
    description: "Classic storm-flap gabardine trench coat in warm camel with tortoiseshell hardware.",
  },
  "RL-W08": {
    id: "RL-W08",
    brand: "KHAITE Atelier",
    name: "Sandstone Belted Wool Overcoat",
    priceUsd: 1540,
    category: "Jackets & Coats",
    sizes: ["XS", "S", "M", "L"],
    color: "sand",
    colorName: "Sandstone",
    imageUrl: "https://i.pinimg.com/736x/fd/dd/3f/fddd3ff7ab2e8bfa9034795991d185d9.jpg",
    description: "Relaxed-shoulder sandstone wool coat cinched cleanly at the waist with a tonal belt.",
  },
  "RL-W09": {
    id: "RL-W09",
    brand: "KHAITE Essentials",
    name: "Oatmeal Cable-Knit Cashmere Jumper",
    priceUsd: 780,
    category: "Jumpers & Cardigans",
    sizes: ["XXS", "XS", "S", "M", "L"],
    color: "oatmeal",
    colorName: "Oatmeal",
    imageUrl: "https://i.pinimg.com/736x/15/46/74/154674843b3f8a567b3651ccf90ff021.jpg",
    description: "Plush 4-ply cable-knit cashmere sweater with ribbed mock neck and relaxed drape.",
  },
  "RL-W10": {
    id: "RL-W10",
    brand: "KHAITE Collection",
    name: "Ivory Ribbed Merino Cardigan",
    priceUsd: 620,
    category: "Jumpers & Cardigans",
    sizes: ["XS", "S", "M", "L"],
    color: "ivory",
    colorName: "Ivory",
    imageUrl: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
    description: "Fine-gauge merino wool cardigan with sculpted tortoiseshell buttons and elongated cuffs.",
  },
  "RL-W11": {
    id: "RL-W11",
    brand: "KHAITE Studio",
    name: "City Tailored Blazer & Silk Shirt",
    priceUsd: 940,
    category: "Shirts & Blouses",
    sizes: ["XS", "S", "M", "L"],
    color: "black",
    colorName: "Obsidian",
    imageUrl: "https://i.pinimg.com/736x/4b/1a/9d/4b1a9dde7fd33610384d8dddde1b23e2.jpg",
    description: "Crisp silk crepe de chine blouse styled under a single-breasted city coat.",
  },
  "RL-W12": {
    id: "RL-W12",
    brand: "KHAITE Atelier",
    name: "High-Waist Pleated Wool Trousers",
    priceUsd: 590,
    category: "Trousers",
    sizes: ["XS", "S", "M", "L"],
    color: "charcoal",
    colorName: "Charcoal",
    imageUrl: "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg",
    description: "Wide-leg tailored trousers in fluid Italian wool flannel with crisp front pleats.",
  },
  "RL-W13": {
    id: "RL-W13",
    brand: "KHAITE Collection",
    name: "Espresso Bridle Leather Structured Tote",
    priceUsd: 1680,
    category: "Bags",
    sizes: ["One Size"],
    color: "espresso",
    colorName: "Espresso",
    imageUrl: "https://i.pinimg.com/736x/aa/26/cb/aa26cb62189fb5a05b64543e18188e12.jpg",
    description: "Hand-stitched Italian calfskin tote with brass hardware and suede-lined interior.",
  },
  "RL-W14": {
    id: "RL-W14",
    brand: "KHAITE Collection",
    name: "Freshwater Pearl & Silk Scarf Set",
    priceUsd: 490,
    category: "Accessories",
    sizes: ["One Size"],
    color: "cream",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/f6/7e/c2/f67ec2b88b95fcce9da34ed50e2cca24.jpg",
    description: "Lustrous baroque freshwater pearl strand paired with a hand-rolled Italian silk scarf.",
  },
  "RL-W15": {
    id: "RL-W15",
    brand: "KHAITE Atelier",
    name: "Pointed-Toe Black Suede Pumps",
    priceUsd: 720,
    category: "Shoes",
    sizes: ["36", "37", "38", "39", "40"],
    color: "black",
    colorName: "Black Suede",
    imageUrl: "https://i.pinimg.com/736x/a6/8e/46/a68e46d0d90100bbe8b57e47529d214d.jpg",
    description: "Sculpted 75mm stiletto pumps crafted in velvety Italian kid suede.",
  },
  "RL-K01": {
    id: "RL-K01",
    brand: "KHAITE Kids",
    name: "Girls Ivory Cable-Knit Cardigan & Skirt Set",
    priceUsd: 240,
    category: "Girls",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    color: "ivory",
    colorName: "Ivory",
    imageUrl: "https://i.pinimg.com/736x/fa/87/a4/fa87a4dbb9be017dc9af7b141f52eeee.jpg",
    description: "Soft combed cotton-cashmere cardigan and pleated skirt crafted for holiday gatherings.",
  },
  "RL-K02": {
    id: "RL-K02",
    brand: "KHAITE Baby",
    name: "Newborn Cashmere Blanket & Bonnet Gift Box",
    priceUsd: 295,
    category: "Baby Girl",
    sizes: ["0-3M", "3-6M", "6-12M"],
    color: "ivory",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/b6/9d/6a/b69d6a39070e326ea6d60300f6cfdcf9.jpg",
    description: "Ultra-soft heirloom knit blanket and matching bonnet presented in a ribboned gift box.",
  },
  "RL-K03": {
    id: "RL-K03",
    brand: "KHAITE Kids",
    name: "Girls Ribbed Merino Knit Dress",
    priceUsd: 265,
    category: "Girls",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    color: "ivory",
    colorName: "Cream",
    imageUrl: "https://i.pinimg.com/736x/5b/c8/b4/5bc8b41cde75cc55105ed0fd49bb7f13.jpg",
    description: "Fine-gauge merino wool flared dress with softly pleated skirt and ribbed collar.",
  },
  "RL-K04": {
    id: "RL-K04",
    brand: "KHAITE Kids",
    name: "Boys Heritage Double-Breasted Wool Coat",
    priceUsd: 340,
    category: "Boys",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    color: "navy",
    colorName: "Navy",
    imageUrl: "https://i.pinimg.com/736x/34/f5/01/34f501e0f01154549f6df84cae0ebe9b.jpg",
    description: "Tailored navy Melton wool overcoat with classic horn buttons and satin lining.",
  },
  "RL-K05": {
    id: "RL-K05",
    brand: "KHAITE Kids",
    name: "Boys Oatmeal Cashmere Crewneck Sweater",
    priceUsd: 220,
    category: "Boys",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    color: "oatmeal",
    colorName: "Oatmeal",
    imageUrl: "https://i.pinimg.com/736x/77/27/4a/77274a778cf8c5131581001058efaa53.jpg",
    description: "Lightweight brushed cashmere pullover finished with saddle shoulders and ribbed trim.",
  },
  "RL-K06": {
    id: "RL-K06",
    brand: "KHAITE Baby",
    name: "Baby Cream Knit Romper, Hat & Booties Set",
    priceUsd: 195,
    category: "Baby Boy",
    sizes: ["0-3M", "3-6M", "6-12M"],
    color: "ivory",
    colorName: "Cream",
    imageUrl: "https://i.pinimg.com/736x/5b/a8/ff/5ba8ffabdc05a587f095433f282c9543.jpg",
    description: "Four-piece organic cotton knit layette set including cardigan, footed leggings, beanie, and booties.",
  },
  "RL-H01": {
    id: "RL-H01",
    brand: "KHAITE Home",
    name: "Herringbone Cashmere Throw & Linen Bedding",
    priceUsd: 680,
    category: "Bedding",
    sizes: ["Queen", "King", "140 x 200 cm"],
    color: "cream",
    colorName: "Oatmeal",
    imageUrl: "https://i.pinimg.com/736x/6e/d0/08/6ed008c811e7112ed1786d9bc5c18949.jpg",
    description: "Lofty Italian-woven herringbone cashmere throw layered over stonewashed Belgian linen sheets.",
  },
  "RL-H02": {
    id: "RL-H02",
    brand: "KHAITE Home",
    name: "Porcelain Espresso & Café Set",
    priceUsd: 310,
    category: "Dining",
    sizes: ["Set of 4"],
    color: "white",
    colorName: "Bone China",
    imageUrl: "https://i.pinimg.com/736x/dc/b6/37/dcb63764bf0cf198eae4cdb89b201bf7.jpg",
    description: "Fine bone china espresso cups, saucers, and dinner plates rimmed in 24k brushed gold.",
  },
  "RL-H03": {
    id: "RL-H03",
    brand: "KHAITE Home",
    name: "Travertine Tray & Ambergris Scented Candle",
    priceUsd: 245,
    category: "Décor",
    sizes: ["One Size"],
    color: "cream",
    colorName: "Travertine",
    imageUrl: "https://i.pinimg.com/736x/ad/3d/f8/ad3df87424088077ea3cf84f7bb53eba.jpg",
    description: "Honed Roman travertine catchall tray paired with a hand-poured beeswax and cedarwood candle.",
  },
  "RL-H04": {
    id: "RL-H04",
    brand: "KHAITE Home",
    name: "Combed Turkish Cotton Bath & Linen Robe Set",
    priceUsd: 390,
    category: "Bath",
    sizes: ["Set of 4"],
    color: "white",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/65/69/08/656908cc3da79a6f39b76041fb0d8aca.jpg",
    description: "Plush 700gsm Aegean cotton bath sheets paired with a breathable waffle-weave robe.",
  },
  "RL-G01": {
    id: "RL-G01",
    brand: "KHAITE Gifts",
    name: "Winter Cashmere & Silk Gift Trunk",
    priceUsd: 1150,
    category: "For Her",
    sizes: ["XS", "S", "M", "L"],
    color: "cream",
    colorName: "Camel & Cream",
    imageUrl: "https://i.pinimg.com/736x/2f/cf/73/2fcf735d75eb34085f62b27f76272f5a.jpg",
    description: "Curated holiday pairing of our brushed cashmere wrap and Italian silk sleep mask in a ribboned trunk.",
  },
  "RL-G02": {
    id: "RL-G02",
    brand: "KHAITE Gifts",
    name: "Freshwater Pearl & Silk Scarf Gift Set",
    priceUsd: 490,
    category: "For Her",
    sizes: ["One Size"],
    color: "cream",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/f6/7e/c2/f67ec2b88b95fcce9da34ed50e2cca24.jpg",
    description: "Lustrous baroque pearl strand and printed mulberry silk twill scarf packaged for gifting.",
  },
  "RL-G03": {
    id: "RL-G03",
    brand: "KHAITE Baby",
    name: "Newborn Heirloom Cashmere Gift Box",
    priceUsd: 295,
    category: "For Baby",
    sizes: ["0-3M", "3-6M"],
    color: "white",
    colorName: "Alabaster",
    imageUrl: "https://i.pinimg.com/736x/b6/9d/6a/b69d6a39070e326ea6d60300f6cfdcf9.jpg",
    description: "Keepsake newborn cashmere blanket and knit bonnet tied with grosgrain ribbon.",
  },
  "RL-G04": {
    id: "RL-G04",
    brand: "KHAITE Home",
    name: "Housewarming Travertine & Candle Gift Set",
    priceUsd: 245,
    category: "For The Home",
    sizes: ["One Size"],
    color: "cream",
    colorName: "Travertine",
    imageUrl: "https://i.pinimg.com/736x/ad/3d/f8/ad3df87424088077ea3cf84f7bb53eba.jpg",
    description: "Sculptural travertine tray and signature cedarwood candle boxed for effortless hosting gifts.",
  },
};

const USD_TO_INR = 84.5;

function formatInr(usd) {
  const inr = Math.round((usd * USD_TO_INR) / 100) * 100;
  return "\u20B9" + inr.toLocaleString("en-IN");
}

function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}

module.exports = async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
  const pathname = reqUrl.pathname;

  if (req.method === "POST" && pathname === "/api/globale/convert-prices") {
    try {
      const payload = await readJsonBody(req);
      const converted = {};
      for (const [key, entry] of Object.entries(payload)) {
        const numeric = parseFloat(entry && entry.originalPrice);
        if (!Number.isNaN(numeric)) {
          converted[key] = formatInr(numeric);
        }
      }
      return sendJson(res, 200, converted);
    } catch {
      return sendJson(res, 400, { error: "Invalid price conversion payload" });
    }
  }

  if (req.method === "GET" && pathname === "/api/quickshop") {
    const pid = reqUrl.searchParams.get("pid") || "RL-W01";
    const product = PRODUCTS[pid];
    if (!product) return sendJson(res, 404, { error: "Product not found" });
    return sendJson(res, 200, {
      ...product,
      formattedInr: formatInr(product.priceUsd),
    });
  }

  if (req.method === "GET" && pathname === "/api/wishlist/show") {
    const wishlistItems = [PRODUCTS["RL-W02"], PRODUCTS["RL-W04"]];
    return sendJson(res, 200, {
      forYouHP: reqUrl.searchParams.get("forYouHP") === "true",
      items: wishlistItems.map((p) => ({
        ...p,
        formattedInr: formatInr(p.priceUsd),
      })),
    });
  }

  if (req.method === "POST" && pathname === "/api/aep/collect") {
    try {
      const body = await readJsonBody(req);
      return sendJson(res, 202, {
        status: "accepted",
        event: body && body.event ? body.event : null,
      });
    } catch {
      return sendJson(res, 400, { error: "Invalid telemetry payload" });
    }
  }

  return sendJson(res, 404, { error: "Not Found" });
};
