"use client";

import { useRef } from "react";
import TiltedCard from "@/components/ui/tilted-card";
import DecryptedText from "@/components/ui/decrypted-text";
import SplitText from "@/components/ui/split-text";
import { Button } from "@/components/ui/button";
import { TerminalBlock } from "@/components/ui/terminal-block";
import { FeatureCard } from "@/components/feature-card";
import { Squares } from "@/components/ui/squares-background";
import { AsciiArt, AsciiDivider, ScanlineOverlay } from "@/components/ui/ascii-art";
import { NoiseOverlay, VignetteOverlay } from "@/components/ui/noise-overlay";
import { GlitchText } from "@/components/ui/glitch-text";
import { Zap, Layers, GitBranch, Database, Cpu, ArrowRight, Terminal, Code2 } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  return (
    <div ref={scrollRef} className="flex flex-col items-center relative min-h-screen bg-black overflow-x-hidden">

      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <Squares
          direction="diagonal"
          speed={0.15}
          borderColor="#111111"
          squareSize={80}
          hoverFillColor="#0a0a0a"
        />
        <NoiseOverlay opacity={0.04} />
        <VignetteOverlay intensity={0.5} />
      </div>

      <div className="z-10 w-full flex flex-col items-center">

        {/* Hero Section */}
        <motion.section
          className="w-full max-w-7xl mx-auto px-6 pt-32 pb-48 grid md:grid-cols-12 gap-12 items-center min-h-[90vh] relative"
          style={{ y: heroY }}
        >
          {/* Left side ASCII decoration */}
          <div className="absolute left-0 top-1/4 opacity-20 hidden lg:block">
            <AsciiArt variant="pattern" pattern="hexagon" className="text-neutral-800" />
          </div>

          <div className="md:col-span-7 flex flex-col gap-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-neutral-950 border border-neutral-900 text-neutral-500 font-mono text-xs uppercase tracking-[0.2em] w-fit">
              <span className="w-1.5 h-1.5 bg-white animate-pulse" />
              <DecryptedText text="System Online v0.1.0" animateOn="view" speed={100} maxIterations={20} className="text-neutral-400" />
            </div>

            <div className="relative">
              <SplitText
                text="ASTRAL_VCS"
                className="text-7xl md:text-9xl font-black tracking-tighter text-white"
                delay={40}
                textAlign="left"
              />
              <div className="text-xl md:text-2xl font-light text-neutral-500 mt-8 tracking-wide max-w-2xl border-l-2 border-neutral-800 pl-6 ml-2">
                <DecryptedText
                  text="The definitive version control system."
                  animateOn="view"
                  speed={50}
                  maxIterations={10}
                  className="block mb-2 text-neutral-300"
                />
                <span className="text-neutral-600">Immutability. Speed. Art.</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 mt-4">
              <Button size="lg" className="rounded-none h-14 px-8 text-black bg-white font-bold tracking-wider hover:bg-neutral-200 border-0 transition-all duration-300">
                INIT_SYSTEM <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 px-8 border-neutral-800 text-neutral-500 hover:text-white hover:border-white hover:bg-transparent transition-all duration-300">
                READ_DOCS
              </Button>
            </div>

            {/* ASCII decoration under buttons */}
            <div className="mt-4 opacity-30">
              <AsciiDivider variant="geometric" />
            </div>
          </div>

          <div className="md:col-span-5 relative flex justify-center perspective-[1000px]">
            <div className="w-full h-[500px] md:h-[600px] relative z-20">
              <TiltedCard
                imageSrc="/assets/art-poster.png"
                altText="Astral Concept Art"
                caption="Fig 1.1 - Seedhe Maut"
                containerHeight="100%"
                containerWidth="100%"
                imageHeight="500px"
                imageWidth="340px"
                rotateAmplitude={15}
                scaleOnHover={1.05}
                displayOverlayContent={true}
                overlayContent={
                  <div className="w-full h-full flex items-end p-6">
                    <TerminalBlock
                      command="asl stack"
                      output="✓ @ 8f2a1c HEAD\n  o 4b1d9e feat: init"
                    />
                  </div>
                }
              />
            </div>

            {/* Abstract glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.02] blur-[120px] pointer-events-none rounded-full" />
          </div>
        </motion.section>

        {/* Feature Strip */}
        <section className="w-full border-y border-neutral-900 bg-black py-24 relative overflow-hidden">
          <ScanlineOverlay opacity={0.02} />

          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black z-10" />
            <img src="/assets/grunge-abstract.png" className="w-full h-full object-cover filter contrast-150 grayscale" alt="" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Section header with ASCII */}
            <div className="flex items-center gap-4 mb-12">
              <span className="font-mono text-[10px] text-neutral-700">┌──</span>
              <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-widest">Core Architecture</h2>
              <span className="font-mono text-[10px] text-neutral-700 flex-1">{'─'.repeat(50)}</span>
              <span className="font-mono text-[10px] text-neutral-700">──┐</span>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <TiltedCard
                  imageSrc="/assets/sketch-bg.png"
                  altText="Mathematics"
                  caption="Blake3 Hashing Algorithm"
                  containerHeight="300px"
                  imageHeight="300px"
                  imageWidth="100%"
                  rotateAmplitude={5}
                  showTooltip={false}
                  displayOverlayContent={true}
                  overlayContent={
                    <div className="absolute inset-0 bg-black/70 p-8 flex flex-col justify-end">
                      <Zap className="w-8 h-8 text-white mb-4" />
                      <h3 className="text-2xl font-black text-white mb-2 tracking-tight">Instant Hash.</h3>
                      <p className="text-neutral-500 text-sm">Parallelized Merkle tree hashing ensures zero latency.</p>
                    </div>
                  }
                />
              </div>

              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                <FeatureCard
                  icon={Layers}
                  title="Stacked Diffs"
                  description="Don't just commit. Stack. Reword. Reorder. Ship."
                />
                <FeatureCard
                  icon={Database}
                  title="No Index"
                  description="The staging area is a relic. What you save is what you get."
                />
                <FeatureCard
                  icon={Cpu}
                  title="Lock-Free"
                  description="Optimistic concurrency for maximum throughput."
                />
                <FeatureCard
                  icon={GitBranch}
                  title="Branching"
                  description="Lightweight pointers. Switch context instantly."
                />
              </div>
            </div>

            {/* Bottom divider */}
            <div className="mt-16">
              <AsciiDivider variant="line" />
            </div>
          </div>
        </section>

        {/* Architecture Section */}
        <section className="w-full bg-neutral-950 py-32 px-6 border-b border-neutral-900 relative overflow-hidden">
          {/* ASCII background decoration */}
          <div className="absolute top-10 left-10 opacity-5">
            <AsciiArt variant="pattern" pattern="matrix" className="text-neutral-600" />
          </div>
          <div className="absolute bottom-10 right-10 opacity-5">
            <AsciiArt variant="pattern" pattern="star" className="text-neutral-600" />
          </div>

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center relative z-10">
            <div>
              <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest mb-4">
                ┌── Philosophy ──┐
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter">
                Built for <br />
                <span className="text-neutral-700">
                  <GlitchText text="Entropy." intensity="low" continuous />
                </span>
              </h2>
              <p className="text-lg text-neutral-500 mb-8 leading-relaxed font-light">
                Astral rejects the complexity of modern development tools.
                It borrows the mathematical purity of content-addressable storage
                and wraps it in a ruthless, minimal interface.
              </p>
              <Button variant="outline" className="rounded-none border-neutral-800 text-white hover:bg-white hover:text-black transition-all duration-300">
                EXPLORE_INTERNALS
              </Button>
            </div>

            <div className="aspect-square relative flex items-center justify-center border border-neutral-900 bg-black overflow-hidden">
              {/* Background image with mono filter */}
              <div
                className="absolute inset-0 opacity-30 grayscale contrast-125"
                style={{ backgroundImage: 'url(/assets/sketch-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
              />

              {/* Grid overlay */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }} />

              {/* Inner frame */}
              <div className="w-[80%] h-[80%] border border-white/10 relative">
                <div className="absolute top-0 left-0 w-3 h-3 bg-white" />
                <div className="absolute top-0 right-0 w-3 h-3 bg-white" />
                <div className="absolute bottom-0 left-0 w-3 h-3 bg-white" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-white" />

                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Code2 className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
                    <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest">
                      Content-Addressable Storage
                    </div>
                  </div>
                </div>

                {/* Rotated label */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full font-mono text-[10px] text-neutral-700 uppercase tracking-widest -rotate-90 origin-left whitespace-nowrap ml-4">
                  Fig 2.1 - CAS Layout
                </div>
              </div>

              {/* Scanline effect */}
              <ScanlineOverlay opacity={0.03} />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full bg-black py-24 px-6 border-b border-neutral-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: "10x", label: "Faster than Git" },
                { value: "0", label: "Configuration Required" },
                { value: "∞", label: "Stack Depth" },
                { value: "< 5MB", label: "Binary Size" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 border border-neutral-900 bg-neutral-950/50 group hover:border-neutral-700 transition-colors"
                >
                  <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
                    {stat.value}
                  </div>
                  <div className="text-sm font-mono text-neutral-600 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="w-full py-48 px-6 bg-black relative overflow-hidden">
          {/* Background ASCII */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
            <pre className="font-mono text-[8px] text-white whitespace-pre leading-none">
              {`
 █████╗ ███████╗████████╗██████╗  █████╗ ██╗     
██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔══██╗██║     
███████║███████╗   ██║   ██████╔╝███████║██║     
██╔══██║╚════██║   ██║   ██╔══██╗██╔══██║██║     
██║  ██║███████║   ██║   ██║  ██║██║  ██║███████╗
╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝
`}
            </pre>
          </div>

          <div className="max-w-4xl mx-auto text-left relative z-10">
            <p className="font-mono text-neutral-600 mb-4 uppercase tracking-widest text-sm">
              <span className="text-neutral-800">@</span> Ready to begin?
            </p>
            <SplitText
              text="ABANDON_GIT"
              className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-12"
              delay={60}
              textAlign="left"
            />

            <div className="p-8 bg-neutral-950 border border-neutral-900 relative">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white" />

              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-neutral-600" />
                <span className="font-mono text-xs text-neutral-600 uppercase tracking-widest">Installation</span>
              </div>

              <div className="font-mono text-sm text-neutral-400 space-y-2">
                <p><span className="text-neutral-700 select-none">$ </span><span className="text-white">git clone https://github.com/codimo/astral.git</span></p>
                <p><span className="text-neutral-700 select-none">$ </span><span className="text-white">make install</span></p>
                <p><span className="text-neutral-700 select-none">$ </span><span className="text-neutral-600">asl init .</span><span className="animate-pulse text-white ml-1">▋</span></p>
              </div>
            </div>

            {/* ASCII footer */}
            <div className="mt-12 font-mono text-[8px] text-neutral-800 opacity-50">
              ════════════════════════════════════════════════════════════════════════════════
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
