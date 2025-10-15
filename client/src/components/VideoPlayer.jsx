import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

const VideoPlayer = ({ streamUrl, overlays = [] }) => {
  const videoRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!streamUrl) return;

    setIsLoading(true);
    setError(null);

    const video = videoRef.current;
    if (!video) return;

    // Check if it's an RTSP URL
    if (streamUrl.startsWith('rtsp://')) {
      // For RTSP streams, we need to convert them to HLS or WebRTC
      // For demo purposes, we'll show a message about RTSP conversion
      setError("RTSP streams require server-side conversion to HLS. Please use an HLS stream URL (m3u8) for direct playback.");
      setIsLoading(false);
      return;
    }

    // Handle HLS streams
    if (streamUrl.includes('.m3u8') || streamUrl.includes('hls')) {
      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 90
        });
        
        hls.loadSource(streamUrl);
        hls.attachMedia(video);
        
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsLoading(false);
          setError(null);
        });
        
        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error('HLS Error:', data);
          setError(`Stream Error: ${data.details || 'Unknown error'}`);
          setIsLoading(false);
        });

        return () => {
          hls.destroy();
        };
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = streamUrl;
        video.addEventListener('loadedmetadata', () => {
          setIsLoading(false);
          setError(null);
        });
        video.addEventListener('error', (e) => {
          setError('Failed to load video stream');
          setIsLoading(false);
        });
      } else {
        setError('HLS is not supported in this browser');
        setIsLoading(false);
      }
    } else {
      // Handle other video formats
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        setError(null);
      });
      video.addEventListener('error', (e) => {
        setError('Failed to load video stream');
        setIsLoading(false);
      });
    }

    // Handle play/pause events
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [streamUrl]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  };

  return (
    <div className="video-container">
      <div className="video-wrapper" style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
        <video
          ref={videoRef}
          controls
          width="100%"
          style={{ 
            borderRadius: "12px", 
            background: "#000",
            maxWidth: '100%',
            height: 'auto'
          }}
        />
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading stream...</p>
          </div>
        )}

        {/* Error display */}
        {error && (
          <div className="error-overlay">
            <div className="error-message">
              <h4>⚠️ Stream Error</h4>
              <p>{error}</p>
              <p><strong>Tip:</strong> Try using an HLS stream URL (.m3u8) instead of RTSP for web playback.</p>
            </div>
          </div>
        )}

        {/* Render overlays on top of video */}
        {overlays.map((overlay) => (
          <div
            key={overlay.id}
            className="video-overlay"
            style={{
              position: 'absolute',
              left: `${overlay.position.x}px`,
              top: `${overlay.position.y}px`,
              width: `${overlay.size.width}px`,
              height: `${overlay.size.height}px`,
              pointerEvents: 'none',
              zIndex: 10,
              borderRadius: '4px',
              padding: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              wordWrap: 'break-word',
              overflow: 'hidden'
            }}
          >
            {overlay.type === 'text' ? (
              overlay.content
            ) : (
              <img 
                src={overlay.content} 
                alt={overlay.name}
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain' 
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
            )}
            <span style={{ display: 'none', fontSize: '12px' }}>Image failed to load</span>
          </div>
        ))}

        {/* Play/Pause button overlay */}
        <button 
          className="play-pause-overlay"
          onClick={handlePlayPause}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(0, 0, 0, 0.7)',
            border: 'none',
            borderRadius: '50%',
            width: '60px',
            height: '60px',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            display: isPlaying ? 'none' : 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 5,
            transition: 'all 0.3s ease'
          }}
        >
          ▶️
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
