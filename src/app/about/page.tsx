import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, BookOpen, Code2, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />
      <main className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>

          <h1 className="text-h1 font-bold text-text-primary mb-4">关于平台</h1>
          <p className="text-body text-text-secondary leading-relaxed mb-12">
            Pandas 数据分析特训营是一个面向 AI 时代的数据分析技能实战训练平台。
            通过 10 个精心设计的真实业务场景项目，帮助你系统掌握数据处理全流程核心技能。
          </p>

          <div className="space-y-8 mb-12">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-1">真实业务场景</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  每个项目都来源于真实的业务需求，涵盖电商、金融、IoT、游戏等多个行业。
                  你不仅学习技术，更理解技术背后的业务逻辑。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                <Code2 className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-1">交互式代码练习</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  集成 VS Code 同款 Monaco Editor 代码编辑器，支持 Python 语法高亮、
                  代码补全和自动格式化。随时保存和下载你的代码。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-1">详细答案解析</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  每个项目都提供完整的参考答案和详细的业务解读。不仅告诉你怎么做，
                  更解释为什么这样做，培养你的数据分析思维。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-1">反复练习，持续进步</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  学习数据分析不是一蹴而就的。你可以随时回到任意项目，
                  重新编写代码、对比参考答案，巩固所学技能。
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-bg-secondary border border-border-default">
            <h3 className="text-base font-semibold text-text-primary mb-4">技术栈</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["Next.js 15", "TypeScript", "Tailwind CSS", "Monaco Editor", "React 19", "lucide-react"].map((tech) => (
                <div
                  key={tech}
                  className="px-3 py-2 rounded-lg bg-bg-tertiary text-sm text-text-secondary text-center"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
