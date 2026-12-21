import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Messages from the Principals of Ali Public School, Peshawar";

export default async function Image() {
  return renderOgImage("Principals' Messages", "Ali Public School Peshawar");
}
