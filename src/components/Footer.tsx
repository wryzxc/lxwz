import { ChevronRight, BookOpen, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border-default mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-accent-primary" />
              <span className="text-sm font-semibold">Pandas Bootcamp</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              面向 AI 时代的数据分析技能实战训练平台。
              通过真实业务场景项目，系统掌握数据处理全流程。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">特训项目</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/project/1" className="text-sm text-text-secondary hover:text-accent-primary transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3" /> 电商销售数据质检
                </Link>
              </li>
              <li>
                <Link href="/project/3" className="text-sm text-text-secondary hover:text-accent-primary transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3" /> RFM 用户价值分层
                </Link>
              </li>
              <li>
                <Link href="/project/6" className="text-sm text-text-secondary hover:text-accent-primary transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3" /> 金融反欺诈特征工程
                </Link>
              </li>
              <li>
                <Link href="/project/10" className="text-sm text-text-secondary hover:text-accent-primary transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3" /> 自动化分析报告
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">平台特性</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <CheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                VS Code 同款代码编辑器
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <CheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                真实业务模拟数据集
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <CheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                详细答案解析与业务解读
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock className="w-4 h-4 text-accent-primary flex-shrink-0" />
                随时随地反复练习
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-default pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            Pandas 数据分析特训营 - 让数据驱动决策
          </p>
          <p className="text-xs text-text-muted">
            Built with Next.js + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
