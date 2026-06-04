import sharp from "sharp";
import type { AvatarBbox } from "@/types/capture";

const MIN_BBOX_FRACTION = 0.05;
const AVATAR_OUTPUT_PX = 192;
/** Shrink square crop slightly so edges stay inside the visible circle. */
const CIRCLE_INSET_FRACTION = 0.06;

export function normalizeAvatarBbox(bbox: unknown): AvatarBbox | null {
  if (!bbox || typeof bbox !== "object") return null;

  const b = bbox as Record<string, unknown>;
  const left = Number(b.left);
  const top = Number(b.top);
  const width = Number(b.width);
  const height = Number(b.height);

  if (![left, top, width, height].every((n) => Number.isFinite(n))) {
    return null;
  }

  const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
  let l = clamp01(left);
  let t = clamp01(top);
  let w = clamp01(width);
  let h = clamp01(height);

  if (w < MIN_BBOX_FRACTION || h < MIN_BBOX_FRACTION) return null;

  if (l + w > 1) w = 1 - l;
  if (t + h > 1) h = 1 - t;

  if (w < MIN_BBOX_FRACTION || h < MIN_BBOX_FRACTION) return null;

  return squareCropFromCircleBbox({ left: l, top: t, width: w, height: h });
}

/** LinkedIn avatars are circular — use a centered square from the bbox center and min side. */
export function squareCropFromCircleBbox(bbox: AvatarBbox): AvatarBbox {
  const cx = bbox.left + bbox.width / 2;
  const cy = bbox.top + bbox.height / 2;
  const side = Math.min(bbox.width, bbox.height) * (1 - CIRCLE_INSET_FRACTION);

  const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
  let left = cx - side / 2;
  let top = cy - side / 2;

  if (left < 0) left = 0;
  if (top < 0) top = 0;
  if (left + side > 1) left = Math.max(0, 1 - side);
  if (top + side > 1) top = Math.max(0, 1 - side);

  const w = Math.min(side, 1 - left);
  const h = Math.min(side, 1 - top);
  const size = Math.min(w, h);

  return {
    left: clamp01(left),
    top: clamp01(top),
    width: size,
    height: size,
  };
}

export async function cropAvatarToDataUrl(
  imageBuffer: Buffer,
  bbox: AvatarBbox
): Promise<string | null> {
  try {
    const square = squareCropFromCircleBbox(bbox);
    const meta = await sharp(imageBuffer).metadata();
    const imgW = meta.width ?? 0;
    const imgH = meta.height ?? 0;
    if (imgW <= 0 || imgH <= 0) return null;

    const left = Math.min(Math.round(square.left * imgW), imgW - 1);
    const top = Math.min(Math.round(square.top * imgH), imgH - 1);
    const side = Math.max(
      1,
      Math.min(Math.round(square.width * imgW), imgW - left, imgH - top)
    );

    const jpeg = await sharp(imageBuffer)
      .extract({ left, top, width: side, height: side })
      .resize(AVATAR_OUTPUT_PX, AVATAR_OUTPUT_PX, { fit: "cover", position: "centre" })
      .jpeg({ quality: 85 })
      .toBuffer();

    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}
