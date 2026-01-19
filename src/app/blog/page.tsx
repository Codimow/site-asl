import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AsciiDivider } from "@/components/ui/ascii-art";

interface BlogPost {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    tag: string;
    readTime: string;
    image: string;
}

const posts: BlogPost[] = [
    {
        slug: "announcing-astral-v0-1-0",
        title: "Announcing Astral v0.1.0-alpha",
        date: "January 15, 2025",
        excerpt: "We are thrilled to release the first alpha version of Astral. Built for speed and simplicity, it marks a new era for version control.",
        tag: "Release",
        readTime: "5 min",
        image: "/assets/blog-release.png"
    },
    {
        slug: "why-we-chose-blake3",
        title: "Why We Chose Blake3 Over SHA-256",
        date: "December 20, 2024",
        excerpt: "Performance matters. In this post, we dive deep into the cryptographic benchmarks and why Blake3 is the perfect fit for a modern VCS.",
        tag: "Engineering",
        readTime: "8 min",
        image: "/assets/blake3-hashing.png"
    },
    {
        slug: "stack-based-workflow",
        title: "Embracing the Stack-Based Workflow",
        date: "November 10, 2024",
        excerpt: "Dependent changes are common. Learn how Astral's stack primitives make managing patches easier than ever.",
        tag: "Tutorial",
        readTime: "10 min",
        image: "/assets/stack-concept.png"
    }
];

export default function BlogPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-16">
                <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest mb-4">
                    ┌─────────────────────────────────────────────────────┐
                </div>
                <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">Blog</h1>
                <p className="text-neutral-500 font-mono text-sm max-w-xl">
                    News, engineering deep dives, and tutorials from the Astral team.
                    Subscribe to stay updated.
                </p>
                <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest mt-4">
                    └─────────────────────────────────────────────────────┘
                </div>
            </div>

            {/* Featured Post */}
            <div className="mb-16">
                <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest mb-4">
                    ◇ Featured
                </div>
                <Link href={`/blog/${posts[0].slug}`} className="group block">
                    <article className="relative overflow-hidden border border-neutral-900 hover:border-neutral-700 transition-all duration-300">
                        <div className="relative h-64 md:h-80">
                            <img
                                src={posts[0].image}
                                alt={posts[0].title}
                                className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                        </div>
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider mb-4">
                                <span className="text-white bg-neutral-900 px-3 py-1.5 border border-neutral-800">
                                    {posts[0].tag}
                                </span>
                                <span className="text-neutral-600">{posts[0].date}</span>
                                <span className="text-neutral-700">│</span>
                                <span className="text-neutral-600">{posts[0].readTime} read</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight group-hover:text-neutral-300 transition-colors">
                                {posts[0].title}
                            </h2>
                            <p className="text-neutral-500 max-w-2xl mb-4">
                                {posts[0].excerpt}
                            </p>
                            <div className="flex items-center text-sm font-mono text-neutral-600 group-hover:text-white transition-colors uppercase tracking-wider">
                                Read Article
                                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                            </div>
                        </div>
                    </article>
                </Link>
            </div>

            <div className="mb-8">
                <AsciiDivider variant="line" />
            </div>

            {/* Other Posts Grid */}
            <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest mb-6">
                ◇ All Posts
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                {posts.slice(1).map((post, index) => (
                    <article
                        key={post.slug}
                        className="group relative border border-neutral-900 hover:border-neutral-700 transition-all duration-300 hover-glow overflow-hidden"
                    >
                        {/* Image */}
                        <div className="relative h-40 overflow-hidden">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                        </div>

                        {/* Content */}
                        <div className="p-6 relative">
                            {/* Corner decorations */}
                            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-neutral-800 group-hover:border-white transition-colors -translate-x-6 -translate-y-6" />
                            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-neutral-800 group-hover:border-white transition-colors translate-x-6 -translate-y-6" />

                            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider mb-4">
                                <span className="text-white bg-neutral-900 px-2 py-1 border border-neutral-800">
                                    {post.tag}
                                </span>
                                <span className="text-neutral-700">│</span>
                                <span className="text-neutral-600">{post.date}</span>
                            </div>

                            <h2 className="text-xl font-bold mb-3 group-hover:text-white transition-colors tracking-tight">
                                <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                                    <span className="absolute inset-0" aria-hidden="true" />
                                    {post.title}
                                </Link>
                            </h2>

                            <p className="text-neutral-500 text-sm mb-4 line-clamp-2">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center text-xs font-mono text-neutral-600 group-hover:text-white transition-colors uppercase tracking-wider">
                                <span className="text-neutral-700 mr-2">›</span>
                                {post.readTime} read
                                <ArrowRight className="ml-auto w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Newsletter Section */}
            <div className="mt-20 p-8 border border-neutral-900 bg-neutral-950 relative">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white" />

                <div className="text-center">
                    <div className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest mb-2">
                        Stay Updated
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 tracking-tight">
                        Subscribe to Our Newsletter
                    </h3>
                    <p className="text-neutral-500 text-sm mb-6 max-w-md mx-auto">
                        Get the latest posts delivered directly to your inbox. No spam, unsubscribe anytime.
                    </p>
                    <div className="flex gap-2 max-w-sm mx-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 px-4 py-3 bg-black border border-neutral-800 text-white font-mono text-sm focus:border-white focus:outline-none transition-colors"
                        />
                        <button className="px-6 py-3 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom decoration */}
            <div className="mt-16 text-center">
                <div className="font-mono text-[8px] text-neutral-800 uppercase tracking-widest">
                    ════════════════════════════════════════════════════════════════════════
                </div>
            </div>
        </div>
    );
}
