"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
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
  Target,
  Plus,
  Home,
  Plane,
  GraduationCap,
  DollarSign,
  Calendar,
} from "lucide-react"

export default function GoalsPage() {
  const [goals, setGoals] = useState([
    {
      id: "1",
      name: "Retirement Fund",
      icon: "dollar",
      currentAmount: 45000,
      targetAmount: 500000,
      targetDate: "2045-01-01",
    },
    {
      id: "2",
      name: "House Downpayment",
      icon: "home",
      currentAmount: 12000,
      targetAmount: 80000,
      targetDate: "2028-06-15",
    },
    {
      id: "3",
      name: "European Vacation",
      icon: "plane",
      currentAmount: 2500,
      targetAmount: 5000,
      targetDate: "2025-08-01",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newGoal, setNewGoal] = useState({
    name: "",
    targetAmount: "",
    targetDate: "",
  })

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (newGoal.name && newGoal.targetAmount && newGoal.targetDate) {
      setGoals([
        ...goals,
        {
          id: Date.now().toString(),
          name: newGoal.name,
          icon: "target",
          currentAmount: 0,
          targetAmount: Number(newGoal.targetAmount),
          targetDate: newGoal.targetDate,
        },
      ])
      setIsDialogOpen(false)
      setNewGoal({ name: "", targetAmount: "", targetDate: "" })
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "home":
        return <Home className="h-6 w-6 text-blue-500" />
      case "plane":
        return <Plane className="h-6 w-6 text-sky-500" />
      case "education":
        return <GraduationCap className="h-6 w-6 text-purple-500" />
      case "dollar":
        return <DollarSign className="h-6 w-6 text-green-500" />
      default:
        return <Target className="h-6 w-6 text-primary" />
    }
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center">
            <Target className="h-8 w-8 mr-3 text-primary" />
            Financial Goals
          </h1>
          <p className="text-muted-foreground">
            Track your progress towards major life milestones.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Define a target amount and date for your new objective.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddGoal} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Goal Name</Label>
                <Input
                  id="name"
                  value={newGoal.name}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, name: e.target.value })
                  }
                  required
                  placeholder="e.g. New Car"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Target Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newGoal.targetAmount}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, targetAmount: e.target.value })
                  }
                  required
                  placeholder="25000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Target Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, targetDate: e.target.value })
                  }
                  required
                />
              </div>
              <DialogFooter>
                <Button type="submit">Add Goal</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const progress = Math.min(
            100,
            (goal.currentAmount / goal.targetAmount) * 100,
          )
          return (
            <Card key={goal.id} className="flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-lg font-medium">
                  {goal.name}
                </CardTitle>
                <div className="p-2 bg-muted rounded-full">
                  {getIcon(goal.icon)}
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-3xl font-bold">
                      ${goal.currentAmount.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      of ${goal.targetAmount.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground pt-1">
                    <span>{progress.toFixed(1)}% funded</span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />{" "}
                      {new Date(goal.targetDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t flex gap-2">
                  <Button
                    variant="outline"
                    className="w-full text-xs"
                    size="sm"
                  >
                    Deposit Funds
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs"
                    size="sm"
                  >
                    Adjust Goal
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
