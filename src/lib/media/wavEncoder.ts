// Encode raw PCM channel data as a 16-bit WAV file.
// WAV plays everywhere Android lets you pick a ringtone, and GarageBand on iPhone
// imports it too, so no MP3 encoder library is needed.

export function encodeWav(channels: Float32Array[], sampleRate: number): ArrayBuffer {
  const numChannels = Math.max(1, Math.min(2, channels.length));
  const numFrames = channels[0]?.length ?? 0;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // bits per sample
  writeString(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return buffer;
}

export interface ClipOptions {
  start: number; // seconds
  length: number; // seconds
  fadeIn: number; // seconds
  fadeOut: number; // seconds
}

// Cut [start, start+length) out of each channel and apply linear fades.
export function cutClip(
  source: Float32Array[],
  sampleRate: number,
  { start, length, fadeIn, fadeOut }: ClipOptions
): Float32Array[] {
  const total = source[0]?.length ?? 0;
  const from = Math.max(0, Math.min(total, Math.floor(start * sampleRate)));
  const to = Math.max(from, Math.min(total, Math.floor((start + length) * sampleRate)));
  const frames = to - from;
  const fadeInFrames = Math.min(frames, Math.floor(fadeIn * sampleRate));
  const fadeOutFrames = Math.min(frames, Math.floor(fadeOut * sampleRate));

  return source.slice(0, 2).map((channel) => {
    const out = channel.slice(from, to);
    for (let i = 0; i < fadeInFrames; i++) out[i] *= i / fadeInFrames;
    for (let i = 0; i < fadeOutFrames; i++) out[frames - 1 - i] *= i / fadeOutFrames;
    return out;
  });
}
