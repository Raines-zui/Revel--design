import { motion } from 'motion/react';
import { ArrowRight, Github, Twitter, Mail } from 'lucide-react';
import AuroraBackground from './AuroraBackground';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Aurora Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AuroraBackground 
          amplitude={1.2}
          blend={0.6}
          speed={0.8}
          colorStops={["#475569", "#64748b", "#475569"]}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-3xl text-center"
      >
        <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground mb-8">
          接受新项目委托
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 text-gradient">
          构建下一代数字体验。
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          我是一名产品设计师和开发者，专注于打造简洁、高性能的，用户喜爱的网页应用。
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button className="px-8 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center gap-2">
            联系我 <ArrowRight className="w-4 h-4" />
          </button>
          <button className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors">
            查看项目
          </button>
        </div>

        <div className="flex items-center justify-center gap-8 text-muted-foreground">
          <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </motion.div>
    </div>
  );
}
