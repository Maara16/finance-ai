"use client"

import { useQuery } from "@tanstack/react-query"
import { getPortfolios } from "@/services/api"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot
} from "recharts"
import { useAuthStore } from "@/store/useAuthStore"
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, MousePointerClick, PieChart } from "lucide-react"

const MOCK_CHART_DATA = [
  { name: "Jan", value: 40000 },
  { name: "Feb", value: 65000 },
  { name: "Mar", value: 55000 },
  { name: "Apr", value: 70000 },
  { name: "May", value: 60000 },
  { name: "Jun", value: 85000 },
  { name: "Jul", value: 75000 },
  { name: "Aug", value: 90000 },
  { name: "Sep", value: 120313 },
  { name: "Oct", value: 95000 },
  { name: "Nov", value: 110000 },
  { name: "Dec", value: 80000 },
]

export default function DashboardPage() {
  const { user } = useAuthStore()

  const { data: portfolios } = useQuery({
    queryKey: ["portfolios"],
    queryFn: getPortfolios,
    enabled: !!user,
  })

  return (
    <div className="flex flex-col gap-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-[#1C1C28] p-6 border border-[#2B2B3C]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#A1A1AA] text-sm">Total Value</span>
            <ArrowUpRight className="text-[#A1A1AA] h-4 w-4" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">$90,323</div>
        </div>
        
        <div className="rounded-2xl bg-[#1C1C28] p-6 border border-[#2B2B3C]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#A1A1AA] text-sm">Market Value</span>
            <ArrowUpRight className="text-[#A1A1AA] h-4 w-4" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">$12,900</div>
        </div>

        <div className="rounded-2xl bg-[#1C1C28] p-6 border border-[#2B2B3C]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#A1A1AA] text-sm">Return Rate</span>
            <ArrowUpRight className="text-[#A1A1AA] h-4 w-4" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">$67,313</div>
        </div>
      </div>

      {/* Middle Grid Row: Chart Area + Total Investment Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[420px]">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 rounded-3xl bg-[#1C1C28] border border-[#2B2B3C] p-6 flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-white text-xl font-medium mb-2">Total Value</h2>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-bold text-white">$120,313.32</span>
                <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-semibold text-green-400 mb-1">
                  +6.7%
                </span>
              </div>
            </div>
            <select className="bg-[#11111A] border-[#2B2B3C] text-[#A1A1AA] text-sm rounded-lg px-3 py-1 outline-none">
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </div>

          <div className="flex-1 w-full min-h-0 relative -ml-4 z-10">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={MOCK_CHART_DATA} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2B2B3C" />
                 <XAxis 
                   dataKey="name" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: "#A1A1AA", fontSize: 12 }} 
                   dy={10}
                 />
                 <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: "#A1A1AA", fontSize: 12 }}
                   dx={-10}
                   domain={[0, 140000]}
                   tickFormatter={(val) => val === 0 ? "0" : (val / 1000).toString()}
                 />
                 <Tooltip 
                   contentStyle={{ backgroundColor: "#1C1C28", border: "1px solid #2B2B3C", borderRadius: "8px", color: "white" }}
                   itemStyle={{ color: "white" }}
                 />
                 
                 {/* Cyan Line Background/Comparison */}
                 <Line 
                   type="monotone" 
                   dataKey="value" 
                   stroke="#06B6D4" 
                   strokeWidth={2} 
                   dot={false}
                   strokeOpacity={0.4}
                   activeDot={false}
                   isAnimationActive={false}
                 />
                 
                 {/* Purple Main Line with Gradient Glow effect conceptually */}
                 <Line 
                   type="monotone" 
                   dataKey="value" 
                   stroke="#7C3AED" 
                   strokeWidth={3} 
                   dot={false}
                   activeDot={{ r: 6, fill: "#fff", stroke: "#7C3AED", strokeWidth: 3 }}
                 />
                 {/* Visual Mock of the popup point on Sep */}
                 <ReferenceDot x="Sep" y={120313} r={6} fill="#fff" stroke="#7C3AED" strokeWidth={3} />
               </LineChart>
             </ResponsiveContainer>
             
             {/* Absolutely positioned glowing dot recreation */}
             <div className="absolute top-[35%] right-[25%] hidden lg:flex flex-col items-center">
                 <div className="bg-white text-black text-[10px] font-bold py-1 px-3 rounded-full mb-2 relative">
                   +1.2%
                   <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
                 </div>
                 <div className="w-[1px] h-20 bg-gradient-to-t from-transparent via-purple-400 to-white/50 opacity-50 relative top-1"></div>
             </div>
          </div>
        </div>

        {/* Total Investment Card */}
        <div className="lg:col-span-1 rounded-3xl bg-gradient-to-br from-[#2F1151] via-[#1A1A40] to-[#11111A] border border-[#2B2B3C] p-6 relative overflow-hidden flex flex-col">
           {/* Deep atmospheric glow */}
           <div className="absolute right-0 top-0 h-48 w-48 bg-purple-500/30 blur-3xl rounded-full" />
           <div className="absolute right-10 top-10 h-20 w-20 bg-blue-400/20 blur-2xl rounded-full" />

           <div className="relative z-10">
             <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                   <PieChart className="h-4 w-4 text-purple-200" />
                </div>
                <span className="text-purple-100 font-medium">Total Investment</span>
             </div>
             
             <div className="flex items-end gap-2 mb-8">
                <span className="text-3xl font-bold text-white">$90,313<span className="text-purple-200/50 text-xl">.32</span></span>
                <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-semibold text-green-400 mb-1.5">
                  +6.7%
                </span>
             </div>

             <div className="space-y-4">
                {[
                  { name: "Apple Inc.", value: "$5,729.64", rate: "+ 60.1%", isUp: true },
                  { name: "Shopify", value: "$5,729.64", rate: "- 60.1%", isUp: false },
                  { name: "Apple Inc.", value: "$5,729.64", rate: "- 60.1%", isUp: false },
                  { name: "Apple Inc.", value: "$5,729.64", rate: "+ 60.1%", isUp: true },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                     <span className="text-purple-100/90">{item.name}</span>
                     <div className="flex gap-3">
                        <span className="text-purple-100/60">{item.value}</span>
                        <span className={`w-14 text-right ${item.isUp ? "text-green-400" : "text-red-400"}`}>
                           {item.isUp ? "↑" : "↓"} {item.rate.replace(/[+-]/g, '')}
                        </span>
                     </div>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Stacking Assets */}
        <div className="lg:col-span-2">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-medium text-white">Top Stacking Assets</h3>
             <button className="text-[#A1A1AA] text-sm hover:text-white transition-colors">See all</button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="rounded-2xl bg-[#1C1C28] border border-[#2B2B3C] p-4 flex flex-col justify-between">
                 <div className="flex justify-between items-start mb-6">
                   <div>
                     <div className="text-white font-medium text-sm">Apple Inc.</div>
                     <div className="text-xs text-[#A1A1AA]">Oct 24 - Nov 03</div>
                   </div>
                   <MoreHorizontal className="h-4 w-4 text-[#A1A1AA]" />
                 </div>
                 
                 <div className="flex justify-between items-end">
                   <div>
                     <div className="text-white font-semibold">$123,411</div>
                     <div className="text-xs text-[#A1A1AA]">$110,312</div>
                   </div>
                   <div className="rounded-full bg-green-500/20 px-2 py-0.5 text-[10px] font-semibold text-green-400">
                     +6.7%
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Portfolio Positions */}
        <div className="lg:col-span-1 rounded-3xl bg-[#1C1C28] border border-[#2B2B3C] p-6 h-full">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-medium text-white">Portfolio Positions</h3>
             <MoreHorizontal className="h-4 w-4 text-[#A1A1AA]" />
           </div>
           
           <div className="space-y-2">
             {/* Position 1 */}
             <div className="flex justify-between items-center p-3 rounded-2xl hover:bg-[#2B2B3C]/50 transition-colors">
               <div className="flex gap-3 items-center">
                 <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                   <div className="text-white font-bold opacity-80"></div>
                 </div>
                 <div>
                   <div className="text-sm text-white font-medium">Apple Inc.</div>
                   <div className="text-xs text-[#A1A1AA]">Tech Leader</div>
                 </div>
               </div>
               <div className="text-right">
                 <div className="text-sm text-white font-medium">$90,313</div>
                 <div className="text-xs text-[#A1A1AA]">Total Invest</div>
               </div>
             </div>

             {/* Position 2 (Active/Hovered state reproduction) */}
             <div className="flex justify-between items-center p-3 rounded-2xl bg-[#2B2B3C]/50 border border-[#2B2B3C] relative shadow-lg">
               <div className="flex gap-3 items-center">
                 <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                   <div className="text-white font-bold">T</div>
                 </div>
                 <div>
                   <div className="text-sm text-white font-medium">Tesla Motors</div>
                   <div className="text-xs text-[#A1A1AA]">EV Pioneer</div>
                 </div>
               </div>
               <div className="text-right">
                 <div className="text-sm text-white font-medium">$75,200</div>
                 <div className="text-xs text-[#A1A1AA]">Total Invest</div>
               </div>
               {/* Tiny simulated cursor pointer for the mock look */}
               <MousePointerClick className="absolute bottom-2 right-[90px] h-3 w-3 text-white fill-white -rotate-12" />
             </div>

             {/* Position 3 */}
             <div className="flex justify-between items-center p-3 rounded-2xl hover:bg-[#2B2B3C]/50 transition-colors">
               <div className="flex gap-3 items-center">
                 <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                   <div className="text-white font-bold text-lg">a</div>
                 </div>
                 <div>
                   <div className="text-sm text-white font-medium">Amazon</div>
                   <div className="text-xs text-[#A1A1AA]">E-commerce</div>
                 </div>
               </div>
               <div className="text-right">
                 <div className="text-sm text-white font-medium">$120,150</div>
                 <div className="text-xs text-[#A1A1AA]">Total Invest</div>
               </div>
             </div>

             {/* Position 4 */}
             <div className="flex justify-between items-center p-3 rounded-2xl hover:bg-[#2B2B3C]/50 transition-colors">
               <div className="flex gap-3 items-center">
                 <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                   <div className="h-4 w-4 bg-white/80 grid grid-cols-2 gap-[1px]">
                     <div className="bg-slate-800" />
                     <div className="bg-slate-800" />
                     <div className="bg-slate-800" />
                     <div className="bg-slate-800" />
                   </div>
                 </div>
                 <div>
                   <div className="text-sm text-white font-medium">Microsoft</div>
                   <div className="text-xs text-[#A1A1AA]">Cloud Innovator</div>
                 </div>
               </div>
               <div className="text-right">
                 <div className="text-sm text-white font-medium">$95,800</div>
                 <div className="text-xs text-[#A1A1AA]">Total Invest</div>
               </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  )
}
