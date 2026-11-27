// Client-Side Thumbnail Grabber
export interface ThumbnailResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  timestamp: number;
}

export async function captureThumbnailClientSide(
  file: File,
  timestamp: number = 0,
  format: "image/png" | "image/jpeg" = "image/png"
): Promise<ThumbnailResult> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const sourceUrl = URL.createObjectURL(file);
    video.src = sourceUrl;

    video.onloadedmetadata = () => {
      video.currentTime = Math.min(video.duration || 0, Math.max(0, timestamp));
    };

    video.onseeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        const ctx = canvas.getContext("2d");

        if (!ctx) throw new Error("Could not initialize 2D context");

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL(format, 0.95);

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(sourceUrl);
            if (!blob) {
              reject(new Error("Failed to generate thumbnail blob"));
              return;
            }
            resolve({
              blob,
              dataUrl,
              width: canvas.width,
              height: canvas.height,
              timestamp,
            });
          },
          format,
          0.95
        );
      } catch (err) {
        URL.revokeObjectURL(sourceUrl);
        reject(err);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("Unable to load video to extract thumbnail"));
    };
  });
}
