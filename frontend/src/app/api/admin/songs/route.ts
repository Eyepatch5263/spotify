import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { uploadToCloudinary } from "@/lib/server/cloudinary";
import { PayloadTooLargeError, readFormDataWithLimit } from "@/lib/server/multipart";
import { Album, Song } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxFileSize = 10 * 1024 * 1024;
const maxRequestSize = 21 * 1024 * 1024;
const isUploadedFile = (value: FormDataEntryValue | null): value is File =>
  typeof File !== "undefined" && value instanceof File && value.size > 0;

export async function POST(request: Request) {
  const authorization = await authorizeRequest(request, { admin: true });
  if (!authorization.userId) return authorization.response;

  let formData: FormData;
  try {
    formData = await readFormDataWithLimit(request, maxRequestSize);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return NextResponse.json({ message: "Upload request is too large" }, { status: 413 });
    }
    return NextResponse.json({ message: "Invalid multipart form data" }, { status: 400 });
  }

  const audioFile = formData.get("audioFile");
  const imageFile = formData.get("imageFile");
  const title = String(formData.get("title") ?? "").trim();
  const artist = String(formData.get("artist") ?? "").trim();
  const duration = Number(formData.get("duration"));
  const albumIdValue = String(formData.get("albumId") ?? "").trim();

  if (!isUploadedFile(audioFile) || !isUploadedFile(imageFile)) {
    return NextResponse.json(
      { message: "Please upload all files and images" },
      { status: 400 },
    );
  }
  if (audioFile.size > maxFileSize || imageFile.size > maxFileSize) {
    return NextResponse.json({ message: "Each file must be 10 MB or smaller" }, { status: 413 });
  }
  if (!title || !artist || !Number.isFinite(duration) || duration < 0) {
    return NextResponse.json({ message: "Title, artist, and a valid duration are required" }, { status: 400 });
  }
  if (albumIdValue && !mongoose.isValidObjectId(albumIdValue)) {
    return NextResponse.json({ message: "Invalid album id" }, { status: 400 });
  }

  try {
    await connectDB();
    if (albumIdValue && !(await Album.exists({ _id: albumIdValue }))) {
      return NextResponse.json({ message: "Album not found" }, { status: 404 });
    }
    const [audioUrl, imageUrl] = await Promise.all([
      uploadToCloudinary(audioFile),
      uploadToCloudinary(imageFile),
    ]);
    const song = await Song.create({
      title,
      artist,
      audioUrl,
      imageUrl,
      duration,
      albumId: albumIdValue || null,
    });

    if (albumIdValue) {
      await Album.findByIdAndUpdate(albumIdValue, { $addToSet: { songs: song._id } });
    }
    return NextResponse.json(song);
  } catch (error) {
    return apiError(error, "Error creating song");
  }
}
