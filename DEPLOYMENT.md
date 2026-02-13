# Deploying FloraLens AI to Render with Docker

## Prerequisites
- GitHub account with the project repository
- Render.com account (free tier available)
- Gemini API key from Google AI Studio

## Step-by-Step Deployment Guide

### 1. **Prepare Your GitHub Repository**

```bash
# Make sure all changes are committed
git add .
git commit -m "Add Docker configuration and server for deployment"
git push origin main
```

### 2. **Push Project to GitHub** (if not already done)

```bash
# Initialize git if needed
git init

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/floralens-ai.git

# Push to GitHub
git push -u origin main
```

### 3. **Deploy on Render**

#### Option A: Using Web Service (Recommended)

1. **Go to [Render Dashboard](https://dashboard.render.com/)**
2. **Click "New +"** → Select **"Web Service"**
3. **Connect your GitHub repository**
   - Select "Connect Account" and authorize GitHub
   - Choose your `floralens-ai` repository
4. **Configure the Web Service:**
   - **Name:** `floralens-ai` (or your preferred name)
   - **Environment:** `Docker`
   - **Region:** Choose closest to your users
   - **Plan:** Free tier (or Starter if you prefer)
5. **Set Environment Variables:**
   - Click **"Advanced"** → **"Add Environment Variable"**
   - Add: `GEMINI_API_KEY` = your actual API key from Google AI Studio
6. **Click "Create Web Service"**

Render will automatically:
- Build the Docker image
- Deploy your app
- Provide a public URL

#### Option B: Using Docker Image Registry

If you want to use Docker Hub or your own registry:

1. **Build and push Docker image:**
```bash
# Build locally
docker build -t your-username/floralens-ai:latest .

# Push to Docker Hub
docker push your-username/floralens-ai:latest
```

2. **On Render Dashboard:**
   - Click "New +" → "Web Service"
   - Select "Docker" as the source
   - Enter your Docker image URL
   - Configure environment variables as above

### 4. **Configure Environment Variables on Render**

In your Render dashboard's Web Service settings:

1. Go to **"Environment"** tab
2. Add the following:
   ```
   GEMINI_API_KEY = your_api_key_here
   ```

### 5. **Verify Deployment**

1. Once deployed, Render provides a public URL like: `https://floralens-ai.onrender.com`
2. Visit the URL to test your application
3. Check logs in Render dashboard if there are issues

## Dockerfile Explanation

```dockerfile
# Build stage: Compiles React + TypeScript
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage: Serves the built app
FROM node:18-alpine
WORKDIR /app
RUN npm install --only=production express
COPY --from=builder /app/dist ./dist
COPY server.js .
EXPOSE 3000
CMD ["node", "server.js"]
```

## Project Structure After Deployment

```
floralens-ai/
├── Dockerfile          ← Docker configuration
├── .dockerignore       ← Files to exclude from Docker
├── server.js           ← Express server to serve the app
├── dist/               ← Built static files (created during build)
├── src/
├── package.json        ← Updated with express dependency
└── ...
```

## Troubleshooting

### Build fails with "API_KEY not found"
- Ensure `GEMINI_API_KEY` is set in Render's environment variables
- Restart the deployment after adding env vars

### App shows blank page
- Check browser console for errors (F12)
- Check Render logs: Dashboard → Your Service → Logs
- Verify EXIF library is installed: `npm list piexifjs`

### Port issues
- Render automatically assigns port from `PORT` environment variable
- Default fallback is port 3000 (configured in server.js)

## File Sizes & Performance

- **Build time:** ~2-3 minutes
- **Output size:** ~5-10 MB (compressed)
- **Startup time:** ~30-60 seconds

## Updating Your App

After making changes:

```bash
git add .
git commit -m "Update features"
git push origin main
```

Render automatically redeploys when you push to main branch!

## Getting Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click **"Get API Key"**
3. Create new API key
4. Copy the key and paste into Render's environment variables
5. Keep it secure - never commit it to GitHub

## Monitoring

In Render dashboard:
- **Metrics:** CPU, Memory, Network usage
- **Logs:** Real-time application logs
- **Health:** Service status
- **Events:** Deployment history

## Production Best Practices

- ✅ API keys stored in environment variables (not in code)
- ✅ Multi-stage Docker build (smaller final image)
- ✅ Health checks enabled
- ✅ Express serves static files efficiently
- ✅ SPA routing handled (any route serves index.html)

---

**Your app will be live at:** `https://your-service-name.onrender.com` 🚀
