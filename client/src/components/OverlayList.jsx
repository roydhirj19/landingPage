import { deleteOverlay } from "../api/overlayApi";

const OverlayList = ({ overlays, refreshOverlays, isLoading = false, error = null, apiConnected = true }) => {
  const handleDelete = async (id) => {
    try {
      await deleteOverlay(id);
      refreshOverlays();
      alert("Overlay deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting overlay: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="overlay-list">
      <h3>Saved Overlays</h3>
      
      {!apiConnected && (
        <div className="api-error-message">
          <p>⚠️ Cannot connect to server. Overlays cannot be loaded.</p>
        </div>
      )}
      
      {apiConnected && error && (
        <div className="api-error-message">
          <p>⚠️ {error}</p>
        </div>
      )}
      
      {isLoading && (
        <div className="loading-message">
          <div className="loading-spinner"></div>
          <p>Loading overlays...</p>
        </div>
      )}
      
      {!isLoading && !error && apiConnected && overlays.length === 0 && (
        <p className="no-overlays">No overlays saved yet. Create one above!</p>
      )}
      
      {!isLoading && !error && apiConnected && overlays.length > 0 && (
        overlays.map((o) => (
          <div key={o.id} className="overlay-item">
            <p><strong>{o.name}</strong> ({o.type})</p>
            <p className="overlay-content">{o.content}</p>
            <button 
              onClick={() => handleDelete(o.id)}
              disabled={!apiConnected}
            >
              {apiConnected ? "Delete" : "Server Offline"}
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default OverlayList;