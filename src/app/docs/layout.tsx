import { DocsSidebar } from "@/components/layout/docs-sidebar";
import { AsciiDivider } from "@/components/ui/ascii-art";

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex max-w-7xl mx-auto w-full min-h-screen">
            <DocsSidebar />
            <div className="flex-1 min-w-0 px-6 py-12 md:px-12 relative">
                {/* Top decoration */}
                <div className="mb-8 opacity-30">
                    <AsciiDivider variant="dots" />
                </div>

                <div className="prose prose-invert prose-neutral max-w-none 
                    prose-headings:font-black 
                    prose-headings:tracking-tighter 
                    prose-h1:text-4xl
                    prose-h2:text-2xl
                    prose-h2:border-b
                    prose-h2:border-neutral-900
                    prose-h2:pb-4
                    prose-h2:mb-6
                    prose-h3:text-xl
                    prose-p:text-neutral-400
                    prose-p:leading-relaxed
                    prose-a:text-white 
                    prose-a:underline 
                    prose-a:decoration-neutral-700 
                    hover:prose-a:decoration-white 
                    prose-strong:text-white
                    prose-code:text-white 
                    prose-code:bg-neutral-900 
                    prose-code:px-1.5 
                    prose-code:py-0.5 
                    prose-code:rounded-none
                    prose-code:font-mono
                    prose-code:text-sm
                    prose-pre:bg-black 
                    prose-pre:border 
                    prose-pre:border-neutral-900
                    prose-pre:rounded-none
                    prose-blockquote:border-l-2
                    prose-blockquote:border-neutral-800
                    prose-blockquote:text-neutral-500
                    prose-blockquote:italic
                    prose-li:text-neutral-400
                    prose-li:marker:text-neutral-700
                    prose-hr:border-neutral-900
                    prose-table:text-sm
                    prose-th:text-white
                    prose-th:font-bold
                    prose-th:uppercase
                    prose-th:tracking-wider
                    prose-th:text-xs
                    prose-th:border-b
                    prose-th:border-neutral-800
                    prose-td:border-b
                    prose-td:border-neutral-900
                    prose-td:text-neutral-400
                ">
                    {children}
                </div>

                {/* Bottom decoration */}
                <div className="mt-16 pt-8 border-t border-neutral-900">
                    <div className="font-mono text-[8px] text-neutral-800 uppercase tracking-widest">
                        └─── End of Document ───┘
                    </div>
                </div>
            </div>
        </div>
    );
}
