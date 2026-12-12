import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import BlogList from "./_components/blog-list";
import CollectionPageSchema from '@/components/seo/CollectionPageSchema';

export const revalidate = 60;

export const metadata: Metadata = {
    title: {
        absolute: 'Blog - 3D Printing Guides, Tutorials & Industry Insights | Scribbl3D',
    },
    description:
        'Explore expert guides, tutorials, and insights on 3D printing. Learn about filaments, printers, techniques, and industry trends from Scribbl3D.',
    keywords: [
        '3D printing blog',
        '3D printing tutorials',
        '3D printing guides',
        'filament guides',
        'printer reviews',
        '3D printing tips',
        'additive manufacturing',
        'Scribbl3D blog'
    ],
    alternates: { canonical: 'https://www.scribbl3d.com/blog' },
    openGraph: {
        title: 'Blog - 3D Printing Guides & Tutorials | Scribbl3D',
        description:
            'Expert guides, tutorials, and insights on 3D printing. Learn about filaments, printers, and techniques.',
        url: 'https://www.scribbl3d.com/blog',
        type: 'website',
        locale: 'en_IN',
        siteName: 'Scribbl3D',
        images: [{
            url: 'https://www.scribbl3d.com/og-image.png',
            width: 1200,
            height: 630,
            alt: 'Scribbl3D Blog - 3D Printing Guides & Tutorials'
        }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Blog - 3D Printing Guides & Tutorials | Scribbl3D',
        description: 'Expert guides and tutorials on 3D printing, filaments, printers, and techniques.',
        images: ['https://www.scribbl3d.com/og-image.png'],
    },
};

export default async function BlogPage() {
    // Same records as /api/blogs (minus the article body), rendered on the server
    const publishedBlogs = await prisma.blog.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            slug: true,
            title: true,
            description: true,
            keywords: true,
            createdAt: true,
            publishedAt: true,
            thumbnailImage: true,
            heroImage: true,
            published: true,
            featured: true,
        },
    });
    return (
        <>
            <CollectionPageSchema
                name="Blog - 3D Printing Guides & Tutorials"
                description="Explore expert guides, tutorials, and insights on 3D printing from Scribbl3D"
                url="https://www.scribbl3d.com/blog"
                numberOfItems={publishedBlogs.length}
                items={publishedBlogs.map((b) => ({
                    name: b.title,
                    url: `https://www.scribbl3d.com/blog/${b.slug || b.id}`,
                }))}
            />
            <div className="container mx-auto px-4 py-8 pt-[100px]">
                <BlogList initialBlogs={JSON.parse(JSON.stringify(publishedBlogs))} />
                {/* Server-rendered index so crawlers can reach every post beyond "Load more" */}
                {publishedBlogs.length > 0 && (
                    <nav aria-labelledby="all-articles-heading" className="mt-12 border-t border-[#E8E3D9] pt-8">
                        <h2 id="all-articles-heading" className="mb-4 text-lg font-semibold text-gray-900">
                            All articles
                        </h2>
                        <ul className="grid gap-2 sm:grid-cols-2">
                            {publishedBlogs.map((b) => (
                                <li key={b.id}>
                                    <Link
                                        href={`/blog/${b.slug || b.id}`}
                                        className="text-sm text-gray-700 hover:text-blue-700 hover:underline focus-visible:underline"
                                    >
                                        {b.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </>
    );
}
