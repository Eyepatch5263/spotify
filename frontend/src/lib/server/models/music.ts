import "server-only";

import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const songSchema = new Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    imageUrl: { type: String, required: true },
    audioUrl: { type: String, required: true },
    duration: { type: Number, required: true },
    albumId: {
      type: Schema.Types.ObjectId,
      ref: "Album",
      default: null,
    },
  },
  { timestamps: true },
);

const albumSchema = new Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    imageUrl: { type: String, required: true },
    releaseYear: { type: Number, required: true },
    songs: [{ type: Schema.Types.ObjectId, ref: "Song" }],
  },
  { timestamps: true },
);

export type SongDocument = InferSchemaType<typeof songSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type AlbumDocument = InferSchemaType<typeof albumSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Song = (models.Song as mongoose.Model<SongDocument> | undefined)
  ?? model<SongDocument>("Song", songSchema);
export const Album = (models.Album as mongoose.Model<AlbumDocument> | undefined)
  ?? model<AlbumDocument>("Album", albumSchema);
