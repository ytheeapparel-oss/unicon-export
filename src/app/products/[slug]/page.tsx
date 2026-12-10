import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { CategoryDetailView } from "@/components/products/CategoryDetailView";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const productSlugs = PRODUCTS.map((p) => ({ slug: p.slug }));
  const categorySlugs = PRODUCT_CATEGORIES.map((c) => ({ slug: c.slug }));
  return [...productSlugs, ...categorySlugs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug;

  // 1. Check if slug matches a Category
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  if (category) {
    const title = category.metaTitle || `${category.name} — Custom OEM & Private Label Manufacturing`;
    const description =
      category.metaDescription ||
      `${category.description} HS Code ${category.hsCode}. MOQ: ${category.moqSummary}. Sampling: ${category.samplingTimeline}.`;
    const url = `https://www.uniconleather.com/products/${category.slug}`;

    const imageUrl = category.image.startsWith("http")
      ? category.image
      : `https://www.uniconleather.com${category.image}`;

    return {
      title,
      description,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title: `${title} | UNICON LEATHER`,
        description,
        url,
        type: "website",
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: `${category.name} Manufacturer`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} | UNICON LEATHER`,
        description,
        images: [imageUrl],
      },
    };
  }

  // 2. Check if slug matches a Product
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (product) {
    const sourcingMeta: Record<string, { title: string; description: string }> = {
      "amber-pull-up-leather-tote": {
        title: "Leather Shopper Tote Manufacturer | Private Label",
        description: `Custom full-grain pull-up leather shopper tote made in India. MOQ: ${product.moq}. Choose hide finish, debossed logo & packaging. Request a sample quote.`,
      },
      "republic-compass-leather-passport-case": {
        title: "Leather Passport Wallet Manufacturer | Custom Logo",
        description: `Custom RFID leather passport case and travel organizer made in India. MOQ: ${product.moq}. Choose leather, custom logo & gift box. Request an export quote.`,
      },
      "artisan-compass-leather-wallets": {
        title: "Leather Pocket Wallet Manufacturer | Private Label",
        description: `Custom bifold & pocket leather wallets made in India. MOQ: ${product.moq}. Select full-grain leather, RFID lining, logo & packaging. Request a sample quote.`,
      },
      "vintage-heritage-leather-weekender-duffel": {
        title: "Leather Weekender Bag Manufacturer | OEM",
        description: `Custom full-grain leather weekender duffel bag made in India. MOQ: ${product.moq}. Choose tannage, solid brass hardware & private-label branding.`,
      },
      "soho-executive-leather-briefcase": {
        title: "Leather Briefcase Manufacturer | Private Label",
        description: `Custom executive leather laptop briefcase made in India. MOQ: ${product.moq}. Choose calfskin grain, brass hardware & custom branding. Request an OEM quote.`,
      },
    };
    const title = sourcingMeta[product.slug]?.title || `${product.name} | Custom Manufacturer & Wholesale`;
    const description =
      sourcingMeta[product.slug]?.description ||
      `${product.shortDescription} MOQ: ${product.moq}. LWG partner tannery hides, EU REACH & CA Prop 65 testable.`;
    const url = `https://www.uniconleather.com/products/${product.slug}`;
    const imageUrl = product.images[0].startsWith("http")
      ? product.images[0]
      : `https://www.uniconleather.com${product.images[0]}`;

    return {
      title,
      description,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title: `${title} | UNICON LEATHER`,
        description,
        url,
        type: "website",
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: product.name,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} | UNICON LEATHER`,
        description,
        images: [imageUrl],
      },
    };
  }

  return {
    title: "Product Not Found",
  };
}

export default function ProductOrCategoryPage({ params }: PageProps) {
  const slug = params.slug;

  // 1. Check Category match
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  if (category) {
    const matchingProducts = PRODUCTS.filter(
      (p) =>
        p.categorySlug === category.slug ||
        p.category === category.name ||
        (p.secondaryCategorySlugs && p.secondaryCategorySlugs.includes(category.slug))
    );
    return <CategoryDetailView category={category} products={matchingProducts} />;
  }

  // 2. Check Product match
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (product) {
    return <ProductDetailClient product={product} />;
  }

  notFound();
}
