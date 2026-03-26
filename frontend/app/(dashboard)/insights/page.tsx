"use client"

import { useState } from "react"
import { useQuery, useMutation } from "@tanstack/react-query"
import {
  getPortfolios,
  analyzePortfolio,
  getStockScore,
  getSentiment,
  suggestRebalance,
} from "@/services/api"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Loader2,
  BrainCircuit,
  Activity,
  LineChart,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"

export default function InsightsPage() {
  const { user } = useAuthStore()
  const [symbol, setSymbol] = useState("AAPL")
  const [targetRisk, setTargetRisk] = useState("moderate")

  const { data: portfolios } = useQuery({
    queryKey: ["portfolios"],
    queryFn: getPortfolios,
    enabled: !!user,
  })

  const activePortfolio = portfolios?.[0]

  // Mock holding data to send to the ML service
  const mockHoldings = [
    { symbol: "AAPL", quantity: 10, value: 1500 },
    { symbol: "MSFT", quantity: 5, value: 1600 },
    { symbol: "TSLA", quantity: 2, value: 400 },
  ]

  const { data: analysis, isLoading: analyzing } = useQuery({
    queryKey: ["portfolioAnalysis", activePortfolio?.portfolio_id],
    queryFn: () => analyzePortfolio({ holdings: mockHoldings }),
    enabled: !!activePortfolio,
  })

  const { data: score, isLoading: scoring } = useQuery({
    queryKey: ["stockScore", symbol],
    queryFn: () => getStockScore(symbol),
    enabled: !!symbol,
  })

  const { data: sentiment, isLoading: checkingSentiment } = useQuery({
    queryKey: ["stockSentiment", symbol],
    queryFn: () => getSentiment(symbol),
    enabled: !!symbol,
  })

  const rebalanceMutation = useMutation({
    mutationFn: () =>
      suggestRebalance({ holdings: mockHoldings, target_risk: targetRisk }),
  })

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center">
          <BrainCircuit className="h-8 w-8 mr-3 text-primary" />
          AI Insights
        </h1>
        <p className="text-muted-foreground">
          Machine learning driven portfolio analysis and predictions.
        </p>
      </div>

      <Tabs defaultValue="portfolio" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="portfolio">Portfolio Health</TabsTrigger>
          <TabsTrigger value="scoring">Stock Scoring</TabsTrigger>
          <TabsTrigger value="rebalance">Rebalance Engine</TabsTrigger>
        </TabsList>

        {/* Portfolio Content */}
        <TabsContent value="portfolio" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="col-span-1 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Overall Health Score
                </CardTitle>
                <CardDescription>
                  Calculated using diversification and risk factors
                </CardDescription>
              </CardHeader>
              <CardContent>
                {analyzing ? (
                  <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                ) : (
                  <div className="text-center">
                    <div className="text-6xl font-extrabold text-primary mb-2">
                      {analysis?.health_score || 0}
                      <span className="text-2xl text-muted-foreground font-normal">
                        /100
                      </span>
                    </div>
                    <p className="text-sm font-medium px-4 py-1 bg-background rounded-full inline-block border shadow-sm">
                      {analysis?.risk_level} Risk Profile
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="col-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                {analyzing ? (
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-md border-l-4 border-l-yellow-500 bg-muted/40">
                      <div className="flex">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                        <div>
                          <h4 className="font-semibold text-sm">
                            Diversification Warning
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {analysis?.recommendation ||
                              "Analyzing portfolio..."}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-md border-l-4 border-l-green-500 bg-muted/40">
                      <div className="flex">
                        <LineChart className="h-5 w-5 text-green-500 mr-2" />
                        <div>
                          <h4 className="font-semibold text-sm">
                            Sector Allocation
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Your allocation in Technology is outperforming
                            market benchmarks by 4.2%.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Scoring Content */}
        <TabsContent value="scoring" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Stock Analyzer</CardTitle>
              <CardDescription>
                Deep learning evaluation of technicals and sentiment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-8">
                <Input
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  placeholder="AAPL"
                  className="max-w-xs"
                />
                <Button variant="secondary">Analyze</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {scoring || checkingSentiment ? (
                  <div className="col-span-2 flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                          Overall AI Score
                        </h4>
                        <div className="flex items-end">
                          <span className="text-5xl font-bold">
                            {score?.overall_score || 0}
                          </span>
                          <span className="text-xl text-muted-foreground ml-1 mb-1">
                            /100
                          </span>
                        </div>
                        <div className="w-full bg-secondary h-2 mt-4 rounded-full overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full"
                            style={{ width: `${score?.overall_score || 0}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                          <span>Technical</span>
                          <span className="font-medium">
                            {score?.components?.technical || 0}/100
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span>Fundamental</span>
                          <span className="font-medium">
                            {score?.components?.fundamental || 0}/100
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span>Momentum</span>
                          <span className="font-medium">
                            {score?.components?.momentum || 0}/100
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/30 p-6 rounded-xl border">
                      <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                        Sentiment Analysis
                      </h4>

                      <div className="flex items-center space-x-4 mb-4">
                        <div
                          className={`p-3 rounded-full ${sentiment?.classification === "Bullish" ? "bg-green-100 text-green-600" : sentiment?.classification === "Bearish" ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600"}`}
                        >
                          {sentiment?.classification === "Bullish" ? (
                            <TrendingUp className="h-6 w-6" />
                          ) : sentiment?.classification === "Bearish" ? (
                            <TrendingDown className="h-6 w-6" />
                          ) : (
                            <Activity className="h-6 w-6" />
                          )}
                        </div>
                        <div>
                          <div className="text-2xl font-bold">
                            {sentiment?.classification || "Neutral"}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Score: {sentiment?.sentiment_score || 0}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm">
                        News aggregation from top 50 financial outlets indicates
                        a{" "}
                        {sentiment?.classification?.toLowerCase() || "neutral"}{" "}
                        outlook over the next 14 days with{" "}
                        {(sentiment?.confidence || 0) * 100}% confidence.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rebalance Content */}
        <TabsContent value="rebalance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Autonomous Rebalancing</CardTitle>
              <CardDescription>
                Generate target allocation drift adjustments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-6 pt-2">
                <span className="text-sm font-medium">
                  Target Risk Profile:
                </span>
                <div className="flex bg-muted p-1 rounded-md">
                  {["conservative", "moderate", "aggressive"].map((r) => (
                    <button
                      key={r}
                      onClick={() => setTargetRisk(r)}
                      className={`px-4 py-1.5 text-sm rounded-sm capitalize transition-all ${targetRisk === r ? "bg-background shadow-sm font-medium" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>

                <Button
                  onClick={() => rebalanceMutation.mutate()}
                  disabled={rebalanceMutation.isPending}
                  className="ml-auto"
                >
                  {rebalanceMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Activity className="h-4 w-4 mr-2" />
                  )}
                  Generate Strategy
                </Button>
              </div>

              {rebalanceMutation.isSuccess && rebalanceMutation.data ? (
                <div className="mt-8">
                  <h3 className="text-lg font-medium mb-4">Suggested Trades</h3>
                  <div className="border rounded-md divide-y">
                    {rebalanceMutation.data.suggested_trades?.map(
                      (trade: any, idx: number) => (
                        <div
                          key={idx}
                          className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="flex items-center space-x-4">
                            <div
                              className={`px-3 py-1 rounded w-16 text-center text-xs font-bold ${trade.action === "BUY" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                            >
                              {trade.action}
                            </div>
                            <div className="font-bold">{trade.symbol}</div>
                            <div className="text-sm text-muted-foreground">
                              {trade.suggested_quantity} shares
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground md:max-w-md">
                            <ArrowRight className="h-4 w-4 inline mr-2 text-primary" />
                            {trade.reasoning}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <Button>Execute All Trades Automatically</Button>
                  </div>
                </div>
              ) : (
                <div className="py-12 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center mt-8 text-muted-foreground">
                  <BrainCircuit className="h-12 w-12 text-muted mb-4" />
                  <p>
                    Click "Generate Strategy" to let the AI analyze drift and
                    suggest optimizations.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
