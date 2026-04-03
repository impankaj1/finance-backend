import mongoose, { Document, Schema } from "mongoose";

export interface IRecord extends Document {
  amount: number;
  type: "income" | "expense";
  category: string;
  date: Date;
  notes?: string;
  createdBy: mongoose.Types.ObjectId;
}

const recordSchema = new Schema<IRecord>(
  {
    amount: { type: Number, required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    notes: { type: String },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model<IRecord>("Record", recordSchema);
