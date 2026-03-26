"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuthStore } from "@/store/useAuthStore"
import { register as registerApi } from "../../services/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff, Activity, ArrowRight } from "lucide-react"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const { login } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await registerApi({ email, password, fullName })
      login(response.user, response.token)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to register")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full bg-[#242129] font-sans">
      {/* Left Side - Decorative/Brand */}
      <div className="hidden lg:flex w-1/2 flex-col relative overflow-hidden p-12 text-white">
        <div className="absolute top-12 left-12 text-sm text-gray-400 z-10 font-light tracking-wide">
          Global payments made simple – online payment solutions for you.
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5 pointer-events-none" />

        <div className="flex-1 flex flex-col justify-center items-center z-10 w-full max-w-lg mx-auto mt-16">
          <h1 className="text-5xl lg:text-[4.5rem] font-medium tracking-tight text-center leading-[1.05] mb-16">
            Manage <br /> your money
          </h1>

          {/* Abstract Phone Mockup representing the image */}
          <div className="relative w-[280px] h-[480px] bg-[#0A0A0F] rounded-[2.5rem] border-[4px] border-[#2A2A35] shadow-2xl overflow-hidden flex flex-col rotate-[-5deg] hover:rotate-0 transition-transform duration-500 will-change-transform z-20">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#2A2A35] rounded-b-xl z-20" />
            
            <div className="p-6 pt-12 flex-1 flex flex-col space-y-4">
               <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Week 6-10 July</div>
               <div className="text-[2.5rem] leading-none font-medium text-white tracking-tight">897.00<span className="text-lg text-gray-400 align-top ml-1">€</span></div>
               
               {/* Mock Chart */}
               <div className="flex items-end justify-between h-28 mt-4 pt-4 border-b border-white/10 pb-4 relative">
                 <div className="absolute left-0 bottom-12 w-full h-[1px] bg-white/10 border-dashed border-b border-white/20" />
                 {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                   <div key={i} className="w-[14px] bg-gradient-to-t from-red-600 to-orange-500 rounded-sm relative group" style={{ height: `${h}%` }}>
                      {i === 6 && <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />}
                   </div>
                 ))}
               </div>

               <div className="text-xs font-semibold mt-4 text-white/90">Category</div>
               {/* Mock Categories */}
               <div className="flex space-x-3 pt-2">
                  <div className="w-1/2 h-28 rounded-2xl bg-[#1C1C28] border border-white/5 p-3 flex flex-col justify-between overflow-hidden relative">
                    <div className="text-sm font-medium text-white z-10">785.00</div>
                    <div className="text-[10px] text-gray-400 z-10 flex flex-col justify-end h-full mt-2">
                      <div className="h-5 w-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-1"><Activity size={10} /></div>
                      Travel
                    </div>
                  </div>
                  <div className="w-1/2 h-28 rounded-2xl bg-[#1C1C28] border border-white/5 p-3 flex flex-col justify-between overflow-hidden relative">
                    <div className="text-sm font-medium text-white z-10">950.00</div>
                    <div className="text-[10px] text-gray-400 z-10 flex flex-col justify-end h-full mt-2">
                      <div className="h-5 w-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mb-1"><Activity size={10} /></div>
                      Shopping
                    </div>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
        </div>
        
        {/* Footer info icon */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
           <div className="w-8 h-8 rounded-full border border-orange-500 flex items-center justify-center text-orange-500">
             <span className="text-xs">π</span>
           </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 bg-white dark:bg-tradup-card lg:rounded-l-[2.5rem] flex flex-col relative z-20 overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex justify-between items-center p-8 md:p-12">
           <div className="flex items-center space-x-3">
             <div className="w-6 h-6 rounded-full border-[3px] border-orange-500 relative flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-tr from-orange-400 to-purple-500 opacity-80" />
             </div>
             <span className="text-xl font-bold tracking-tight text-black dark:text-white">Finance AI</span>
           </div>
           <Link href="/login" className="text-sm font-medium text-gray-500 hover:text-black dark:hover:text-white transition-colors flex items-center gap-2">
             <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center pb-[2px] opacity-70">
                <span className="text-[10px]">👤</span>
             </div>
             Sign In
           </Link>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-20 lg:px-28 max-w-xl mx-auto w-full py-12">
          <h2 className="text-4xl md:text-5xl font-medium mb-12 text-black dark:text-white tracking-tight">Sign Up</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="text-sm font-medium text-destructive bg-destructive/10 p-3 rounded-xl border border-destructive/20">
                {error}
              </div>
            )}
            
            <div className="space-y-5">
              <div className="relative">
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Full Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-full px-6 py-7 bg-transparent border-gray-300 dark:border-gray-700 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-0 dark:text-white shadow-sm"
                />
              </div>

              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-full px-6 py-7 bg-transparent border-gray-300 dark:border-gray-700 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-0 dark:text-white shadow-sm"
                />
              </div>

              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-full px-6 py-7 bg-transparent border-gray-300 dark:border-gray-700 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-0 dark:text-white shadow-sm pr-14"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-2"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex justify-start pt-1 pl-4">
              <Link href="/login" className="text-sm font-medium text-[#FF5A5F] hover:text-[#ff7276] transition-colors">
                Already have an account? Login here
              </Link>
            </div>

            <div className="pt-6">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full rounded-full py-7 bg-gradient-to-r from-[#FF4E20] to-[#E91E63] hover:opacity-90 transition-opacity text-white text-lg font-medium shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] border-0 flex items-center justify-center space-x-2 group"
              >
                {!isLoading && <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform font-light" />}
                <span>{isLoading ? "Creating Account..." : "Sign Up"}</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-8 md:p-12 flex justify-between items-center text-xs text-gray-400 font-medium tracking-wide w-full mt-auto">
          <div>© 2005-2026 Finance AI Inc.</div>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-gray-600 dark:hover:text-white transition-colors">Contact Us</Link>
            <Link href="#" className="hover:text-gray-600 dark:hover:text-white transition-colors">English ⌄</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
