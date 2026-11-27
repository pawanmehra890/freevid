// Client-Side Video Trimmer Engine
export interface TrimOptions {
  startTime: number;
  endTime: number;
  onProgress?: (progress: number) => void;
}

export interface TrimResult {
  blob: Blob;
  url: string;
  size: number;
  duration: number;
}

export async function trimVideoClientSide(
  file: File,
  options: TrimOptions
): Promise<TrimResult> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = false;
    video.playsInline = true;

    const sourceUrl = URL.createObjectURL(file);
    video.src = sourceUrl;

    video.onloadedmetadata = async () => {
      try {
        const start = Math.max(0, options.startTime);
        const end = Math.min(video.duration || 1, options.endTime);
        const targetDuration = Math.max(0.1, end - start);

        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        const ctx = canvas.getContext("2d");

        if (!ctx) throw new Error("Canvas context failed");

        const stream = canvas.captureStream(30);

        try {
          const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
          const source = audioCtx.createMediaElementSource(video);
          const dest = audioCtx.createMediaStreamDestination();
          source.connect(dest);
          dest.stream.getAudioTracks().forEach((track) => stream.addTrack(track));
        } catch {
          // Continue if audio routing is restricted
        }

        const mimeTypes = ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
        let selectedMime = "video/webm";
        for (const m of mimeTypes) {
          if (MediaRecorder.isTypeSupported(m)) {
            selectedMime = m;
            break;
          }
        }

        const recorder = new MediaRecorder(stream, { mimeType: selectedMime });
        const chunks: Blob[] = [];

        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };

        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: selectedMime });
          const url = URL.createObjectURL(blob);
          URL.revokeObjectURL(sourceUrl);
          if (options.onProgress) options.onProgress(100);

          resolve({
            blob,
            url,
            size: blob.size,
            duration: targetDuration,
          });
        };

        video.currentTime = start;
        video.onseeked = async () => {
          video.onseeked = null;
          recorder.start(100);
          await video.play();

          let animId: number;
          const loop = () => {
            if (video.currentTime >= end || video.paused || video.ended) {
              cancelAnimationFrame(animId);
              video.pause();
              if (recorder.state === "recording") {
                recorder.stop();
              }
              return;
            }

            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            if (options.onProgress) {
              const currentTrim = video.currentTime - start;
              const pct = Math.min(99, Math.round((currentTrim / targetDuration) * 100));
              options.onProgress(Math.max(0, pct));
            }

            animId = requestAnimationFrame(loop);
          };

          animId = requestAnimationFrame(loop);
        };
      } catch (err) {
        URL.revokeObjectURL(sourceUrl);
        reject(err);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("Unable to load video file for trimming."));
    };
  });
}
