import { Response } from "express"
import { AuthRequest } from "../middleware/auth.middleware"
import alertService from "../services/alert.service"

export class AlertController {
  async getAlerts(req: AuthRequest, res: Response) {
    try {
      const alerts = await alertService.getAlerts(req.user.id)
      res.status(200).json(alerts)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching alerts" })
    }
  }

  async createAlert(req: AuthRequest, res: Response) {
    try {
      const { symbol, targetPrice, alertType } = req.body
      const alert = await alertService.createAlert(
        req.user.id,
        symbol,
        targetPrice,
        alertType,
      )
      res.status(201).json(alert)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error creating alert" })
    }
  }

  async deleteAlert(req: AuthRequest, res: Response) {
    try {
      const alertId = req.params.id as string
      const deleted = await alertService.deleteAlert(req.user.id, alertId)
      if (!deleted) return res.status(404).json({ message: "Alert not found" })
      res.status(200).json({ message: "Alert deleted" })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error deleting alert" })
    }
  }
}

export default new AlertController()
