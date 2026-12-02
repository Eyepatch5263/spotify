import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { uploadToCloudinary } from "@/lib/server/cloudinary";
import { PayloadTooLargeError, readFormDataWithLimit } from "@/lib/server/multipart";
import { Album } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxFileSize = 10 * 1024 * 1024;
const maxRequestSize = 11 * 1024 * 1024;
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

  const imageFile = formData.get("imageFile");
  const title = String(formData.get("title") ?? "").trim();
  const artist = String(formData.get("artist") ?? "").trim();
  const releaseYear = Number(formData.get("releaseYear"));

  if (!isUploadedFile(imageFile)) {
    return NextResponse.json({ message: "Please upload an image" }, { status: 400 });
  }
  if (imageFile.size > maxFileSize) {
    return NextResponse.json({ message: "Image must be 10 MB or smaller" }, { status: 413 });
  }
  if (!title || !artist || !Number.isInteger(releaseYear) || releaseYear < 1900) {
    return NextResponse.json({ message: "Title, artist, and a valid release year are required" }, { status: 400 });
  }

  try {
    await connectDB();
    const imageUrl = await uploadToCloudinary(imageFile);
    const album = await Album.create({ title, artist, imageUrl, releaseYear });
    return NextResponse.json(album);
  } catch (error) {
    return apiError(error, "Error creating album");
  }
}
