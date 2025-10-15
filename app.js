/**
 * Memorial Tribute Application
 * Timeline: Text Animation (8-10s) → Silence (30s) → Photos (30s) → Videos → Closing
 */

class MemorialTribute {
    constructor() {
        // Timeline configuration - easily modifiable
        this.config = {
            wordDelay: 220, // milliseconds between words
            ambientDuration: 30000, // 30 seconds
            photoMontageDuration: 30000, // 30 seconds
            photoDuration: 6000, // 6 seconds per photo
            videoSequenceCount: 3, // initial videos to show
            maxVideos: 6
        };

        this.currentPhase = 'text';
        this.audioContext = null;
        this.photos = [];
        this.videos = [];
        this.currentPhotoIndex = 0;
        this.currentVideoIndex = 0;
        this.typingSound = null;

        this.captions = [
            "The voice of the people",
            "A fighter for democracy",
            "Unbowed. Unbroken.",
            "Champion of the masses",
            "Legacy of courage"
        ];

        this.init();
    }

    async init() {
        this.setupEventListeners();
        this.setupTypingSound();
        await this.preloadAssets();
        this.startTextAnimation();
    }

    setupTypingSound() {
        // Create typing sound effect
        this.typingSound = new Audio();
        this.typingSound.src = 'audio/typing-sound.mp3';
        this.typingSound.volume = 0.4;
        this.typingSound.preload = 'auto';
        
        // Create multiple instances for overlapping sounds
        this.typingSounds = [];
        for (let i = 0; i < 5; i++) {
            const sound = new Audio();
            sound.src = 'audio/typing-sound.mp3';
            sound.volume = 0.3;
            sound.preload = 'auto';
            this.typingSounds.push(sound);
        }
        this.currentSoundIndex = 0;
        
        // Fallback: create synthetic typing sound if file not available
        this.typingSound.onerror = () => {
            console.log('Typing sound file not found, using synthetic sound');
            this.createSyntheticTypingSound();
        };
    }

    createSyntheticTypingSound() {
        // Create a simple synthetic typing sound using Web Audio API
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const audioContext = new AudioContext();
            
            this.typingSound = {
                play: () => {
                    try {
                        const oscillator = audioContext.createOscillator();
                        const gainNode = audioContext.createGain();
                        
                        oscillator.connect(gainNode);
                        gainNode.connect(audioContext.destination);
                        
                        // Create a more realistic typing sound
                        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
                        oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.05);
                        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                        
                        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                        
                        oscillator.type = 'square';
                        oscillator.start(audioContext.currentTime);
                        oscillator.stop(audioContext.currentTime + 0.1);
                    } catch (e) {
                        // Silent fail for individual sound generation
                    }
                }
            };
            
