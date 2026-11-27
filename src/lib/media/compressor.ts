// Browser-native client-side video compressor
export interface CompressOptions {
  resolution: "1080p" | "720p" | "480p" | "360p";
  qualityPreset: "high" | "medium" | "low";
  onProgress?: (progress: number) => void;
}

export interface CompressResult {
  blob: Blob;
  url: string;
  originalSize: number;
  compressedSize: number;
  reductionPercentage: number;
  duration: number;
}

export async function compressVideoClientSide(
  file: File,
  options: CompressOptions
): Promise<CompressResult> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const sourceUrl = URL.createObjectURL(file);
    video.src = sourceUrl;

    video.onloadedmetadata = async () => {
      try {
        const originalWidth = video.videoWidth;
        const originalHeight = video.videoHeight;
        const duration = video.duration || 1;

        // Calculate target dimensions
        let targetHeight = 720;
        if (options.resolution === "1080p") targetHeight = 1080;
        else if (options.resolution === "720p") targetHeight = 720;
        else if (options.resolution === "480p") targetHeight = 480;
        else if (options.resolution === "360p") targetHeight = 360;

        const scale = Math.min(1, targetHeight / originalHeight);
        const targetWidth = Math.round((originalWidth * scale) / 2) * 2;
        const finalHeight = Math.round((originalHeight * scale) / 2) * 2;

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = finalHeight;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("Could not initialize 2D canvas context");
        }

        // Determine target bitrate
        let videoBitsPerSecond = 1200000; // 1.2 Mbps for 720p
        if (options.qualityPreset === "high") videoBitsPerSecond = 2000000;
        else if (options.qualityPreset === "low") videoBitsPerSecond = 600000;

        // Capture stream from canvas
        const canvasStream = canvas.captureStream(30);

        // Try to capture audio from original video if possible
        try {
          const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
          const source = audioCtx.createMediaElementSource(video);
          const dest = audioCtx.createMediaStreamDestination();
          source.connect(dest);
          dest.stream.getAudioTracks().forEach((track) => canvasStream.addTrack(track));
        } catch {
          // Audio routing may fail on some browsers for local blobs; continue gracefully
        }

        const mimeTypes = [
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm",
          "video/mp4",
        ];

        let selectedMime = "";
        for (const mime of mimeTypes) {
          if (MediaRecorder.isTypeSupported(mime)) {
            selectedMime = mime;
            break;
          }
        }

        if (!selectedMime) {
          selectedMime = "video/webm";
        }

        const recorder = new MediaRecorder(canvasStream, {
          mimeType: selectedMime,
          videoBitsPerSecond,
        });

        const chunks: Blob[] = [];
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            chunks.push(e.data);
          }
        };

        recorder.onstop = () => {
          const outputBlob = new Blob(chunks, { type: selectedMime });
          const url = URL.createObjectURL(outputBlob);
          URL.revokeObjectURL(sourceUrl);

          const reduction = Math.max(
            0,
            Math.round(((file.size - outputBlob.size) / file.size) * 100)
          );

          if (options.onProgress) options.onProgress(100);

          resolve({
            blob: outputBlob,
            url,
            originalSize: file.size,
            compressedSize: outputBlob.size,
            reductionPercentage: reduction,
            duration,
          });
        };

        recorder.start(100);
        video.currentTime = 0;
        await video.play();

        let animFrameId: number;
        const renderLoop = () => {
          if (video.paused || video.ended) {
            cancelAnimationFrame(animFrameId);
            if (recorder.state === "recording") {
              recorder.stop();
            }
            return;
          }

          ctx.drawImage(video, 0, 0, targetWidth, finalHeight);

          if (options.onProgress && duration > 0) {
            const pct = Math.min(99, Math.round((video.currentTime / duration) * 100));
            options.onProgress(pct);
          }

          animFrameId = requestAnimationFrame(renderLoop);
        };

        animFrameId = requestAnimationFrame(renderLoop);

        video.onended = () => {
          cancelAnimationFrame(animFrameId);
          if (recorder.state === "recording") {
            recorder.stop();
          }
        };
      } catch (err) {
        URL.revokeObjectURL(sourceUrl);
        reject(err);
      }
    };

    video.onerror = (e) => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("Failed to load video file for compression"));
    };
  });
}
