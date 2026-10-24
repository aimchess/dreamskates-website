const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");

const prisma = new PrismaClient();

async function main() {
  console.log("Starting Neon PostgreSQL database seed for DreamSkates...");

  const dataPath = path.join(__dirname, "../data/initial-products.json");
  const rawData = fs.readFileSync(dataPath, "utf-8");
  const products = JSON.parse(rawData);

  console.log(`Found ${products.length} products to seed.`);

  // Clear existing products
  await prisma.product.deleteMany({});

  for (const item of products) {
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
    console.log(`✓ Seeded: ${item.name}`);
  }

  console.log("✓ Neon PostgreSQL database seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
