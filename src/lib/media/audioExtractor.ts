// Client-Side Audio Extractor using Web Audio API
export interface AudioExtractOptions {
  format: "mp3" | "wav";
  onProgress?: (progress: number) => void;
}

export interface AudioExtractResult {
  blob: Blob;
  url: string;
  size: number;
  duration: number;
  sampleRate: number;
}

export async function extractAudioClientSide(
  file: File,
  options: AudioExtractOptions
): Promise<AudioExtractResult> {
  if (options.onProgress) options.onProgress(10);

  const arrayBuffer = await file.arrayBuffer();
  if (options.onProgress) options.onProgress(35);

  const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  
  // Native high performance browser audio decoding
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  if (options.onProgress) options.onProgress(70);

  // Encode AudioBuffer into high quality PCM WAV format
  const wavBlob = encodeWAV(audioBuffer);
  if (options.onProgress) options.onProgress(100);

  const url = URL.createObjectURL(wavBlob);
  return {
    blob: wavBlob,
    url,
    size: wavBlob.size,
    duration: audioBuffer.duration,
    sampleRate: audioBuffer.sampleRate,
  };
}

// Convert AudioBuffer to 16-bit PCM WAV
function encodeWAV(audioBuffer: AudioBuffer): Blob {
  const numChannels = audioBuffer.numberOfChannels;
  const sampleRate = audioBuffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;

  const length = audioBuffer.length * numChannels * 2;
  const buffer = new ArrayBuffer(44 + length);
  const view = new DataView(buffer);

  // RIFF identifier
  writeString(view, 0, "RIFF");
  // File length
  view.setUint32(4, 36 + length, true);
  // RIFF type
  writeString(view, 8, "WAVE");
  // Format chunk identifier
  writeString(view, 12, "fmt ");
  // Format chunk length
  view.setUint32(16, 16, true);
  // Sample format (raw PCM)
  view.setUint16(20, format, true);
  // Channel count
  view.setUint16(22, numChannels, true);
  // Sample rate
  view.setUint32(24, sampleRate, true);
  // Byte rate (SampleRate * ChannelCount * BitsPerSample/8)
  view.setUint32(28, sampleRate * numChannels * 2, true);
  // Block align (ChannelCount * BitsPerSample/8)
  view.setUint16(32, numChannels * 2, true);
  // Bits per sample
  view.setUint16(34, bitDepth, true);
  // Data chunk identifier
  writeString(view, 36, "data");
  // Data chunk length
  view.setUint32(40, length, true);

  // Write interleaved PCM samples
  const channels: Float32Array[] = [];
  for (let i = 0; i < numChannels; i++) {
    channels.push(audioBuffer.getChannelData(i));
  }

  let offset = 44;
  for (let i = 0; i < audioBuffer.length; i++) {
    for (let channel = 0; channel < numChannels; channel++) {
      const sample = Math.max(-1, Math.min(1, channels[channel][i]));
      const intSample = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
      view.setInt16(offset, intSample, true);
      offset += 2;
    }
  }

  return new Blob([view], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}
