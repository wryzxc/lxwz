import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import CodeEditor from "@/components/CodeEditor";
import DatasetViewer from "@/components/DatasetViewer";
import CodeBlock from "@/components/CodeBlock";
import { getProjectById, projects } from "@/data/projects";
import { BookOpen, Lightbulb, Tag, Target, AlertCircle } from "lucide-react";

interface ProjectDetailProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({
    id: String(p.id),
  }));
}

const difficultyColors = {
  "入门": "bg-accent-primary/10 text-accent-primary border-accent-primary/20",
  "进阶": "bg-accent-secondary/10 text-accent-secondary border-accent-secondary/20",
  "高级": "bg-accent-destructive/10 text-accent-destructive border-accent-destructive/20",
};

export default async function ProjectDetail({ params }: ProjectDetailProps) {
  const resolvedParams = await params;
  const projectId = parseInt(resolvedParams.id, 10);
  const project = getProjectById(projectId);

  if (!project) {
    notFound();
  }

  const badgeClass = difficultyColors[project.difficulty];

  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />
      <div className="flex pt-16">
        <Sidebar currentId={project.id} />

        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto px-6 py-10">
            {/* Project Header */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono text-text-muted">
                  PROJECT {String(project.id).padStart(2, "0")}
                </span>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${badgeClass}`}>
                  {project.difficulty}
                </span>
              </div>

              <h1 className="text-h1 font-bold text-text-primary mb-2">
                {project.title}
              </h1>
              <p className="text-xs text-text-muted font-mono mb-4">
                {project.titleEn}
              </p>
              <p className="text-body text-text-secondary leading-relaxed max-w-3xl">
                {project.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/5 text-accent-primary/80 border border-accent-primary/10"
                  >
                    <Tag className="w-3 h-3" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Background */}
            <div className="mb-10 p-6 rounded-xl bg-bg-secondary border border-border-default">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-accent-primary" />
                <h2 className="text-lg font-semibold text-text-primary">项目背景</h2>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {project.background}
              </p>
            </div>

            {/* Dataset Viewer */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-accent-primary" />
                <h2 className="text-lg font-semibold text-text-primary">模拟数据集</h2>
              </div>
              <DatasetViewer csv={project.dataset.csv} json={project.dataset.json} />
            </div>

            {/* Code Editor */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 text-accent-primary" />
                <h2 className="text-lg font-semibold text-text-primary">代码练习区</h2>
              </div>
              <p className="text-sm text-text-secondary mb-4">
                在下方编辑器中编写你的 Pandas 代码。可记录笔记、编写伪代码，参考答案在下方。
              </p>
              <CodeEditor initialCode={`import pandas as pd\nimport numpy as np\n\n# 在此编写你的代码\n# 项目: ${project.title}\n\ndf = pd.read_csv('data.csv')\n`} />
            </div>

            {/* Reference Answer */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-4 h-4 text-accent-secondary" />
                <h2 className="text-lg font-semibold text-text-primary">参考答案</h2>
              </div>
              <CodeBlock code={project.answer} title="reference_solution.py" />
            </div>

            {/* Business Insight */}
            <div className="mb-10 p-6 rounded-xl bg-bg-secondary border border-border-default">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-accent-primary" />
                <h2 className="text-lg font-semibold text-text-primary">业务解读</h2>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {project.businessInsight}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
