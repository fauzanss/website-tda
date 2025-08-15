# Portfolio Download Setup Guide

## Problem

Surge.sh static hosting doesn't support direct file downloads like local servers. The `download` attribute and local file paths won't work properly.

## Solutions

### Option 1: Google Drive (Recommended)

1. **Upload PDF to Google Drive:**

   - Go to [Google Drive](https://drive.google.com)
   - Upload `portfolio-ID-20250809012550.pdf`
   - Right-click the file → "Share" → "Copy link"

2. **Get File ID:**

   - The link will look like: `https://drive.google.com/file/d/YOUR_FILE_ID_HERE/view?usp=sharing`
   - Copy the `YOUR_FILE_ID_HERE` part

3. **Update HTML:**
   - Replace `YOUR_GOOGLE_DRIVE_FILE_ID` in `index.html` with your actual file ID
   - Example: `https://drive.google.com/uc?export=download&id=1ABC123DEF456GHI789`

### Option 2: Dropbox

1. **Upload to Dropbox:**

   - Upload PDF to Dropbox
   - Right-click → "Share" → "Copy link"

2. **Convert Link:**
   - Change `www.dropbox.com` to `dl.dropboxusercontent.com`
   - Remove `?dl=0` and add `?dl=1`

### Option 3: GitHub Releases

1. **Create GitHub Release:**
   - Go to your GitHub repository
   - Create a new release
   - Upload the PDF file
   - Copy the download URL

### Option 4: CDN Services

- **Netlify:** Upload to Netlify and use their CDN URL
- **Vercel:** Upload to Vercel and use their CDN URL
- **Cloudflare:** Use Cloudflare R2 or Pages

## Current Status

The HTML is configured for Google Drive. You need to:

1. Upload your PDF to Google Drive
2. Replace `YOUR_GOOGLE_DRIVE_FILE_ID` with the actual file ID
3. Deploy to Surge.sh

## Testing

After setup, test the download links to ensure they work properly on Surge.sh.
