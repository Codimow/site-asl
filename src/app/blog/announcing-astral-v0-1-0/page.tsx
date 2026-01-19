import { AsciiDivider } from "@/components/ui/ascii-art";
import Link from "next/link";

export const metadata = {
    title: "Announcing Astral v0.1.0-alpha | Astral Blog",
    description: "We are thrilled to announce the first alpha release of Astral, a next-generation version control system built for speed and simplicity.",
};

export default function AnnouncingAstral() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest mb-6">
                    <span className="text-neutral-700">┌</span>
                    <span className="text-white bg-neutral-900 px-3 py-1.5 border border-neutral-800">
                        Release
                    </span>
                    <span className="text-neutral-700">┐</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">
                    Announcing Astral v0.1.0-alpha
                </h1>

                <div className="flex items-center gap-4 text-neutral-600 text-sm font-mono mb-8">
                    <span className="text-neutral-500">By</span>
                    <span className="text-white">Astral Team</span>
                    <span className="text-neutral-800">│</span>
                    <span>January 19, 2026</span>
                    <span className="text-neutral-800">│</span>
                    <span>5 min read</span>
                </div>

                <AsciiDivider variant="line" />
            </div>

            {/* Hero Image */}
            <div className="mb-12 relative overflow-hidden border border-neutral-900">
                <img
                    src="/assets/blog-release.png"
                    alt="Astral v0.1.0 Release"
                    className="w-full h-64 object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 font-mono text-xs text-neutral-500 uppercase tracking-widest">
                    Fig 1.0 — The Beginning
                </div>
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
                prose-blockquote:border-l-2
                prose-blockquote:border-neutral-700
                prose-blockquote:text-neutral-500
                prose-blockquote:italic
            ">
                <p className="lead text-xl text-neutral-300 font-light !leading-relaxed">
                    Today marks a significant milestone in our journey. After intense development and
                    countless iterations, we're thrilled to announce the first alpha release of Astral—a version control system designed for
                    the modern developer.
                </p>

                <h2>Why We Built Astral</h2>

                <p>
                    Every developer has a Git story. The cryptic error messages. The accidental force pushes.
                    The merge conflicts that seem to multiply. The staging area that never quite makes sense.
                </p>

                <p>
                    Git revolutionized software development, but it was designed over two decades ago for a
                    very specific use case: managing the Linux kernel. The computing landscape has changed
                    dramatically since then. Our tools should evolve too.
                </p>

                <blockquote>
                    "We didn't set out to replace Git. We set out to imagine what version control could be
                    if we started fresh, with modern hardware and modern workflows in mind."
                </blockquote>

                <h2>What Makes Astral Different</h2>

                <h3>Speed That Scales</h3>

                <p>
                    Astral uses <strong>Blake3</strong> for cryptographic hashing—a modern algorithm that's
                    not just faster than SHA-1, but designed to take full advantage of modern CPU architectures.
                    On benchmarks, we see 10-15x improvements for large file operations.
                </p>

                <p>
                    But speed isn't just about hashing. Astral's architecture is parallel by default.
                    Status checks, diffs, and even merges leverage all available cores.
                </p>

                <h3>Radical Simplicity</h3>

                <p>
                    We removed the staging area. It sounds small, but it fundamentally changes the mental
                    model. In Astral, <code>asl save</code> does what you expect—it saves your changes.
                    No need to remember which files you've added, no intermediate state to manage.
                </p>

                <h3>Stack-Based Workflow</h3>

                <p>
                    Modern code review platforms like GitHub and Gerrit encourage small, focused changes.
                    But managing dependent changes in Git is painful. Astral's stack model makes this
                    natural—navigate, reorder, and ship stacks of commits with ease.
                </p>

                <h2>What's in v0.1.0-alpha</h2>

                <p>This release includes:</p>

                <ul>
                    <li><strong>Core operations</strong>: init, save, status, diff, log</li>
                    <li><strong>Stack navigation</strong>: stack, prev, next, goto, amend</li>
                    <li><strong>Branching</strong>: branch, switch, merge</li>
                    <li><strong>Object inspection</strong>: cat-object, hash-object</li>
                </ul>

                <h2>What's Coming</h2>

                <p>
                    This is just the beginning. Our roadmap for the includes:
                </p>

                <ul>
                    <li>Smart and Unique Features</li>
                    <li>Enhanced conflict resolution tools</li>
                    <li>IDE integrations (VS Code, JetBrains)</li>
                    <li>GUI client</li>
                    <li>Git interoperability improvements</li>
                </ul>

                <h2>Try It Today</h2>

                <p>
                    We'd love for you to try Astral and share your feedback. This is an alpha release—
                    there will be bugs, rough edges, and missing features. But we believe even at this
                    early stage, you'll see the potential.
                </p>
            </article>

            {/* Installation Block */}
            <div className="my-12 p-8 bg-neutral-950 border border-neutral-900 relative">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white" />

                <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest mb-4">
                    Quick Install
                </div>
                <pre className="font-mono text-sm text-neutral-400 space-y-1">
                    <code className="block"><span className="text-neutral-700">$</span> <span className="text-white">git clone https://github.com/codimo/astral.git</span></code>
                    <code className="block"><span className="text-neutral-700">$</span> <span className="text-white">cd astral && make install</span></code>
                </pre>
            </div>

            <article className="prose prose-invert prose-neutral max-w-none prose-lg prose-p:text-neutral-400">
                <p>
                    Join us on <a href="https://github.com/codimow/astral">GitHub</a>, star the repo,
                    file issues, contribute code. This is an open-source project, and we're building it
                    for the community.
                </p>

                <p>
                    <strong>Welcome to the future of version control.</strong>
                </p>

                <p className="text-neutral-600 font-mono text-sm">
                    — The Astral Team
                </p>
            </article>

            {/* Footer */}
            <div className="mt-16 pt-8 border-t border-neutral-900">
                <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest text-center">
                    ─────────────────────────────────────
                </div>
                <div className="text-center mt-4">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm font-mono text-neutral-500 hover:text-white transition-colors uppercase tracking-wider"
                    >
                        <span className="text-neutral-700">←</span>
                        Back to all posts
                    </Link>
                </div>
            </div>
        </div>
    );
}
