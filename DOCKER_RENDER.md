# FloraLens AI - Docker & Render Deployment

## Quick Deploy to Render

### 1. **Prerequisites**
- ✅ GitHub account
- ✅ Render account (sign up at [render.com](https://render.com))
- ✅ Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 2. **Deploy in 3 Steps**

#### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### Step 2: Connect to Render
1. Go to https://dashboard.render.com/
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Select `floralens-ai` repository

#### Step 3: Configure & Deploy
- **Name:** `floralens-ai`
- **Environment:** Docker
- **Branch:** main
- **Add Environment Variable:**
  - Key: `GEMINI_API_KEY`
  - Value: (Paste your API key from Google AI Studio)
- Click **"Create Web Service"**

### 3. **That's It! 🎉**
Your app will be live in 2-3 minutes at:
```
https://floralens-ai-xxxx.onrender.com
```

## Docker Files Included

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage build configuration |
| `.dockerignore` | Files excluded from Docker image |
| `server.js` | Express server for production |
| `render.yaml` | Render deployment config |
| `DEPLOYMENT.md` | Detailed deployment guide |

## Local Docker Testing

### Build Docker Image
```bash
docker build -t floralens-ai .
```

### Run Docker Image
```bash
docker run -p 3000:3000 \
  -e GEMINI_API_KEY="your_api_key_here" \
  floralens-ai
```

### Access at
```
http://localhost:3000
```

## Features Deployed

✅ Plant detection with AI vision  
✅ Image upload with EXIF GPS extraction  
✅ Real-time camera capture  
✅ Location-based plant identification  
✅ Beautiful responsive UI  

## Updating Your Deployment

```bash
# Make changes
git add .
git commit -m "New feature"
git push origin main

# Render automatically redeploys! ✨
```

## Monitoring on Render

- View logs: Dashboard → Your Service → Logs
- Check metrics: Dashboard → Metrics
- Monitor performance: CPU, Memory, Network usage

## Troubleshooting

**"Build failed"**
- Check Render logs for specific errors
- Ensure `GEMINI_API_KEY` env var is set

**"App won't start"**
- Check if EXIF library installed: `npm list piexifjs`
- Verify Node.js version: 18+

**"Blank page"**
- Open DevTools Console (F12)
- Check for JavaScript errors
- Verify API key is valid

## Support

For Render issues: https://docs.render.com/  
For Docker issues: https://docs.docker.com/  
For Gemini API: https://ai.google.dev/  

---

**Status:** ✅ Ready to deploy  
**Build Size:** ~5-10 MB  
**Startup Time:** ~30-60 seconds  
