# FreeVid Media Worker (VPS / Railway / Render)

Deploy this Docker container on any VPS or Railway/Render instance, then set `MEDIA_WORKER_URL` (and optional `MEDIA_WORKER_SECRET`) in your Vercel project Environment Variables.

## Quick Run on a VPS
```bash
cd worker
docker build -t freevid-worker .
docker run -d -p 8080:8080 \
  -e MEDIA_WORKER_SECRET=your_secret_token \
  --restart unless-stopped \
  freevid-worker
```
