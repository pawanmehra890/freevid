# ---- Stage 1: build whisper.cpp (speech-to-text for "Awaaz se notes") ----
FROM node:20-slim AS whisper
RUN apt-get update && apt-get install -y git cmake build-essential curl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
RUN git clone --depth 1 https://github.com/ggml-org/whisper.cpp /w \
  && cd /w \
  && cmake -B build -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF -DGGML_NATIVE=OFF -DWHISPER_BUILD_TESTS=OFF \
  && cmake --build build -j 2 --target whisper-cli
# Small multilingual model (~190 MB): fast enough on a couple of vCPUs, handles Hindi and English.
RUN mkdir -p /models \
  && curl -L --fail -o /models/ggml-small-q5_1.bin \
     https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small-q5_1.bin

# ---- Stage 2: the worker ----
FROM node:20-slim

RUN apt-get update && apt-get install -y \
    python3 \
    ffmpeg \
    curl \
    unzip \
    ca-certificates \
    libgomp1 \
  && curl -fsSL https://deno.land/install.sh | DENO_INSTALL=/usr/local sh \
  && curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp \
  && chmod a+rx /usr/local/bin/yt-dlp \
  && rm -rf /var/lib/apt/lists/*

COPY --from=whisper /w/build/bin/whisper-cli /usr/local/bin/whisper-cli
COPY --from=whisper /models /app/models
ENV WHISPER_BIN=/usr/local/bin/whisper-cli
ENV WHISPER_MODEL=/app/models/ggml-small-q5_1.bin
ENV WHISPER_THREADS=2

WORKDIR /app
COPY package.json ./
RUN npm install --production
COPY server.js ./

EXPOSE 8080
CMD ["npm", "start"]
