import { Request, Response } from "express";
import * as authService from "../services/auth.services";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await authService.registerUser(req.body);
    const { password: _, ...userObj } = user.toObject();

    res.status(201).json({
      message: "User registered successfully",
      user: userObj,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    const { password: _, ...userObj } = user.toObject();

    res.json({
      message: "Login successful",
      user: userObj,
      token,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
