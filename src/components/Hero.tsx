import { Terminal, BookOpen, Code2, TrendingUp } from "lucide-react";

const stats = [
  { icon: Terminal, label: "实战项目", value: "10" },
  { icon: Code2, label: "代码练习", value: "100%" },
  { icon: BookOpen, label: "详细解析", value: "每课" },
  { icon: TrendingUp, label: "覆盖技能", value: "30+" },
];

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-start">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-primary/5 border border-accent-primary/10 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
              <span className="text-xs font-medium text-accent-primary tracking-wide">
                交互式学习平台
              </span>
            </div>

            <h1 className="text-display font-extrabold text-text-primary leading-none mb-6">
              Pandas
              <br />
              <span className="text-accent-primary">数据分析</span>
              <br />
              特训营
            </h1>

            <p className="text-body-lg text-text-secondary leading-relaxed mb-10 max-w-lg">
              10 个真实业务场景项目，涵盖数据质检、特征工程、异常检测、自动化报告。
              在 VS Code 同款编辑器中编写代码，获得即时反馈与深度业务解读。
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 h-12 rounded-xl bg-accent-primary text-bg-primary text-sm font-semibold hover:bg-accent-primary/90 transition-all duration-150 active:scale-98"
              >
                开始学习
                <Terminal className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 h-12 rounded-xl border border-border-default text-text-primary text-sm font-semibold hover:bg-bg-hover transition-all duration-150"
              >
                浏览项目
              </a>
            </div>
          </div>

          <div className="lg:pt-8">
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-xl bg-bg-secondary border border-border-default"
                >
                  <stat.icon className="w-5 h-5 text-accent-primary mb-3" />
                  <div className="text-2xl font-bold text-text-primary mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
