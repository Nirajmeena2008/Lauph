const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 4173;
const PUBLIC_DIR = path.join(__dirname, "public");

const STATIC_SITE_PREFIX =
  "/on/demandware.static/Sites-RalphLauren_Global-Site/-/en_IN/v1796973407076";
const STATIC_LIB_PREFIX =
  "/on/demandware.static/-/Library-Sites-RalphLauren_EU_Library/en_IN/v1796973407076";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

const PRODUCTS = {
  "RL-W01": {
    id: "RL-W01",
    brand: "Ralph Lauren Collection",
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
    brand: "Ralph Lauren Collection",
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
    brand: "Polo Ralph Lauren",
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
    brand: "Lauren Ralph Lauren",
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
};

const USD_TO_INR = 84.5;

function formatInr(usd) {
  const inr = Math.round((usd * USD_TO_INR) / 100) * 100;
  return "\u20B9" + inr.toLocaleString("en-IN");
}

function readJsonBody(req) {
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

function serveFile(res, filePath) {
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(resolved, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(resolved);
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
  const pathname = reqUrl.pathname;

  // Storefront entrypoints
  if (req.method === "GET" && (pathname === "/" || pathname === "/in/en")) {
    return serveFile(res, path.join(PUBLIC_DIR, "index.html"));
  }

  // SFCC-style versioned static asset routes
  if (req.method === "GET" && pathname.startsWith(STATIC_SITE_PREFIX)) {
    const rel = pathname.slice(STATIC_SITE_PREFIX.length);
    return serveFile(res, path.join(PUBLIC_DIR, rel));
  }
  if (req.method === "GET" && pathname.startsWith(STATIC_LIB_PREFIX)) {
    const rel = pathname.slice(STATIC_LIB_PREFIX.length);
    return serveFile(res, path.join(PUBLIC_DIR, rel));
  }

  // Global-e Price Conversion endpoint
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

  // Quickshop product detail endpoint
  if (req.method === "GET" && pathname === "/api/quickshop") {
    const pid = reqUrl.searchParams.get("pid") || "RL-W01";
    const product = PRODUCTS[pid];
    if (!product) return sendJson(res, 404, { error: "Product not found" });
    return sendJson(res, 200, {
      ...product,
      formattedInr: formatInr(product.priceUsd),
    });
  }

  // SFCC Wishlist fragment endpoint (for "For You" Wishlist tab)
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

  // AEP Data Collection beacon endpoint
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

  // Fallback for direct public assets
  if (req.method === "GET") {
    return serveFile(res, path.join(PUBLIC_DIR, pathname));
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Ralph Lauren Global (en_IN) rebuild listening on http://127.0.0.1:${PORT}/in/en?ab=Geo_iINrUS_dEU&locale=en_IN`);
});
