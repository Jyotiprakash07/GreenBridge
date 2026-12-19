import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductCard from '@/components/product-card';
import ProductFilters from '@/components/product-filters';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our curated collection of sustainable, eco-friendly products.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; eco?: string }>;
}) {
  const { category, eco } = await searchParams;

  const filtered = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!eco || (p.ecoAttributes as string[]).includes(eco))
  );

  return (
    <div className="container max-w-7xl py-8 sm:py-12 px-4">
      <h1 className="font-headline text-3xl font-bold sm:text-4xl">All Products</h1>
      <p className="mt-2 text-muted-foreground">Eco-friendly essentials for a greener lifestyle.</p>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <Suspense fallback={null}>
            <ProductFilters />
          </Suspense>
        </aside>
        <div className="lg:col-span-3">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No products match the selected filters.</p>
          )}
        </div>
      </div>
    </div>
  );
}
