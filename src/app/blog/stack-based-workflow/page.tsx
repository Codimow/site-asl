import { AsciiDivider } from "@/components/ui/ascii-art";
import Link from "next/link";

export const metadata = {
    title: "Embracing the Stack-Based Workflow | Astral Blog",
    description: "Learn how Astral's stack primitives make managing dependent changes and patch series easier than ever.",
};

export default function StackBasedWorkflow() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest mb-6">
                    <span className="text-neutral-700">┌</span>
                    <span className="text-white bg-neutral-900 px-3 py-1.5 border border-neutral-800">
                        Tutorial
                    </span>
                    <span className="text-neutral-700">┐</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">
                    Embracing the Stack-Based Workflow
                </h1>

                <div className="flex items-center gap-4 text-neutral-600 text-sm font-mono mb-8">
                    <span className="text-neutral-500">By</span>
                    <span className="text-white">Astral Team</span>
                    <span className="text-neutral-800">│</span>
                    <span>November 10, 2024</span>
                    <span className="text-neutral-800">│</span>
                    <span>10 min read</span>
                </div>

                <AsciiDivider variant="line" />
            </div>

            {/* Hero Image */}
            <div className="mb-12 relative overflow-hidden border border-neutral-900">
                <img
                    src="/assets/stack-concept.png"
                    alt="Stack-Based Workflow Visualization"
                    className="w-full h-64 object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 font-mono text-xs text-neutral-500 uppercase tracking-widest">
                    Fig 3.0 — Layers of Change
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
                    Modern software development rarely progresses in a straight line. Features depend
                    on other features. Bug fixes reveal more bugs. Refactors enable new capabilities.
                    Yet most version control systems force us to think in terms of isolated branches
                    and complex merges. Astral offers a different mental model: the stack.
                </p>

                <h2>The Problem with Branches</h2>

                <p>
                    Consider a common scenario: you're implementing user authentication. It naturally
                    breaks down into several logical changes:
                </p>

                <ol>
                    <li>Database schema for user credentials</li>
                    <li>Password hashing utilities</li>
                    <li>Login API endpoint</li>
                    <li>Session management middleware</li>
                    <li>Logout functionality</li>
                </ol>

                <p>
                    Each change builds on the previous one. In Git, you might:
                </p>

                <ul>
                    <li>Create one giant branch with everything (hard to review)</li>
                    <li>Create five separate branches (nightmare to manage dependencies)</li>
                    <li>Try to use <code>git rebase -i</code> to organize commits (error-prone)</li>
                </ul>

                <p>
                    None of these are great. The first makes review difficult. The second creates
                    a web of dependencies. The third requires expert Git knowledge and often goes wrong.
                </p>

                <h2>Enter the Stack</h2>

                <p>
                    Astral treats dependent changes as a <strong>stack</strong>—a vertical series of
                    commits where each layer builds upon the one below. This maps naturally to how
                    features are actually developed and reviewed.
                </p>
            </article>

            {/* Stack Visualization */}
            <div className="my-10 border border-neutral-900 bg-black p-8 not-prose">
                <div className="font-mono text-xs text-neutral-700 mb-6 uppercase tracking-widest">
                    Your Feature Stack
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border-2 border-white flex items-center justify-center text-white text-xs font-bold">@</div>
                        <div className="flex-1 h-14 border border-neutral-700 bg-neutral-900/50 flex items-center px-4">
                            <span className="font-mono text-sm text-white">e5f6a7b</span>
                            <span className="text-neutral-400 ml-4 text-sm">Add logout functionality</span>
                        </div>
                        <span className="text-neutral-700 text-xs font-mono">HEAD</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border border-neutral-700 flex items-center justify-center text-neutral-600 text-xs">○</div>
                        <div className="flex-1 h-14 border border-neutral-800 bg-neutral-950/50 flex items-center px-4">
                            <span className="font-mono text-sm text-neutral-400">d4e5f6a</span>
                            <span className="text-neutral-600 ml-4 text-sm">Implement session middleware</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border border-neutral-700 flex items-center justify-center text-neutral-600 text-xs">○</div>
                        <div className="flex-1 h-14 border border-neutral-800 bg-neutral-950/50 flex items-center px-4">
                            <span className="font-mono text-sm text-neutral-400">c3d4e5f</span>
                            <span className="text-neutral-600 ml-4 text-sm">Create login API endpoint</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border border-neutral-700 flex items-center justify-center text-neutral-600 text-xs">○</div>
                        <div className="flex-1 h-14 border border-neutral-800 bg-neutral-950/50 flex items-center px-4">
                            <span className="font-mono text-sm text-neutral-400">b2c3d4e</span>
                            <span className="text-neutral-600 ml-4 text-sm">Add password hashing utils</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border border-neutral-700 flex items-center justify-center text-neutral-600 text-xs">○</div>
                        <div className="flex-1 h-14 border border-neutral-800 bg-neutral-950/50 flex items-center px-4">
                            <span className="font-mono text-sm text-neutral-400">a1b2c3d</span>
                            <span className="text-neutral-600 ml-4 text-sm">Setup user database schema</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                        <div className="w-6 h-6 flex items-center justify-center text-neutral-800 text-sm">│</div>
                        <div className="flex-1 border-t border-dashed border-neutral-800" />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border border-neutral-800 flex items-center justify-center text-neutral-700 text-xs">●</div>
                        <div className="flex-1 h-14 border border-neutral-900 flex items-center px-4">
                            <span className="font-mono text-sm text-neutral-700">main</span>
                        </div>
                    </div>
                </div>
            </div>

            <article className="prose prose-invert prose-neutral max-w-none prose-lg prose-p:text-neutral-400 prose-headings:font-black prose-headings:tracking-tighter prose-pre:bg-black prose-pre:border prose-pre:border-neutral-900">
                <h2>Working with Your Stack</h2>

                <h3>Building the Stack</h3>

                <p>
                    As you work, each <code>asl save</code> adds a new layer to your stack:
                </p>

                <pre><code>{`# Implement database schema
asl save -m "Setup user database schema"

# Add password utilities  
asl save -m "Add password hashing utils"

# Continue building...
asl save -m "Create login API endpoint"`}</code></pre>

                <h3>Navigating</h3>

                <p>
                    Need to modify an earlier commit? Navigate there directly:
                </p>

                <pre><code>{`# Move down to the password utils commit
asl prev 2

# Or go directly by hash
asl goto b2c3d4e

# Check where you are
asl stack`}</code></pre>

                <h3>Making Changes Mid-Stack</h3>

                <p>
                    Here's where the stack shines. Say a reviewer asks you to change how password
                    hashing works. In Git, this would mean a painful interactive rebase. In Astral:
                </p>

                <pre><code>{`# Navigate to the commit
asl goto b2c3d4e

# Make your changes
vim src/auth/password.go

# Amend the commit
asl amend

# Return to the top of your stack
asl top`}</code></pre>

                <p>
                    Astral automatically rebases the commits above. If there are conflicts, they're
                    isolated to specific commits, making them easier to resolve.
                </p>

                <h2>Code Review with Stacks</h2>

                <p>
                    Stacks align perfectly with how modern code review works:
                </p>

                <ul>
                    <li>Each commit becomes a <strong>focused, reviewable unit</strong></li>
                    <li>Reviewers can understand changes <strong>incrementally</strong></li>
                    <li>You can address feedback <strong>in the right commit</strong></li>
                    <li>The final merged history is <strong>clean and logical</strong></li>
                </ul>

                <h3>Submitting for Review</h3>

                <p>
                    When you're ready, you can submit each layer for review individually or as a
                    complete stack. Different teams prefer different approaches—Astral supports both.
                </p>

                <h2>Advanced Stack Operations</h2>

                <h3>Reordering Commits</h3>

                <p>
                    Sometimes you realize commits should be in a different order:
                </p>

                <pre><code>{`# Interactive reorder
asl reorder

# In the editor, rearrange lines:
# pick a1b2c3d Setup user database schema  
# pick c3d4e5f Create login API endpoint    ← moved up
# pick b2c3d4e Add password hashing utils   ← moved down
# pick d4e5f6a Implement session middleware
# pick e5f6a7b Add logout functionality`}</code></pre>

                <h3>Squashing</h3>

                <p>
                    Combine multiple commits when they logically belong together:
                </p>

                <pre><code>{`# Squash the top 2 commits
asl squash 2

# Edit the combined commit message
# The result: one commit with all changes`}</code></pre>

                <h3>Splitting</h3>

                <p>
                    Too much in one commit? Split it:
                </p>

                <pre><code>{`# Navigate to the oversized commit
asl goto c3d4e5f

# Split it into multiple commits
asl split

# Astral resets to before the commit
# You can now save changes as multiple commits`}</code></pre>

                <h2>The Mental Model Shift</h2>

                <p>
                    Adopting the stack workflow requires a small mental shift:
                </p>

                <ul>
                    <li>Think <strong>vertically</strong> instead of horizontally</li>
                    <li>Each commit is a <strong>layer</strong>, not a snapshot</li>
                    <li>History is <strong>malleable</strong> until you ship</li>
                    <li>Dependencies are <strong>explicit and visual</strong></li>
                </ul>

                <p>
                    Once you internalize this model, you'll find yourself working more confidently
                    with dependent changes. No more fear of rebases. No more hesitation about
                    restructuring your work.
                </p>

                <h2>Conclusion</h2>

                <p>
                    The stack-based workflow isn't just a feature—it's a philosophy. It acknowledges
                    that real development is messy, that changes depend on other changes, and that
                    we should be able to reorganize our work without fear.
                </p>

                <p>
                    Give stacks a try. Start with your next feature. We think you'll find it's a
                    more natural way to work with version control.
                </p>

                <p className="text-neutral-600 font-mono text-sm">
                    — The Astral Team
                </p>
            </article>

            {/* Call to Action */}
            <div className="my-12 p-8 bg-neutral-950 border border-neutral-900 text-center">
                <div className="text-white font-bold text-lg mb-2">Ready to try stack-based development?</div>
                <p className="text-neutral-500 text-sm mb-6">
                    Read our Quick Start guide to get Astral installed and working.
                </p>
                <Link
                    href="/docs/quick-start"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors"
                >
                    Get Started →
                </Link>
            </div>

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
