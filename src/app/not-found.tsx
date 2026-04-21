import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />
      <main className="flex items-center justify-center min-h-[80vh] px-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-destructive/10 border border-accent-destructive/20 mb-6">
            <AlertCircle className="w-8 h-8 text-accent-destructive" />
          </div>
          <h1 className="text-h1 font-bold text-text-primary mb-2">404</h1>
          <p className="text-body text-text-secondary mb-8">项目不存在或已被移除</p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 h-12 rounded-xl bg-accent-primary text-bg-primary text-sm font-semibold hover:bg-accent-primary/90 transition-all">
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
