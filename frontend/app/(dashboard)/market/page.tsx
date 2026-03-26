"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getQuote, searchSymbols } from "@/services/api"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Loader2,
  Search,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"

export default function MarketPage() {
  const { user } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeSymbol, setActiveSymbol] = useState<string | null>("AAPL") // Default

  const {
    data: searchResults,
    isLoading: isSearching,
    refetch: executeSearch,
  } = useQuery({
    queryKey: ["search", searchQuery],
    queryFn: () => searchSymbols(searchQuery),
    enabled: false,
  })

  const { data: quote, isLoading: isQuoteLoading } = useQuery({
    queryKey: ["quote", activeSymbol],
    queryFn: () => getQuote(activeSymbol as string),
    enabled: !!activeSymbol && !!user,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      executeSearch()
    }
  }

  const viewQuote = (symbol: string) => {
    setActiveSymbol(symbol)
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Market Data</h1>
        <p className="text-muted-foreground mt-2">
          Real-time quotes, charts, and market search.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Search & Overview */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Search Markets</CardTitle>
              <CardDescription>Find stocks, ETFs, and crypto</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex space-x-2">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. AAPL, TSLA"
                  className="flex-1"
                />
                <Button type="submit" size="icon" disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </form>

              <div className="mt-6 space-y-4">
                {searchResults && searchResults.length > 0
                  ? searchResults.map((result: any) => (
                      <div
                        key={result.symbol}
                        className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => viewQuote(result.symbol)}
                      >
                        <div>
                          <div className="font-bold">{result.symbol}</div>
                          <div className="text-xs text-muted-foreground">
                            {result.name}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))
                  : searchResults && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No results found.
                      </p>
                    )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Market Indices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Mock indices since backend is mocked */}
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="font-medium">S&P 500</span>
                <div className="text-right">
                  <div>5,100.45</div>
                  <div className="text-xs text-green-500 flex items-center justify-end">
                    <TrendingUp className="h-3 w-3 mr-1" /> +0.8%
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="font-medium">NASDAQ</span>
                <div className="text-right">
                  <div>16,020.12</div>
                  <div className="text-xs text-green-500 flex items-center justify-end">
                    <TrendingUp className="h-3 w-3 mr-1" /> +1.2%
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">DOW JONES</span>
                <div className="text-right">
                  <div>39,200.78</div>
                  <div className="text-xs text-red-500 flex items-center justify-end">
                    <TrendingDown className="h-3 w-3 mr-1" /> -0.2%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Selected Quote Details */}
        <div className="lg:col-span-2">
          {activeSymbol ? (
            <Card className="h-full">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-3xl">{activeSymbol}</CardTitle>
                    <CardDescription className="text-lg mt-1">
                      Stock Equity
                    </CardDescription>
                  </div>
                  {isQuoteLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  ) : quote ? (
                    <div className="text-right">
                      <div className="text-4xl font-bold">
                        ${Number(quote.price).toFixed(2)}
                      </div>
                      <div
                        className={`flex items-center justify-end text-lg mt-1 ${quote.change >= 0 ? "text-green-500" : "text-red-500"}`}
                      >
                        {quote.change >= 0 ? (
                          <TrendingUp className="h-5 w-5 mr-1" />
                        ) : (
                          <TrendingDown className="h-5 w-5 mr-1" />
                        )}
                        {quote.change > 0 ? "+" : ""}
                        {Number(quote.change).toFixed(2)} (
                        {Number(quote.changePercent).toFixed(2)}%)
                      </div>
                    </div>
                  ) : null}
                </div>
              </CardHeader>

              <Tabs defaultValue="overview" className="w-full">
                <div className="px-6">
                  <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0">
                    <TabsTrigger
                      value="overview"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="chart"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent"
                    >
                      Interactive Chart
                    </TabsTrigger>
                    <TabsTrigger
                      value="news"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent"
                    >
                      Recent News
                    </TabsTrigger>
                  </TabsList>
                </div>

                <CardContent className="pt-6">
                  <TabsContent value="overview" className="mt-0">
                    {quote && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Volume
                          </p>
                          <p className="text-lg font-semibold">
                            {Number(quote.volume).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Market Cap
                          </p>
                          <p className="text-lg font-semibold">-</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            P/E Ratio
                          </p>
                          <p className="text-lg font-semibold">-</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            52W High
                          </p>
                          <p className="text-lg font-semibold">-</p>
                        </div>
                      </div>
                    )}
                    <div className="mt-12 p-8 border rounded-lg bg-muted/30 text-center">
                      <p className="text-muted-foreground">
                        Trading options and deep analytics will be enabled soon.
                      </p>
                      <Button className="mt-4" variant="outline">
                        Add to Watchlist
                      </Button>
                    </div>
                  </TabsContent>
                  <TabsContent
                    value="chart"
                    className="mt-0 h-[400px] flex items-center justify-center border rounded-lg"
                  >
                    <p className="text-muted-foreground">
                      Advanced TradingView integration pending...
                    </p>
                  </TabsContent>
                  <TabsContent
                    value="news"
                    className="mt-0 h-[400px] flex flex-col items-center justify-center border rounded-lg"
                  >
                    <p className="text-muted-foreground">
                      No recent news available for {activeSymbol}
                    </p>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          ) : (
            <div className="h-full flex items-center justify-center border-2 border-dashed rounded-xl p-12 text-center text-muted-foreground">
              Please search and select a symbol to view detailed market data.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
