import React, { useState } from "react";
import {
  Download,
  Github,
  MessageSquare,
  Shield,
  Zap,
  Map,
  Compass,
  Bell,
  Cpu,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const FEATURE_MODULES = [
  {
    name: "ElytraFlyPlusPlus",
    description:
      "Advanced flight with bounce mode and highway obstacle passing. Motion Y Boost up to 200 bps.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    tags: ["Patched on 2b2t", "Fake Fly"],
  },
  {
    name: "BetterStashFinder",
    description:
      "Mark stash finds on Xaero Minimap and send hits to Discord webhooks. Excludes unloaded chunks.",
    icon: <Compass className="w-6 h-6 text-green-400" />,
    tags: ["Discord Integration", "Xaero Support"],
  },
  {
    name: "TrailMaker & Follower",
    description:
      "Plot and follow trails in all dimensions using pitch40 or baritone. Face chunks automatically.",
    icon: <Map className="w-6 h-6 text-blue-400" />,
    tags: ["Navigation", "Baritone"],
  },
  {
    name: "OldChunkNotifier",
    description:
      "Detects old chunks and sends instant Discord notifications. Trace paths in the nether.",
    icon: <Bell className="w-6 h-6 text-red-400" />,
    tags: ["Utility", "Webhook"],
  },
  {
    name: "ChestIndex",
    description:
      "Automatically scan and log chest contents to JSON. Print indices to chat for quick searching.",
    icon: <Shield className="w-6 h-6 text-purple-400" />,
    tags: ["Automation", "JSON Export"],
  },
  {
    name: "GrimAirPlace",
    description:
      "Meteor airplace code optimized with a Grim bypass for modern anticheats.",
    icon: <Cpu className="w-6 h-6 text-cyan-400" />,
    tags: ["Bypass", "Exploit"],
  },
];

const FAQS = [
  {
    question: "How do I install the addon?",
    answer:
      "Download the latest JAR from the GitHub releases and drop it into your Minecraft mods folder. Ensure you have Meteor Client installed.",
  },
  {
    question: "What are the required dependencies?",
    answer:
      "For full functionality, we recommend: Meteor Client, Xaero's Minimap, Xaero's World Map, Baritone (Meteor version), and XaeroPlus.",
  },
  {
    question: "Which Minecraft versions are supported?",
    answer:
      "The current build supports 1.21.1, 1.21.4, 1.21.5, 1.21.8, 1.21.10, and 1.21.11.",
  },
  {
    question: "Why is my game crashing?",
    answer:
      "Switching modes on Search Area while it's active is a known crash trigger. Also, ensure PathSeeker is removed as it conflicts with this mod.",
  },
];

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-green-400 transition-colors"
      >
        <span className="text-lg font-medium">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5" />
        ) : (
          <ChevronDown className="w-5 h-5" />
        )}
      </button>
      {isOpen && (
        <div
          className="pb-6 text-gray-400"
          style={{ animation: "slideDown 0.3s ease-out" }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans selection:bg-green-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-700 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-green-500/20">
              M
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">
              Meteor StashHunter
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#features"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              Features
            </a>
            <a
              href="#faq"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              FAQ
            </a>
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon/releases"
              className="bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-600/20"
            >
              Download
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-green-500/10 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full text-green-400 text-sm font-bold mb-8">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                style={{
                  animation: "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
                }}
              ></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Supports Minecraft 1.21.11
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            Find Every Stash. <br />
            Rule the Highway.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            The ultimate utility addon for Meteor Client. Advanced flight,
            automated stash hunting, and deep Discord integration for the
            serious anarchy player.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon/releases/latest"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all hover:-translate-y-1 shadow-xl shadow-green-600/30"
            >
              <Download className="w-5 h-5" />
              Download Latest Release
            </a>
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-xl text-lg font-bold transition-all"
            >
              <Github className="w-5 h-5" />
              View Source
            </a>
          </div>
          <div className="mt-20 relative rounded-2xl border border-white/10 bg-white/5 p-4 max-w-5xl mx-auto overflow-hidden">
            <div className="aspect-video bg-[#1a1a1a] rounded-lg flex items-center justify-center text-gray-600 overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1587573089734-09cb99c342b9?q=80&w=2072&auto=format&fit=crop"
                alt="Minecraft World"
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-green-600/90 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                </div>
                <p className="mt-4 font-bold text-white tracking-widest uppercase text-sm">
                  Feature Showcase
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 tracking-tight">
              Powerful Modules
            </h2>
            <p className="text-gray-400">
              Everything you need to dominate the world's most dangerous
              servers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURE_MODULES.map((module, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-green-500/50 hover:bg-green-500/[0.02] transition-all duration-300"
              >
                <div className="mb-6 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  {module.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{module.name}</h3>
                <p className="text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                  {module.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {module.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] uppercase tracking-wider font-black px-2 py-1 bg-white/5 rounded-md border border-white/5 text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info / FAQ Section */}
      <section id="faq" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="text-green-500" />
                Trusted by Pros
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Built for Meteor Client with performance in mind. Our modules
                are battle-tested on servers like 2b2t to ensure they provide
                the best possible experience without compromising your safety.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MessageSquare className="text-green-500" />
                Get Support
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Have questions or need help? Reach out on Discord or open a pull
                request. We welcome community contributions.
              </p>
              <div className="flex items-center gap-2 text-white font-mono bg-white/5 p-3 rounded-lg border border-white/10 w-fit">
                <span className="text-gray-500">Discord:</span> 0x658
              </div>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-black mb-12 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-2">
              {FAQS.map((faq, idx) => (
                <FaqItem
                  key={idx}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center font-bold">
              M
            </div>
            <span className="font-bold text-lg">Meteor StashHunter</span>
          </div>
          <div className="flex gap-8 text-gray-500 text-sm">
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://github.com/MeteorDevelopment/meteor-client"
              className="hover:text-white transition-colors"
            >
              Meteor Client
            </a>
            <a
              href="https://github.com/miles352/meteor-stashhunting-addon/issues"
              className="hover:text-white transition-colors"
            >
              Report Bug
            </a>
          </div>
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} miles352. Built for Anarchy.
          </div>
        </div>
      </footer>
    </div>
  );
}
