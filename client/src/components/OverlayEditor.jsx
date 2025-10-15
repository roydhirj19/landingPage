import { useState } from "react";
import { createOverlay } from "../api/overlayApi";

const OverlayEditor = ({ onOverlayCreated, disabled = false }) => {
  const [form, setForm] = useState({
    name: "",
    type: "text",
    content: "",
    position: { x: 100, y: 100 },
    size: { width: 200, height: 50 },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createOverlay(form);
      onOverlayCreated();
      setForm({ ...form, name: "", content: "" });
      alert("Overlay created!");
    } catch (err) {
      console.error(err);
      alert("Error creating overlay: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="overlay-form">
      <h3>Create Overlay</h3>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="text">Text</option>
        <option value="image">Image</option>
      </select>
      <input
        type="text"
        placeholder="Content (text or image URL)"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
        required
      />
      <button type="submit" disabled={disabled}>
        {disabled ? "Server Offline" : "Save Overlay"}
      </button>
    </form>
  );
};

export default OverlayEditor;