import { Request } from "express";

export interface AuthRequest<TParams = any> extends Request<TParams> {
  user?: {
    id: string;
    role: string;
  };
}
export type Params = {
  id: string;
};
