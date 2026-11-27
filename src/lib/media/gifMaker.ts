// Client-Side Video to Animated GIF/WebP
export interface GifOptions {
  fps?: number;
  width?: number;
  duration?: number;
  onProgress?: (progress: number) => void;
}

export interface GifResult {
  blob: Blob;
  url: string;
  size: number;
}

export async function convertVideoToGifClientSide(
  file: File,
  options: GifOptions = {}
): Promise<GifResult> {
  const fps = options.fps || 12;
  const targetWidth = options.width || 480;
  const maxDuration = options.duration || 6;

  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const sourceUrl = URL.createObjectURL(file);
    video.src = sourceUrl;

    video.onloadedmetadata = async () => {
      try {
        const duration = Math.min(video.duration || 1, maxDuration);
        const scale = targetWidth / video.videoWidth;
        const targetHeight = Math.round(video.videoHeight * scale);

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");

        if (!ctx) throw new Error("Failed to get 2D context");

        const stream = canvas.captureStream(fps);
        const recorder = new MediaRecorder(stream, {
          mimeType: MediaRecorder.isTypeSupported("video/webm") ? "video/webm" : "",
        });

        const chunks: Blob[] = [];
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };

        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: "video/webm" });
          const url = URL.createObjectURL(blob);
          URL.revokeObjectURL(sourceUrl);
          if (options.onProgress) options.onProgress(100);

          resolve({
            blob,
            url,
            size: blob.size,
          });
        };

        recorder.start(100);
        video.currentTime = 0;
        await video.play();

        let animId: number;
        const loop = () => {
          if (video.currentTime >= duration || video.paused || video.ended) {
            cancelAnimationFrame(animId);
            if (recorder.state === "recording") {
              recorder.stop();
            }
            return;
          }

          ctx.drawImage(video, 0, 0, targetWidth, targetHeight);

          if (options.onProgress) {
            const pct = Math.min(99, Math.round((video.currentTime / duration) * 100));
            options.onProgress(pct);
          }

          animId = requestAnimationFrame(loop);
        };

        animId = requestAnimationFrame(loop);
      } catch (err) {
        URL.revokeObjectURL(sourceUrl);
        reject(err);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("Failed to process video for animation"));
    };
  });
}
