import { useState, useEffect } from "react";
import VideoPlayer from "../components/VideoPlayer";
import OverlayEditor from "../components/OverlayEditor";
import OverlayList from "../components/OverlayList";
import { getOverlays } from "../api/overlayApi";

const LandingPage = () => {
  const [streamUrl, setStreamUrl] = useState("");
  const [overlays, setOverlays] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiConnected, setApiConnected] = useState(true);

  const fetchOverlays = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await getOverlays();
      setOverlays(res.data);
      setApiConnected(true);
    } catch (err) {
      console.error("Failed to fetch overlays:", err);
      setError("Failed to load overlays. Please check if the server is running.");
      setApiConnected(false);
      // Still show empty array so the UI doesn't break
      setOverlays([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOverlays();
  }, []);

  const handleStreamUrlChange = (e) => {
    setStreamUrl(e.target.value);
    setError(null); // Clear any previous errors when user changes URL
  };

  const handleOverlayCreated = () => {
    fetchOverlays();
  };

  return (
    <div className="landing-container">
      <h1>🎥 RTSP Livestream Viewer</h1>

      {/* API Connection Status */}
      {!apiConnected && (
        <div className="api-status-error">
          <div className="error-message">
            <h4>⚠️ Server Connection Issue</h4>
            <p>Cannot connect to the backend server. Please ensure the Flask server is running on port 5000.</p>
            <button onClick={fetchOverlays} className="retry-button">
              🔄 Retry Connection
            </button>
          </div>
        </div>
      )}

      <div className="stream-input">
        <input
          type="text"
          placeholder="Enter RTSP or HLS Stream URL (e.g., https://example.com/stream.m3u8)"
          value={streamUrl}
          onChange={handleStreamUrlChange}
          className={error ? "error-input" : ""}
        />
        
      </div>

      {streamUrl && <VideoPlayer streamUrl={streamUrl} overlays={overlays} />}

      <div className="overlay-section">
        <OverlayEditor 
          onOverlayCreated={handleOverlayCreated} 
          disabled={!apiConnected}
        />
        <OverlayList 
          overlays={overlays} 
          refreshOverlays={fetchOverlays}
          isLoading={isLoading}
          error={error}
          apiConnected={apiConnected}
        />
      </div>

      {/* Loading indicator for overlays */}
      {isLoading && (
        <div className="loading-overlay-fullscreen">
          <div className="loading-spinner"></div>
          <p>Loading overlays...</p>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
