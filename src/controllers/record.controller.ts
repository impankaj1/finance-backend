import { Response } from "express";
import { AuthRequest, Params } from "../types/express";
import * as recordService from "../services/record.services";

export const createRecord = async (req: AuthRequest, res: Response) => {
  try {
    const record = await recordService.createRecord(req.body, req.user!.id);

    res.status(201).json(record);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getRecords = async (req: AuthRequest, res: Response) => {
  try {
    const records = await recordService.getRecords(req.query, req.user!.id);

    res.json(records);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateRecord = async (req: AuthRequest<Params>, res: Response) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);

    res.json(record);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteRecord = async (req: AuthRequest<Params>, res: Response) => {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ message: "Record deleted" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
