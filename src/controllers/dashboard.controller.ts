import { Request, Response } from "express";
import * as dashboardService from "../services/dashboard.services";

export const getSummary = async (req: Request, res: Response) => {
  try {
    const data = await dashboardService.getSummary();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getCategoryBreakdown = async (req: Request, res: Response) => {
  try {
    const data = await dashboardService.getCategoryBreakdown();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getMonthlyTrends = async (req: Request, res: Response) => {
  try {
    const data = await dashboardService.getMonthlyTrends();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecentActivity = async (req: Request, res: Response) => {
  try {
    const data = await dashboardService.getRecentActivity();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
