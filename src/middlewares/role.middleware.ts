import { Response, NextFunction } from "express";
import { AuthRequest } from "../types/express";

export const authorize = (roles: ("viewer" | "analyst" | "admin")[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role as any)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};
