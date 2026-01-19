import { notFound } from "next/navigation";
import { AsciiDivider } from "@/components/ui/ascii-art";

export async function generateStaticParams() {
    return [
        { slug: "announcing-astral-v0-1-0" },
        { slug: "why-we-chose-blake3" },
        { slug: "stack-based-workflow" },
    ];
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

    return (
        <div className="max-w-3xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest mb-6">
                    <span className="text-neutral-700">┌</span>
                    <span className="text-white bg-neutral-900 px-3 py-1.5 border border-neutral-800">
                        Blog Post
                    </span>
                    <span className="text-neutral-700">┐</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">
                    {title}
                </h1>

                <div className="flex items-center gap-4 text-neutral-600 text-sm font-mono mb-8">
                    <span className="text-neutral-500">By</span>
                    <span className="text-white">Astral Team</span>
                    <span className="text-neutral-800">│</span>
                    <span>January 15, 2025</span>
                </div>

                <AsciiDivider variant="line" />
            </div>

            {/* Content */}
            <article className="prose prose-invert prose-neutral max-w-none 
                prose-lg 
                prose-headings:font-black 
                prose-headings:tracking-tighter 
                prose-p:leading-relaxed 
                prose-p:text-neutral-400
                prose-strong:text-white
                prose-a:text-white
                prose-a:underline
                prose-a:decoration-neutral-700
                hover:prose-a:decoration-white
                prose-pre:bg-neutral-950 
                prose-pre:border 
                prose-pre:border-neutral-900
                prose-code:text-white
                prose-code:bg-neutral-900
                prose-code:px-1.5
                prose-code:py-0.5
                prose-code:rounded-none
                prose-code:font-mono
                prose-blockquote:border-l-2
                prose-blockquote:border-neutral-700
                prose-blockquote:text-neutral-500
                prose-blockquote:italic
                prose-li:text-neutral-400
            ">
                <p className="lead text-xl text-neutral-300 font-light !leading-relaxed">
                    This is a placeholder for the blog post content. In a real implementation, this would be loaded from an MDX file or a CMS.
                </p>

                <p>
                    Astral is designed to be <strong>fast</strong>, <strong>simple</strong>, and <strong>clean</strong>. We believe that version control should get out of your way and let you focus on writing code.
                </p>

                <h2>Why we built this</h2>

                <p>
                    We were frustrated with the complexity of existing tools. Git is powerful but has a steep learning curve. We wanted something that felt modern and intuitive.
                </p>

                <blockquote>
                    "The best tool is the one that disappears into your workflow."
                </blockquote>

                <pre className="!bg-black"><code>asl save -m "Keep it simple"</code></pre>

                <h2>What's next</h2>

                <p>
                    Stay tuned for more updates as we continue to build the future of version control. We're working on:
                </p>

                <ul>
                    <li>Enhanced merge conflict resolution</li>
                    <li>Remote repository support</li>
                    <li>IDE integrations</li>
                    <li>Performance optimizations</li>
                </ul>

                <p>
                    Follow us on GitHub to stay updated with our progress.
                </p>
            </article>

            {/* Footer decoration */}
            <div className="mt-16 pt-8 border-t border-neutral-900">
                <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest text-center">
                    ─────────────────────────────────────
                </div>
                <div className="text-center mt-4">
                    <a
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm font-mono text-neutral-500 hover:text-white transition-colors uppercase tracking-wider"
                    >
                        <span className="text-neutral-700">←</span>
                        Back to all posts
                    </a>
                </div>
            </div>
        </div>
    );
}
