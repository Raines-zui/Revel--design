import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Optimus Platform',
    category: 'SaaS / AI',
    image: 'https://picsum.photos/seed/optimus/800/600',
    desc: '为现代开发团队打造的 AI 原生工作流平台。',
    links: { demo: '#', github: '#' }
  },
  {
    title: 'Nexus Design System',
    category: '设计工具',
    image: 'https://picsum.photos/seed/nexus/800/600',
    desc: '一个用于构建高性能网页应用的综合设计系统。',
    links: { demo: '#', github: '#' }
  },
  {
    title: 'Vanguard Analytics',
    category: '数据 / 金融科技',
    image: 'https://picsum.photos/seed/vanguard/800/600',
    desc: '具有预测建模功能的实时金融分析仪表板。',
    links: { demo: '#', github: '#' }
  },
  {
    title: 'Aether CMS',
    category: '网页 / CMS',
    image: 'https://picsum.photos/seed/aether/800/600',
    desc: '专注于速度和开发者体验的无头 CMS。',
    links: { demo: '#', github: '#' }
  },
];

export default function Works() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-gradient">精选作品</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.links.demo} className="p-3 rounded-full bg-white text-black hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a href={project.links.github} className="p-3 rounded-full bg-white/10 text-white backdrop-blur-md hover:scale-110 transition-transform">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                    {project.category}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
