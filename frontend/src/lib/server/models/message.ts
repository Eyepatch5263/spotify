import "server-only";

import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const messageSchema = new Schema(
  {
    senderId: { type: String, required: true },
    receiverId: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true },
);

export type MessageDocument = InferSchemaType<typeof messageSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Message = (models.Message as mongoose.Model<MessageDocument> | undefined)
  ?? model<MessageDocument>("Message", messageSchema);
