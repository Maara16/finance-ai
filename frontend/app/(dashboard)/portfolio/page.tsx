"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getPortfolios, createPortfolio, getTransactions } from "@/services/api"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Loader2, Plus } from "lucide-react"

export default function PortfolioPage() {
  const queryClient = useQueryClient()
  const [selectedPortfolioId, setSelectedPortfolioId] = useState<string | null>(
    null,
  )
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newPortfolioName, setNewPortfolioName] = useState("")
  const [newPortfolioDesc, setNewPortfolioDesc] = useState("")

  const { data: portfolios, isLoading: portfoliosLoading } = useQuery({
    queryKey: ["portfolios"],
    queryFn: getPortfolios,
  })

  const activePortfolioId = selectedPortfolioId || portfolios?.[0]?.portfolio_id

  const { data: transactions, isLoading: txLoading } = useQuery({
    queryKey: ["transactions", activePortfolioId],
    queryFn: () => getTransactions(activePortfolioId as string),
    enabled: !!activePortfolioId,
  })

  const createMutation = useMutation({
    mutationFn: (data: { name: string; description: string }) =>
      createPortfolio(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["portfolios"] })
      setIsDialogOpen(false)
      setNewPortfolioName("")
      setNewPortfolioDesc("")
    },
  })

  const handleCreatePortfolio = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate({
      name: newPortfolioName,
      description: newPortfolioDesc,
    })
  }

  if (portfoliosLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolios</h1>
          <p className="text-muted-foreground mt-2">
            Manage your investment portfolios and track performance.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Portfolio
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Portfolio</DialogTitle>
              <DialogDescription>
                Create a new investment portfolio to organize your assets.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreatePortfolio} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Portfolio Name</Label>
                <Input
                  id="name"
                  value={newPortfolioName}
                  onChange={(e) => setNewPortfolioName(e.target.value)}
                  required
                  placeholder="e.g. Retirement Fund"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                  id="description"
                  value={newPortfolioDesc}
                  onChange={(e) => setNewPortfolioDesc(e.target.value)}
                  placeholder="e.g. Long-term aggressive growth"
                />
              </div>
              <DialogFooter>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending
                    ? "Creating..."
                    : "Create Portfolio"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {!portfolios || portfolios.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
          <div className="rounded-full bg-muted p-3 mb-4">
            <Plus className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium">No portfolios found</h3>
          <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Create your first portfolio to start tracking your investments and
            analyzing your performance.
          </p>
          <Button onClick={() => setIsDialogOpen(true)}>
            Create Portfolio
          </Button>
        </Card>
      ) : (
        <div className="space-y-8">
          <div className="w-[300px]">
            <Select
              value={activePortfolioId}
              onValueChange={setSelectedPortfolioId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a portfolio" />
              </SelectTrigger>
              <SelectContent>
                {portfolios.map((p: any) => (
                  <SelectItem key={p.portfolio_id} value={p.portfolio_id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolios
              .filter((p: any) => p.portfolio_id === activePortfolioId)
              .map((p: any) => (
                <Card key={p.portfolio_id} className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>{p.name}</CardTitle>
                    <CardDescription>
                      {p.description || "No description provided."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Total Equity
                        </p>
                        <p className="text-2xl font-bold">
                          ${Number(p.total_value).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Available Cash
                        </p>
                        <p className="text-2xl font-bold">
                          ${Number(p.cash_balance).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Transactions</CardTitle>
              <CardDescription>
                Recent transaction history for this portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              {txLoading ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : !transactions || transactions.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No transactions found for this portfolio.
                </div>
              ) : (
                <div className="border rounded-md">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Type</th>
                        <th className="px-4 py-3 font-medium">Symbol</th>
                        <th className="px-4 py-3 font-medium text-right">
                          Quantity
                        </th>
                        <th className="px-4 py-3 font-medium text-right">
                          Price
                        </th>
                        <th className="px-4 py-3 font-medium text-right">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx: any) => (
                        <tr
                          key={tx.transaction_id}
                          className="border-b last:border-0 hover:bg-muted/50 transition-colors"
                        >
                          <td className="px-4 py-3">
                            {new Date(tx.transaction_date).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${tx.transaction_type === "BUY" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}
                            >
                              {tx.transaction_type}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-medium">{tx.symbol}</td>
                          <td className="px-4 py-3 text-right">
                            {tx.quantity}
                          </td>
                          <td className="px-4 py-3 text-right">
                            ${Number(tx.price_per_share).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right font-medium">
                            $
                            {(tx.quantity * Number(tx.price_per_share)).toFixed(
                              2,
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
