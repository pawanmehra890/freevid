#!/bin/bash
# FreeVid "Awaaz se notes" setup (one time, free).
# Installs whisper.cpp and downloads the speech model (~570 MB) into worker/models.
set -e
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
MODEL_DIR="$PROJECT_DIR/worker/models"
MODEL="$MODEL_DIR/ggml-large-v3-turbo-q5_0.bin"

echo "1) Installing whisper-cpp with Homebrew..."
if ! command -v whisper-cli >/dev/null 2>&1; then
  brew install whisper-cpp
fi

echo "2) Downloading speech model (about 570 MB, one time)..."
mkdir -p "$MODEL_DIR"
if [ ! -f "$MODEL" ]; then
  curl -L --fail -o "$MODEL.part" \
    "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q5_0.bin"
  mv "$MODEL.part" "$MODEL"
fi

echo "3) Quick test..."
whisper-cli --help >/dev/null 2>&1 && echo "whisper-cli OK"
ls -lh "$MODEL"
echo "Done. Now restart the worker: bash start-freevid-worker.sh"
