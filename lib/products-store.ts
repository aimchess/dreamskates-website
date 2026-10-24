import fs from "fs";
import path from "path";
import { Product } from "@/lib/types/product";
import { prisma } from "@/lib/prisma";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const INITIAL_PRODUCTS_FILE = path.join(DATA_DIR, "initial-products.json");

// Check if valid Neon PostgreSQL connection is present
function hasValidDbUrl(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(
    url &&
    !url.includes("placeholder") &&
    !url.includes("npg_placeholder") &&
    url.startsWith("postgresql://")
  );
}

function ensureLocalFileExists(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(PRODUCTS_FILE)) {
      if (fs.existsSync(INITIAL_PRODUCTS_FILE)) {
        const initialData = fs.readFileSync(INITIAL_PRODUCTS_FILE, "utf-8");
        fs.writeFileSync(PRODUCTS_FILE, initialData, "utf-8");
      } else {
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify([], null, 2), "utf-8");
      }
    }
  } catch (err) {
    console.error("Error ensuring local products file exists:", err);
  }
}

// Convert Prisma DB product to interface
function formatPrismaProduct(item: any): Product {
  return {
    id: item.id,
    name: item.name,
    slug: item.slug,
    category: item.category as any,
    price: item.price,
    originalPrice: item.originalPrice ?? undefined,
    rating: item.rating,
    reviewCount: item.reviewCount,
    image: item.image,
    badge: (item.badge as any) ?? undefined,
    inStock: item.inStock,
    stock: item.stock,
    description: item.description,
    features: Array.isArray(item.features) ? item.features : [],
    sizes: Array.isArray(item.sizes) ? item.sizes : [],
    colors: Array.isArray(item.colors) ? item.colors : undefined,
    specs: item.specs ? (typeof item.specs === "object" ? item.specs : JSON.parse(item.specs)) : undefined,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : undefined,
    updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : undefined,
  };
}

export async function getProducts(): Promise<Product[]> {
  if (hasValidDbUrl()) {
    try {
      const items = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
      });
      if (items && items.length > 0) {
        return items.map(formatPrismaProduct);
      }
    } catch (err) {
      console.warn("Neon PostgreSQL fetch failed, falling back to local store:", err);
    }
  }

  // Fallback to local JSON persistence
  try {
    ensureLocalFileExists();
    const rawData = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    return JSON.parse(rawData);
  } catch (err) {
    console.error("Error reading local products:", err);
    return [];
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  if (hasValidDbUrl()) {
    try {
      const item = await prisma.product.findFirst({
        where: {
          OR: [{ id }, { slug: id }],
        },
      });
      if (item) return formatPrismaProduct(item);
    } catch (err) {
      console.warn("Neon PostgreSQL query failed, using local fallback:", err);
    }
  }

  const products = await getProducts();
  return products.find((p) => p.id === id || p.slug === id) || null;
}

export async function createProduct(
  productData: Omit<Product, "id"> & { id?: string }
): Promise<Product> {
  const id = productData.id || `ds-prod-${Date.now()}`;
  const slug =
    productData.slug ||
    productData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

  const newProduct: Product = {
    ...productData,
    id,
    slug,
    rating: productData.rating || 5.0,
    reviewCount: productData.reviewCount || 1,
    inStock: (productData.stock ?? 10) > 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (hasValidDbUrl()) {
    try {
      const created = await prisma.product.create({
        data: {
          id: newProduct.id,
          name: newProduct.name,
          slug: newProduct.slug,
          category: newProduct.category,
          price: newProduct.price,
          originalPrice: newProduct.originalPrice,
          rating: newProduct.rating,
          reviewCount: newProduct.reviewCount,
          image: newProduct.image,
          badge: newProduct.badge,
          inStock: newProduct.inStock,
          stock: newProduct.stock,
          description: newProduct.description,
          features: newProduct.features,
          sizes: newProduct.sizes,
          colors: newProduct.colors || [],
          specs: newProduct.specs || {},
        },
      });
      return formatPrismaProduct(created);
    } catch (err) {
      console.warn("Prisma create failed, saving to local store:", err);
    }
  }

  // Local JSON fallback
  ensureLocalFileExists();
  const products = await getProducts();
  products.unshift(newProduct);
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  return newProduct;
}

export async function updateProduct(
  id: string,
  updates: Partial<Product>
): Promise<Product | null> {
  if (hasValidDbUrl()) {
    try {
      const updated = await prisma.product.update({
        where: { id },
        data: {
          ...(updates.name && { name: updates.name }),
          ...(updates.category && { category: updates.category }),
          ...(updates.price !== undefined && { price: updates.price }),
          ...(updates.originalPrice !== undefined && { originalPrice: updates.originalPrice }),
          ...(updates.image && { image: updates.image }),
          ...(updates.badge !== undefined && { badge: updates.badge }),
          ...(updates.stock !== undefined && { 
            stock: updates.stock,
            inStock: updates.stock > 0 
          }),
          ...(updates.description && { description: updates.description }),
          ...(updates.features && { features: updates.features }),
          ...(updates.sizes && { sizes: updates.sizes }),
          ...(updates.colors && { colors: updates.colors }),
          ...(updates.specs && { specs: updates.specs }),
        },
      });
      return formatPrismaProduct(updated);
    } catch (err) {
      console.warn("Prisma update failed, falling back to local file:", err);
    }
  }

  // Local JSON fallback
  ensureLocalFileExists();
  const products = await getProducts();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return null;
  }

  const updated: Product = {
    ...products[index],
    ...updates,
    id: products[index].id,
    inStock: (updates.stock !== undefined ? updates.stock : products[index].stock) > 0,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updated;
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (hasValidDbUrl()) {
    try {
      await prisma.product.delete({
        where: { id },
      });
      return true;
    } catch (err) {
      console.warn("Prisma delete failed, using local file:", err);
    }
  }

  ensureLocalFileExists();
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== id);

  if (filtered.length === products.length) {
    return false;
  }

  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}

export async function resetProducts(): Promise<Product[]> {
  ensureLocalFileExists();
  let defaultItems: Product[] = [];
  if (fs.existsSync(INITIAL_PRODUCTS_FILE)) {
    const initialData = fs.readFileSync(INITIAL_PRODUCTS_FILE, "utf-8");
    defaultItems = JSON.parse(initialData);
  }

  // If Neon DB has connection, sync to database
  if (hasValidDbUrl()) {
    try {
      await prisma.product.deleteMany({});
      for (const item of defaultItems) {
        await prisma.product.create({
          data: {
            id: item.id,
            name: item.name,
            slug: item.slug,
            category: item.category,
            price: item.price,
            originalPrice: item.originalPrice,
            rating: item.rating,
            reviewCount: item.reviewCount,
            image: item.image,
            badge: item.badge,
            inStock: item.inStock,
            stock: item.stock,
            description: item.description,
            features: item.features,
            sizes: item.sizes,
            colors: item.colors || [],
            specs: item.specs || {},
          },
        });
      }
    } catch (err) {
      console.warn("Prisma reset seed failed:", err);
    }
  }

  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(defaultItems, null, 2), "utf-8");
  return defaultItems;
}
