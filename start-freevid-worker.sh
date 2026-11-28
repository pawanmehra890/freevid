#!/bin/bash
set -e

PROJECT_DIR="/Users/apple/.gemini/antigravity/scratch/video-utility-platform"
WORKER_LOG="/tmp/freevid-worker.log"
TUNNEL_LOG="/tmp/freevid-tunnel.log"

echo "1) Starting FreeVid Media Worker on port 8080..."
lsof -ti :8080 | xargs kill -9 2>/dev/null || true
nohup node "$PROJECT_DIR/worker/server.js" > "$WORKER_LOG" 2>&1 &
WORKER_PID=$!
sleep 2

echo "2) Starting Cloudflare Quick Tunnel..."
pkill -f "cloudflared tunnel --url http://localhost:8080" 2>/dev/null || true
nohup /opt/homebrew/bin/cloudflared tunnel --url http://localhost:8080 > "$TUNNEL_LOG" 2>&1 &
TUNNEL_PID=$!

TUNNEL_URL=""
for i in $(seq 1 20); do
  TUNNEL_URL=$(grep -o "https://[a-zA-Z0-9.-]*\.trycloudflare\.com" "$TUNNEL_LOG" | head -1 || true)
  if [ -n "$TUNNEL_URL" ]; then
    break
  fi
  sleep 1
done

if [ -z "$TUNNEL_URL" ]; then
  echo "ERROR: Could not get Cloudflare tunnel URL. Check $TUNNEL_LOG"
  exit 1
fi

echo "3) Tunnel live at: $TUNNEL_URL"
echo "4) Updating MEDIA_WORKER_URL on Vercel & redeploying www.freevid.in..."
cd "$PROJECT_DIR"
vercel env rm MEDIA_WORKER_URL production --yes 2>/dev/null || true
printf "%s" "$TUNNEL_URL" | vercel env add MEDIA_WORKER_URL production
vercel deploy --prod --yes "$PROJECT_DIR"

echo ""
echo "✅ FreeVid is LIVE at https://www.freevid.in!"
echo "Keeping Mac awake while this terminal stays open (Ctrl+C to stop)..."
caffeinate -s -w $TUNNEL_PID
