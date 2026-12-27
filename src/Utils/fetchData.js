const DB = `${import.meta.env.BASE_URL}db.json`;

let cache = null;
const loadDB = async () => {
  if (!cache) {
    const res = await fetch(DB);
    cache = await res.json();
  }
  return cache;
};

// Minimal json-server compatible static backend:
// products, products/{id}, products?category=X
const fetchData = async (url, options = {}) => {
  try {
    const db = await loadDB();
    const [path, query] = url.split("?");
    if (path === "categories") return db.categories;
    if (path === "products") {
      let items = db.products;
      if (query) {
        const params = new URLSearchParams(query);
        const cat = params.get("category");
        if (cat) items = items.filter((p) => p.category === cat);
      }
      return items;
    }
    const m = path.match(/^products\/(.+)$/);
    if (m) return db.products.find((p) => String(p.id) === m[1]);
    return null;
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export default fetchData;
