import Link from "next/link"
import { ArrowRight, BarChart3, BrainCircuit, LineChart, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-indigo-500/30">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/60 dark:bg-slate-950/60 backdrop-blur-md transition-all">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <LineChart className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              FinanceAI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">How it works</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:flex hover:bg-indigo-50 dark:hover:bg-indigo-950/50">
                Log in
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-36 md:pb-40">
          {/* Background Gradients & Effects */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 -mr-48 -mt-48 h-[600px] w-[600px] rounded-full bg-indigo-600/20 blur-3xl opacity-50 mix-blend-multiply dark:bg-indigo-600/30 dark:opacity-40 animate-pulse" />
            <div className="absolute bottom-0 left-0 -ml-48 -mb-48 h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-3xl opacity-50 mix-blend-multiply dark:bg-blue-600/30 dark:opacity-40" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] dark:opacity-20" />
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/50 px-4 py-1.5 text-sm font-medium text-indigo-800 dark:border-indigo-800/50 dark:bg-indigo-900/20 dark:text-indigo-300 mb-8 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>Next-Generation Wealth Management</span>
            </div>
            
            <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl md:text-7xl lg:text-8xl mb-8">
              Intelligent Wealth, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">Powered by AI.</span>
            </h1>
            
            <p className="max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
              Supercharge your portfolio with machine learning insights, automated rebalancing, and professional-grade sentiment analysis designed for the modern investor.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 rounded-full h-14 px-8 text-base group">
                  Start Investing Smart
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-base border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900">
                  View Demo Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white dark:bg-slate-900 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
                Everything you need to outperform the market
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Our platform leverages institutional-grade machine learning models to give retail investors the ultimate edge.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-8 shadow-sm hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-800/50 transition-all duration-300 overflow-hidden">
                <div className="absolute right-0 top-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
                <div className="h-12 w-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Predictive ML Pricing</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Our neural networks analyze thousands of data points daily to forecast stock trends and price movements with high accuracy.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-8 shadow-sm hover:shadow-xl hover:cyan-200 dark:hover:border-cyan-800/50 transition-all duration-300 overflow-hidden">
                <div className="absolute right-0 top-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl group-hover:bg-cyan-500/20 transition-colors" />
                <div className="h-12 w-12 rounded-xl bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Smart Rebalancing</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Automated portfolio analysis instantly alerts you when your asset allocation drifts from your optimal risk profile.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-8 shadow-sm hover:shadow-xl hover:purple-200 dark:hover:border-purple-800/50 transition-all duration-300 overflow-hidden">
                <div className="absolute right-0 top-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-purple-500/10 blur-2xl group-hover:bg-purple-500/20 transition-colors" />
                <div className="h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Real-time Sentiment</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Stay ahead of the curve with NLP algorithms that scan global news and social media to gauge market sentiment instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 z-0 bg-indigo-600 dark:bg-indigo-900">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30 mix-blend-overlay" />
          </div>
          <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Ready to transform your portfolio?
            </h2>
            <p className="text-lg text-indigo-100 max-w-2xl mx-auto mb-10">
              Join thousands of forward-thinking investors who are already leveraging the power of Artificial Intelligence to grow their wealth.
            </p>
            <Link href="/register">
              <Button size="lg" variant="secondary" className="rounded-full h-14 px-10 text-lg font-medium text-indigo-600 hover:text-indigo-700 bg-white hover:bg-slate-50 shadow-xl">
                Create Free Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <LineChart className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold text-slate-900 dark:text-white tracking-tight">FinanceAI</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} FinanceAI Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