            // Also create synthetic sounds array
            this.typingSounds = Array(5).fill(null).map(() => ({ play: this.typingSound.play }));
        } catch (e) {
            // Fallback to silent typing if Web Audio API not available
            this.typingSound = { play: () => {} };
            this.typingSounds = Array(5).fill({ play: () => {} });
        }
    }

    setupEventListeners() {
        // Video overlay play button
        document.getElementById('playButton').addEventListener('click', () => {
            this.handleVideoPermission();
        });

        // Skip navigation
        document.getElementById('skipToPhotos').addEventListener('click', () => {
            this.skipToPhase('photos');
        });

        document.getElementById('skipToHeroes').addEventListener('click', () => {
            this.skipToPhase('tribute');
        });





        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadTribute();
        });

        // Keyboard accessibility
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                const activeVideo = document.querySelector('video:focus');
                if (activeVideo) {
                    e.preventDefault();
                    activeVideo.paused ? activeVideo.play() : activeVideo.pause();
                }
            }
        });
    }

    async preloadAssets() {
        // Preload first 2 photos
        for (let i = 1; i <= 2; i++) {
            const img = new Image();
            img.src = `photos/photo${i}.jpg`;
            img.onload = () => this.photos.push(img.src);
            img.onerror = () => console.log(`Photo ${i} not found - gracefully handling`);
        }

        // Discover available photos (up to 10)
        for (let i = 3; i <= 10; i++) {
            const img = new Image();
            img.src = `photos/photo${i}.jpg`;
            img.onload = () => this.photos.push(img.src);
            img.onerror = () => { }; // Silent fail for missing photos
        }

        // Discover available videos
        for (let i = 1; i <= this.config.maxVideos; i++) {
            try {
                const video = document.createElement('video');
                video.src = `videos/video${i}.mp4`;
                video.preload = 'metadata';
                video.onloadedmetadata = () => {
                    this.videos.push({
                        src: video.src,
                        description: this.generateVideoDescription(i)
                    });
                };
                video.onerror = () => { }; // Silent fail for missing videos
            } catch (e) {
                console.log(`Video ${i} not available`);
            }
        }
    }

    generateVideoDescription(index) {
        const descriptions = [
            "Rally 2007 - Voice of Change",
            "Parliamentary Speech - Democracy in Action",
            "Community Address - People's Champion",
            "Press Conference - Truth to Power",
            "Campaign Trail - Hope and Unity",
            "Final Address - Legacy of Service"
        ];
        return descriptions[index - 1] || `Video ${index} - Moments of Leadership`;
    }

    async startTextAnimation() {
        const lines = ['line1', 'line2', 'line3'];

        for (const lineId of lines) {
            await this.animateLine(lineId);
            await this.delay(500); // Brief pause between lines
        }

        // Show callout text
        await this.delay(1000);
        this.showCallout();
    }

    async animateLine(lineId) {
        const lineElement = document.getElementById(lineId);
        const text = lineElement.dataset.text;
        const words = text.split(' ');

        lineElement.innerHTML = '';

        for (let i = 0; i < words.length; i++) {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'word';
            wordSpan.textContent = words[i];
            lineElement.appendChild(wordSpan);

            // Play typing sound using rotating sound instances for better effect
            try {
                if (this.typingSounds && this.typingSounds.length > 0) {
                    const sound = this.typingSounds[this.currentSoundIndex];
                    sound.currentTime = 0; // Reset to beginning
                    sound.play().catch(() => {}); // Silent fail
                    this.currentSoundIndex = (this.currentSoundIndex + 1) % this.typingSounds.length;
                } else {
                    this.typingSound.play().catch(() => {}); // Fallback
                }
            } catch (e) {
                // Silent fail if sound can't play
            }

            // Animate word appearance
            await this.delay(50);
            wordSpan.style.opacity = '1';

            // Add glow effect
            await this.delay(100);
            wordSpan.classList.add('glow');

            await this.delay(this.config.wordDelay * 1.5); // Slower for more dramatic effect
        }
    }

    async showCallout() {
        const callout = document.getElementById('callout');
        callout.style.display = 'block';

        await this.delay(3000);

        // Transition to memorial video phase
        this.startMemorialVideoPhase();
    }

    async startMemorialVideoPhase() {
        this.currentPhase = 'memorial-video';

        // Hide hero, show memorial video
        document.getElementById('hero').style.display = 'none';
        document.getElementById('memorialVideoSection').style.display = 'flex';

        // Try to play memorial video
        await this.playMemorialVideo();
    }

    async playMemorialVideo() {
        const video = document.getElementById('memorialVideo');

        try {
            // Test if autoplay is allowed
            const playPromise = video.play();

            if (playPromise !== undefined) {
                await playPromise;
                console.log('Video autoplay successful');
                this.startVideoTimer();
            }
        } catch (error) {
            console.log('Autoplay blocked, showing overlay');
            this.showVideoOverlay();
        }
    }

    showVideoOverlay() {
        document.getElementById('videoOverlay').style.display = 'flex';
    }

    async handleVideoPermission() {
        document.getElementById('videoOverlay').style.display = 'none';

        const video = document.getElementById('memorialVideo');
        try {
            await video.play();
            this.startVideoTimer();
        } catch (error) {
            console.log('Video still blocked, proceeding to next phase');
            this.startVideoTimer();
        }
    }

    startVideoTimer() {
        const video = document.getElementById('memorialVideo');
        
        // Listen for video end or set a maximum duration
        video.addEventListener('ended', () => {
            this.startPhotoMontage();
        });

        // Fallback timer in case video doesn't end naturally (max 2 minutes)
        setTimeout(() => {
            if (this.currentPhase === 'memorial-video') {
                this.startPhotoMontage();
            }
        }, 120000); // 2 minutes max
    }

    async startPhotoMontage() {
        this.currentPhase = 'photos';

        // Stop memorial video and mute it to ensure no sound carries over
        const video = document.getElementById('memorialVideo');
        video.pause();
        video.muted = true;
        video.currentTime = 0;

        // Hide memorial video, show photo montage
        document.getElementById('memorialVideoSection').style.display = 'none';
        document.getElementById('photoMontage').style.display = 'block';

        if (this.photos.length === 0) {
            // No photos available, skip to tribute
            setTimeout(() => this.startRailaTributeSection(), 2000);
            return;
        }

        this.runPhotoMontage();
    }

    async runPhotoMontage() {
        const container = document.getElementById('photoContainer');
        const caption = document.getElementById('montageCaption');

        const photosPerCycle = Math.min(this.photos.length, 5);
        const photoDisplayTime = this.config.photoMontageDuration / photosPerCycle;

        for (let i = 0; i < photosPerCycle; i++) {
            // Create photo element
            const img = document.createElement('img');
            img.src = this.photos[i % this.photos.length];
            img.className = 'montage-photo';
            img.alt = `Memorial photo ${i + 1}`;

            // Handle missing photos gracefully
            img.onerror = () => {
                img.style.display = 'none';
            };

            container.appendChild(img);

            // Activate photo
            setTimeout(() => {
                img.classList.add('active');
            }, 100);

            // Show caption
            caption.textContent = this.captions[i % this.captions.length];
            caption.classList.add('active');

            await this.delay(photoDisplayTime);

            // Hide caption and photo
            caption.classList.remove('active');
            img.classList.remove('active');

            await this.delay(500);
        }

        this.startRailaTributeSection();
    }

    async startRailaTributeSection() {
        this.currentPhase = 'tribute';

        // Hide photo montage, show Raila tribute
        document.getElementById('photoMontage').style.display = 'none';
        document.getElementById('railaTributeSection').style.display = 'block';

        // Animate timeline items
        await this.delay(500);
        this.animateTimelineItems();

        // Auto-advance to closing after 2 minutes
        setTimeout(() => {
            this.showClosingCard();
        }, 120000); // 2 minutes for tribute viewing
    }

    animateTimelineItems() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('fade-in');
            }, index * 800); // Stagger animation by 800ms
        });
    }



    showClosingCard() {
        this.currentPhase = 'closing';

        // Hide Raila tribute, show closing card
        document.getElementById('railaTributeSection').style.display = 'none';
        document.getElementById('closingCard').style.display = 'flex';
    }

    downloadTribute() {
        // Create a simple tribute text file
        const tributeContent = `
Memorial Tribute - Raila Amolo Odinga

"I had many heroes lined up
But one of mine passed today
Tonight we shine for him."

Mashujaa are forged in struggle.
Raila Amolo Odinga — a light that continues to shine.

---
This tribute celebrates legacy and civic service.
Generated: ${new Date().toLocaleDateString()}
        `.trim();

        const blob = new Blob([tributeContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'memorial-tribute.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    skipToPhase(phase) {
        // Stop memorial video sound when skipping
        const memorialVideo = document.getElementById('memorialVideo');
        if (memorialVideo) {
            memorialVideo.pause();
            memorialVideo.muted = true;
        }

        switch (phase) {
            case 'photos':
                if (this.currentPhase !== 'photos') {
                    this.startPhotoMontage();
                }
                break;
            case 'tribute':
                if (this.currentPhase !== 'tribute') {
                    this.startRailaTributeSection();
                }
                break;

        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MemorialTribute();
});

// Handle page visibility changes (pause videos when tab not active)
document.addEventListener('visibilitychange', () => {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        if (document.hidden) {
            video.pause();
        } else {
            video.play().catch(() => { });
        }
    });
});

// Service Worker registration for offline capability (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Silent fail - not critical for functionality
        });
    });
}