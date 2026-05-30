import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Categories
  const category1 = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Gadgets, phones, laptops, and more',
    },
  });

  const category2 = await prisma.category.create({
    data: {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing, shoes, and accessories',
    },
  });

  // Create Products
  await prisma.product.create({
    data: {
      title: 'Smartphone X Pro',
      slug: 'smartphone-x-pro',
      description: 'The latest high-end smartphone with a stunning display.',
      price: 999.99,
      originalPrice: 1099.99,
      stock: 50,
      images: ['https://via.placeholder.com/400'],
      categoryId: category1.id,
      rating: 4.5,
      numReviews: 12,
    },
  });

  await prisma.product.create({
    data: {
      title: 'Wireless Noise-Canceling Headphones',
      slug: 'wireless-headphones',
      description: 'Immersive sound with industry-leading noise cancellation.',
      price: 249.99,
      originalPrice: 299.99,
      stock: 100,
      images: ['https://via.placeholder.com/400'],
      categoryId: category1.id,
      rating: 4.8,
      numReviews: 45,
    },
  });

  await prisma.product.create({
    data: {
      title: 'Classic Denim Jacket',
      slug: 'classic-denim-jacket',
      description: 'A timeless denim jacket that fits any casual style.',
      price: 59.99,
      stock: 200,
      images: ['https://via.placeholder.com/400'],
      categoryId: category2.id,
      rating: 4.2,
      numReviews: 8,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
