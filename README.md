# Memorial Tribute - Raila Amolo Odinga

A respectful, interactive web tribute celebrating legacy and civic service.

## Quick Start

1. **Place the generated files** (`index.html`, `styles.css`, `app.js`) in a folder
2. **Add your assets** to the same folder following the structure below
3. **Open `index.html`** in a modern web browser
4. **For local development**: Use a local server (e.g., `python -m http.server` or `npx serve`)

## Required Asset Structure

```
project-folder/
├── index.html
├── styles.css  
├── app.js
├── README.md
├── audio/
│   ├── typing-sound.mp3 (typing sound effect)
│   └── click-to-start.mp3 (optional - UI sound effect)
├── photos/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── ... (up to photo10.jpg)
└── videos/
    ├── video1.mp4
    ├── video2.mp4
    ├── video3.mp4
    ├── video4.mp4
    ├── video5.mp4
    └── video6.mp4
```

## Asset Guidelines

### Audio Files
- **typing-sound.mp3**: Short typing sound effect (plays during text animation)
- **click-to-start.mp3**: Optional UI sound effect
- Recommended format: MP3, 128kbps or higher
- Keep file sizes reasonable for web delivery

### Images
- **candle.png**: Memorial candle image (displayed during silence)
- **photos/**: Numbered photos (photo1.jpg, photo2.jpg, etc.)
- Recommended: JPEG format, optimized for web (under 500KB each)
- Aspect ratio: Any (will be cropped/fitted automatically)

### Videos
- **videos/**: 
  - **raila-memorial.mp4** or **memorial-video.mp4**: Main memorial video (with audio)
  - **video1.mp4 through video6.mp4**: Gallery videos
- **heroes/**: 
  - **hero1.mp4 through hero10.mp4**: Other heroes videos (up to 10)
  - Videos display in uniform grid layout with consistent sizing
- Recommended format: MP4 (H.264 codec)
- Resolution: 720p or 1080p maximum
- Duration: 30 seconds to 3 minutes per video (memorial video can be longer)
- Keep file sizes under 10MB each for better performance

### Background Images
- **images/**: 
  - **sad-background-1.jpg**: Hero section background (symbolizing sadness/loss)
  - **sad-background-2.jpg**: Memorial video section background
  - **sad-background-3.jpg**: Photo montage section background
- Recommended: JPEG format, 1920x1080 or higher resolution
- Dark, somber imagery appropriate for memorial context

## Browser Compatibility

- **Modern browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Mobile**: iOS Safari 13+, Chrome Mobile 80+
- **Features**: HTML5 video, CSS Grid, ES6+ JavaScript

## Autoplay Considerations

Due to browser autoplay policies:
- Audio may require user interaction to start
- If autoplay is blocked, a "Tap to continue" overlay will appear
- Videos are muted by default with unmute controls
- The experience gracefully handles autoplay restrictions

## Customization

### Timeline Durations
Edit the CSS variables in `styles.css`:
```css
:root {
    --word-delay: 0.22s;           /* Delay between typed words */
    --ambient-duration: 30s;       /* Moment of silence duration */
    --photo-montage-duration: 30s; /* Photo slideshow duration */
    --photo-duration: 6s;          /* Duration per photo */
}
```

### Content Customization
Edit `app.js` to modify:
- Text lines (search for "I had many heroes lined up")
- Photo captions (search for `this.captions`)
- Video descriptions (search for `generateVideoDescription`)

### Styling
- Colors: Edit CSS variables in `styles.css`
- Fonts: Change font-family in the body selector
- Layout: Modify CSS Grid and Flexbox properties

## Accessibility Features

- **Keyboard navigation**: Tab through interactive elements
- **Screen reader support**: Proper ARIA labels and semantic HTML
- **Reduced motion**: Respects `prefers-reduced-motion` setting
- **Skip navigation**: Jump to different sections
- **High contrast**: Accessible color combinations
- **Focus indicators**: Clear focus outlines for keyboard users

## Performance Notes

- **Lazy loading**: Photos and videos load as needed
- **Preloading**: Only first 2 photos preload to save bandwidth
- **Graceful degradation**: Missing assets won't break the experience
- **Mobile optimized**: Responsive design with mobile-first approach

## Troubleshooting

### Audio Not Playing
- Check browser autoplay policies
- Ensure ambient.mp3 is in the correct location
- Try clicking the "Tap to continue" button when it appears

### Videos Not Loading
- Verify video files are in `videos/` folder
- Check video format (MP4 recommended)
- Ensure file names match exactly: video1.mp4, video2.mp4, etc.

### Photos Not Displaying
- Confirm photos are in `photos/` folder
- Check file names: photo1.jpg, photo2.jpg, etc.
- Verify image formats (JPEG/JPG recommended)

### Local Development
For testing locally, use a local server to avoid CORS issues:
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

## Technical Details

- **No build process required**: Pure HTML, CSS, and JavaScript
- **Framework-free**: Vanilla JavaScript for maximum compatibility
- **Progressive enhancement**: Works without JavaScript (basic fallback)
- **Responsive**: Mobile-first design with breakpoints at 768px and 1024px
- **Semantic HTML**: Proper document structure for accessibility

## License & Ethics

This tribute celebrates public service and civic legacy. Please use respectfully and in accordance with family and community wishes. The code is provided as-is for educational and memorial purposes.

---

*Generated for memorial tribute purposes. Handle with respect and dignity.*# Ignite_2
# Ignite-
