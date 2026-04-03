import Record from "../models/record.model";
import {
  CreateRecordInput,
  UpdateRecordInput,
} from "../validators/record.schema";

export const createRecord = async (data: CreateRecordInput, userId: string) => {
  return Record.create({
    ...data,
    date: new Date(data.date),
    createdBy: userId,
  });
};

export const getRecords = async (query: any, userId: string) => {
  const filter: any = {};

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.startDate && query.endDate) {
    filter.date = {
      $gte: new Date(query.startDate),
      $lte: new Date(query.endDate),
    };
  }

  const page = parseInt(query.page as string) || 1;
  const limit = parseInt(query.limit as string) || 10;
  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    Record.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
    Record.countDocuments(filter),
  ]);

  return {
    data: records,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const updateRecord = async (id: string, data: UpdateRecordInput) => {
  return Record.findByIdAndUpdate(id, data, { new: true });
};

export const deleteRecord = async (id: string) => {
  return Record.findByIdAndDelete(id);
};
