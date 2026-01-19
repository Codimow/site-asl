import { AsciiArt, AsciiDivider } from "@/components/ui/ascii-art";

export function Footer() {
    return (
        <footer className="border-t border-neutral-900 mt-20 bg-black relative overflow-hidden">
            {/* ASCII Art Background Decoration */}
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                <AsciiArt variant="pattern" pattern="matrix" className="text-neutral-700" />
            </div>
            <div className="absolute bottom-0 left-0 opacity-5 pointer-events-none">
                <AsciiArt variant="pattern" pattern="geometric" className="text-neutral-800" />
            </div>

            {/* Top Divider */}
            <div className="border-b border-neutral-900 py-3">
                <AsciiDivider variant="line" />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12 relative z-10">
                {/* Brand */}
                <div>
                    <div className="mb-6">
                        <h3 className="text-2xl font-black text-white tracking-tighter mb-2">ASTRAL_</h3>
                        <div className="font-mono text-[8px] text-neutral-700 uppercase tracking-widest">
                            Ver. 0.1.0-alpha
                        </div>
                    </div>
                    <p className="text-sm text-neutral-500 font-mono leading-relaxed">
                        A next-generation version control system built for speed, simplicity, and developers who demand better tools.
                    </p>
                    <div className="mt-6">
                        <AsciiArt variant="pattern" pattern="circuit" className="text-neutral-800 text-[6px]" />
                    </div>
                </div>

                {/* Resources */}
                <div>
                    <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs flex items-center gap-2">
                        <span className="text-neutral-700">┌</span>
                        Resources
                        <span className="text-neutral-700">┐</span>
                    </h4>
                    <ul className="space-y-3 text-sm text-neutral-500 font-mono">
                        <li>
                            <a href="/docs" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                DOCUMENTATION
                            </a>
                        </li>
                        <li>
                            <a href="/concepts" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                CONCEPTS
                            </a>
                        </li>
                        <li>
                            <a href="/blog" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                BLOG
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Community */}
                <div>
                    <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs flex items-center gap-2">
                        <span className="text-neutral-700">┌</span>
                        Community
                        <span className="text-neutral-700">┐</span>
                    </h4>
                    <ul className="space-y-3 text-sm text-neutral-500 font-mono">
                        <li>
                            <a href="https://github.com/codimo/astral" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                GITHUB
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                DISCORD
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                TWITTER
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs flex items-center gap-2">
                        <span className="text-neutral-700">┌</span>
                        Legal
                        <span className="text-neutral-700">┐</span>
                    </h4>
                    <ul className="space-y-3 text-sm text-neutral-500 font-mono">
                        <li>
                            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                PRIVACY_POLICY
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                TERMS_OF_SERVICE
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                                <span className="text-neutral-800 group-hover:text-neutral-500 transition-colors">›</span>
                                LICENSE_(MIT)
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-neutral-900">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest">
                        ╔════════════════════════════════════════════╗
                    </div>
                    <div className="text-xs text-neutral-600 font-mono uppercase tracking-wider">
                        © {new Date().getFullYear()} Astral Team · Open Source (MIT) · Made with ◇
                    </div>
                    <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest">
                        ╚════════════════════════════════════════════╝
                    </div>
                </div>
            </div>

            {/* ASCII Art Footer Decoration */}
            <div className="border-t border-neutral-900 py-4 text-center">
                <pre className="font-mono text-[6px] text-neutral-900 leading-none">
                    {`
    ████████╗██╗  ██╗███████╗    ███████╗██╗   ██╗████████╗██╗   ██╗██████╗ ███████╗
    ╚══██╔══╝██║  ██║██╔════╝    ██╔════╝██║   ██║╚══██╔══╝██║   ██║██╔══██╗██╔════╝
       ██║   ███████║█████╗      █████╗  ██║   ██║   ██║   ██║   ██║██████╔╝█████╗  
       ██║   ██╔══██║██╔══╝      ██╔══╝  ██║   ██║   ██║   ██║   ██║██╔══██╗██╔══╝  
       ██║   ██║  ██║███████╗    ██║     ╚██████╔╝   ██║   ╚██████╔╝██║  ██║███████╗
       ╚═╝   ╚═╝  ╚═╝╚══════╝    ╚═╝      ╚═════╝    ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚══════╝
`}
                </pre>
            </div>
        </footer>
    );
}
