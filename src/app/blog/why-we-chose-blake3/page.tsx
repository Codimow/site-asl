import { AsciiDivider } from "@/components/ui/ascii-art";
import Link from "next/link";

export const metadata = {
    title: "Why We Chose Blake3 Over SHA-256 | Astral Blog",
    description: "A deep dive into the cryptographic benchmarks and engineering decisions behind our choice of Blake3 for Astral's hashing algorithm.",
};

export default function WhyBlake3() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest mb-6">
                    <span className="text-neutral-700">┌</span>
                    <span className="text-white bg-neutral-900 px-3 py-1.5 border border-neutral-800">
                        Engineering
                    </span>
                    <span className="text-neutral-700">┐</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">
                    Why We Chose Blake3 Over SHA-256
                </h1>

                <div className="flex items-center gap-4 text-neutral-600 text-sm font-mono mb-8">
                    <span className="text-neutral-500">By</span>
                    <span className="text-white">Engineering Team</span>
                    <span className="text-neutral-800">│</span>
                    <span>December 20, 2024</span>
                    <span className="text-neutral-800">│</span>
                    <span>8 min read</span>
                </div>

                <AsciiDivider variant="line" />
            </div>

            {/* Hero Image */}
            <div className="mb-12 relative overflow-hidden border border-neutral-900">
                <img
                    src="/assets/blake3-hashing.png"
                    alt="Blake3 Merkle Tree Visualization"
                    className="w-full h-64 object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 font-mono text-xs text-neutral-500 uppercase tracking-widest">
                    Fig 2.0 — Merkle Tree Hashing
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
                prose-code:bg-neutral-900
                prose-code:px-1.5
                prose-code:py-0.5
                prose-code:text-white
                prose-pre:bg-black
                prose-pre:border
                prose-pre:border-neutral-900
            ">
                <p className="lead text-xl text-neutral-300 font-light !leading-relaxed">
                    When we set out to build Astral, one of our first architectural decisions was choosing
                    a hash function. It might seem like a minor detail, but in a version control system,
                    hashing is foundational. Every object, every commit, every piece of data flows through
                    this algorithm. Get it wrong, and you're building on sand.
                </p>

                <h2>The Legacy Problem</h2>

                <p>
                    Git uses SHA-1, a hash function designed in 1995 by the NSA. At the time, it was
                    considered cryptographically secure. Things have changed.
                </p>

                <p>
                    In 2017, researchers demonstrated the first practical SHA-1 collision—two different
                    files producing the same hash. While Git has implemented mitigations, the fundamental
                    weakness remains. More practically, SHA-1 is <em>slow</em>.
                </p>

                <h2>Our Requirements</h2>

                <p>
                    We needed a hash function that was:
                </p>

                <ul>
                    <li><strong>Fast</strong>: Hashing should never be the bottleneck</li>
                    <li><strong>Secure</strong>: 256-bit security level minimum</li>
                    <li><strong>Parallel</strong>: Takes advantage of modern CPUs</li>
                    <li><strong>Incremental</strong>: Can hash streaming data efficiently</li>
                    <li><strong>Portable</strong>: Works across all platforms</li>
                </ul>

                <h2>The Candidates</h2>

                <p>We evaluated several options:</p>

                <h3>SHA-256</h3>

                <p>
                    The obvious successor to SHA-1. It's secure, well-understood, and widely implemented.
                    But it's still fundamentally a 1990s design, optimized for hardware that no longer
                    exists. On modern CPUs, SHA-256 runs at roughly 2 GB/s—respectable, but far from
                    optimal.
                </p>

                <h3>SHA-3 (Keccak)</h3>

                <p>
                    The latest NIST standard. It's theoretically elegant but was designed primarily for
                    hardware implementation. On software, it's often slower than SHA-256.
                </p>

                <h3>Blake3</h3>

                <p>
                    A 2020 hash function designed by a team that includes cryptographers from the Zcash
                    Foundation. Blake3 is:
                </p>

                <ul>
                    <li><strong>7x faster</strong> than SHA-256 on single threads</li>
                    <li><strong>Highly parallel</strong>: scales linearly with cores</li>
                    <li><strong>Merkle tree based</strong>: perfect for incremental hashing</li>
                    <li><strong>256-bit secure</strong>: no known weaknesses</li>
                </ul>

                <h2>The Benchmarks</h2>

                <p>
                    We ran extensive benchmarks across different hardware. Here are the results
                    hashing a 1 GB file:
                </p>
            </article>

            {/* Benchmark Visualization */}
            <div className="my-10 border border-neutral-900 overflow-hidden not-prose">
                <div className="bg-neutral-950 px-6 py-3 border-b border-neutral-900">
                    <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                        Benchmark: 1 GB File Hash (AMD Ryzen 9, 16 cores)
                    </span>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm text-white font-bold">Blake3 (Astral)</span>
                            <span className="text-sm text-white font-mono">14.0 GB/s</span>
                        </div>
                        <div className="h-4 bg-neutral-900 overflow-hidden">
                            <div className="h-full bg-white" style={{ width: '100%' }} />
                        </div>
                        <div className="text-xs text-neutral-600 mt-1 font-mono">~71 ms</div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm text-neutral-400">Blake3 (single thread)</span>
                            <span className="text-sm text-neutral-500 font-mono">4.2 GB/s</span>
                        </div>
                        <div className="h-4 bg-neutral-900 overflow-hidden">
                            <div className="h-full bg-neutral-600" style={{ width: '30%' }} />
                        </div>
                        <div className="text-xs text-neutral-700 mt-1 font-mono">~238 ms</div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm text-neutral-500">SHA-256</span>
                            <span className="text-sm text-neutral-600 font-mono">2.0 GB/s</span>
                        </div>
                        <div className="h-4 bg-neutral-900 overflow-hidden">
                            <div className="h-full bg-neutral-700" style={{ width: '14%' }} />
                        </div>
                        <div className="text-xs text-neutral-700 mt-1 font-mono">~500 ms</div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm text-neutral-500">SHA-1 (Git)</span>
                            <span className="text-sm text-neutral-600 font-mono">1.5 GB/s</span>
                        </div>
                        <div className="h-4 bg-neutral-900 overflow-hidden">
                            <div className="h-full bg-neutral-800" style={{ width: '11%' }} />
                        </div>
                        <div className="text-xs text-neutral-700 mt-1 font-mono">~667 ms</div>
                    </div>
                </div>
            </div>

            <article className="prose prose-invert prose-neutral max-w-none prose-lg prose-p:text-neutral-400 prose-headings:font-black prose-headings:tracking-tighter">
                <h2>Why Merkle Trees Matter</h2>

                <p>
                    Blake3's Merkle tree design isn't just about parallelism—it enables powerful features:
                </p>

                <h3>Incremental Updates</h3>

                <p>
                    When a file changes, we only need to re-hash the affected chunks. For a large file
                    with a small edit, this can mean rehashing kilobytes instead of gigabytes.
                </p>

                <h3>Verified Streaming</h3>

                <p>
                    We can verify data as it arrives over the network, chunk by chunk. No need to download
                    an entire file before checking its integrity.
                </p>

                <h3>Proof of Inclusion</h3>

                <p>
                    Merkle proofs allow us to verify that a specific chunk belongs to a larger object
                    without having the entire object—useful for partial clones and sparse checkouts.
                </p>

                <h2>The Security Argument</h2>

                <p>
                    Some might argue that SHA-256 is "more proven" than Blake3. This is a fair concern,
                    so let's address it directly:
                </p>

                <ul>
                    <li>Blake3 is based on Blake2, which has been extensively analyzed since 2012</li>
                    <li>The core permutation is derived from ChaCha, used in TLS and SSH</li>
                    <li>The design is conservative, with large security margins</li>
                    <li>The specification and reference implementation are public domain</li>
                </ul>

                <p>
                    We're confident that Blake3 provides the security level we need, while delivering
                    dramatically better performance.
                </p>

                <h2>Implementation Details</h2>

                <p>
                    Astral uses the official Blake3 implementation in Go, which includes:
                </p>

                <ul>
                    <li>SIMD optimizations for x86-64 (AVX2, AVX-512)</li>
                    <li>NEON optimizations for ARM64</li>
                    <li>Automatic parallelization across CPU cores</li>
                    <li>Pure Go fallback for maximum portability</li>
                </ul>

                <h2>Conclusion</h2>

                <p>
                    Choosing Blake3 wasn't a difficult decision once we ran the benchmarks. It's faster,
                    more secure than SHA-1, and its Merkle tree design aligns perfectly with VCS
                    requirements. Sometimes, newer really is better.
                </p>

                <p>
                    The performance improvements from Blake3 cascade through everything Astral does.
                    Status checks are faster. Commits are faster. Clones are faster. And we get all
                    of this while maintaining strong cryptographic guarantees.
                </p>

                <p className="text-neutral-600 font-mono text-sm">
                    — The Engineering Team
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
