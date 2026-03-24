import { motion } from 'motion/react';
import { Code, Palette, Zap, Globe, Cpu, Layout } from 'lucide-react';

const skills = [
  { icon: Code, title: '开发', desc: 'React, Next.js, TypeScript, Node.js' },
  { icon: Palette, title: '设计', desc: 'Figma, UI/UX, 动态设计' },
  { icon: Zap, title: '性能', desc: '速度优化, SEO, Core Web Vitals' },
  { icon: Globe, title: '部署', desc: 'Vercel, AWS, Docker, CI/CD' },
  { icon: Cpu, title: 'AI 集成', desc: 'LLMs, 提示工程, AI 工作流' },
  { icon: Layout, title: '响应式', desc: '移动优先, 自适应布局' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-gradient">关于我</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              我是一名自学成才的开发者和设计师，拥有超过 10 年构建数字化产品的经验。我坚信简洁、性能和以用户为中心的设计。
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              我的编程之旅始于对创意编程的热爱，并逐渐演变为产品开发的全栈方法。我喜欢在设计和技术的交汇点工作。
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border border-white/10">
            <h3 className="text-xl font-bold mb-6">工作经历</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium">高级产品设计师</h4>
                  <p className="text-sm text-muted-foreground">TechFlow Inc.</p>
                </div>
                <span className="text-xs text-muted-foreground">2022 — 至今</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium">全栈开发工程师</h4>
                  <p className="text-sm text-muted-foreground">Creative Studio</p>
                </div>
                <span className="text-xs text-muted-foreground">2020 — 2022</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium">UI 设计师</h4>
                  <p className="text-sm text-muted-foreground">自由职业</p>
                </div>
                <span className="text-xs text-muted-foreground">2018 — 2020</span>
              </div>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-8">专业技能</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <skill.icon className="w-8 h-8 mb-4 text-muted-foreground group-hover:text-white transition-colors" />
              <h4 className="font-bold mb-2">{skill.title}</h4>
              <p className="text-sm text-muted-foreground">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
