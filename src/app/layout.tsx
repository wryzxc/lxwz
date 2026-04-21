import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pandas 数据分析特训营 | Pandas Data Analytics Bootcamp",
  description: "10 个真实业务场景项目，系统掌握 Pandas 数据处理、特征工程与数据清洗技能",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
