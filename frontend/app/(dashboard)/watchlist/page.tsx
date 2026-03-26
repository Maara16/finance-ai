"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  getWatchlists,
  createWatchlist,
  getWatchlistItems,
  addWatchlistItem,
  removeWatchlistItem,
  getQuote,
} from "@/services/api"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
import {
  Loader2,
  Plus,
  Trash2,
  TrendingUp,
  TrendingDown,
  Star,
} from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"

// Individual item component to fetch quotes independently
function WatchlistItemRow({
  item,
  watchlistId,
}: {
  item: any
  watchlistId: string
}) {
  const queryClient = useQueryClient()
  const { data: quote, isLoading } = useQuery({
    queryKey: ["quote", item.symbol],
    queryFn: () => getQuote(item.symbol),
  })

  const removeMutation = useMutation({
    mutationFn: () => removeWatchlistItem(watchlistId, item.symbol),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["watchlistItems", watchlistId],
      })
    },
  })

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors bg-card">
      <div className="flex items-center space-x-4">
        <div className="bg-primary/10 p-2 rounded-full">
          <Star className="h-5 w-5 text-primary" />
        </div>
        <div>
          <div className="font-bold text-lg">{item.symbol}</div>
        </div>
      </div>

      <div className="flex items-center space-x-8">
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground mr-8" />
        ) : quote ? (
          <div className="text-right flex items-center space-x-6">
            <div>
              <div className="font-medium">
                ${Number(quote.price).toFixed(2)}
              </div>
              <div
                className={`text-xs flex items-center justify-end ${quote.change >= 0 ? "text-green-500" : "text-red-500"}`}
              >
                {quote.change >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {quote.change > 0 ? "+" : ""}
                {Number(quote.change).toFixed(2)} (
                {Number(quote.changePercent).toFixed(2)}%)
              </div>
            </div>
          </div>
        ) : (
          <div className="text-muted-foreground text-sm mr-8">
            Data unavailable
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          onClick={() => removeMutation.mutate()}
          disabled={removeMutation.isPending}
        >
          {removeMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  )
}

export default function WatchlistPage() {
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [newSymbol, setNewSymbol] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newListName, setNewListName] = useState("")

  const { data: watchlists, isLoading: listsLoading } = useQuery({
    queryKey: ["watchlists"],
    queryFn: getWatchlists,
    enabled: !!user,
  })

  const activeWatchlist = watchlists?.[0]

  const { data: items, isLoading: itemsLoading } = useQuery({
    queryKey: ["watchlistItems", activeWatchlist?.watchlist_id],
    queryFn: () => getWatchlistItems(activeWatchlist.watchlist_id),
    enabled: !!activeWatchlist?.watchlist_id,
  })

  const createListMutation = useMutation({
    mutationFn: (name: string) => createWatchlist({ name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlists"] })
      setIsDialogOpen(false)
      setNewListName("")
    },
  })

  const addItemMutation = useMutation({
    mutationFn: (symbol: string) =>
      addWatchlistItem(activeWatchlist.watchlist_id, symbol),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["watchlistItems", activeWatchlist.watchlist_id],
      })
      setNewSymbol("")
    },
  })

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault()
    createListMutation.mutate(newListName)
  }

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (newSymbol.trim()) {
      addItemMutation.mutate(newSymbol.trim().toUpperCase())
    }
  }

  if (listsLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Watchlist</h1>
          <p className="text-muted-foreground mt-2">
            Monitor your favorite assets and track their performance.
          </p>
        </div>

        {!activeWatchlist && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Watchlist
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Watchlist</DialogTitle>
                <DialogDescription>
                  Create a tracking list for stocks and crypto.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateList} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Watchlist Name</Label>
                  <Input
                    id="name"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    required
                    placeholder="e.g. Tech Stocks"
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={createListMutation.isPending}>
                    {createListMutation.isPending
                      ? "Creating..."
                      : "Create Watchlist"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {!watchlists || watchlists.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed">
          <div className="rounded-full bg-muted p-3 mb-4">
            <Star className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium">No watchlists found</h3>
          <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Create your first watchlist to start monitoring assets.
          </p>
          <Button onClick={() => setIsDialogOpen(true)}>
            Create Watchlist
          </Button>
        </Card>
      ) : (
        <Card className="shadow-md">
          <CardHeader className="bg-muted/30 border-b">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle>{activeWatchlist.name}</CardTitle>
                <CardDescription>
                  {items?.length || 0} symbols automatically tracked
                </CardDescription>
              </div>
              <form
                onSubmit={handleAddItem}
                className="flex space-x-2 w-full sm:w-auto"
              >
                <Input
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  placeholder="e.g. MSFT, GOOGL"
                  className="w-full sm:w-64"
                />
                <Button
                  type="submit"
                  disabled={addItemMutation.isPending || !newSymbol.trim()}
                >
                  {addItemMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Add"
                  )}
                </Button>
              </form>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {itemsLoading ? (
              <div className="flex justify-center p-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : !items || items.length === 0 ? (
              <div className="text-center text-muted-foreground p-12 flex flex-col items-center">
                <Plus className="h-12 w-12 text-muted/50 mb-4" />
                <p>Your watchlist is empty.</p>
                <p className="text-sm">
                  Search and add symbols above to start tracking.
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-3 bg-muted/10">
                {items.map((item: any) => (
                  <WatchlistItemRow
                    key={item.item_id}
                    item={item}
                    watchlistId={activeWatchlist.watchlist_id}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
