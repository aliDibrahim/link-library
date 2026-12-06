import { useState } from "react";
import api from "../api/axios";
import "../styles/modal.css";
import { FaCloudUploadAlt, FaImage } from "react-icons/fa";
import { useData } from "../context/useData";

export default function AddLinkModal({ onClose, specificGroup }) {
  const { groups, refreshData } = useData();
  const [form, setForm] = useState({
    title: "",
    url: "",
    group: specificGroup?._id||"",
    image: null,
  });
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleImageChange = (file) => {
    if (file && file.type.startsWith("image/")) {
      setForm({ ...form, image: file });
      setFileName(file.name);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageChange(e.dataTransfer.files[0]);
    }
  };

  const submit = async () => {
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));

    await api.post("/links", data);
    refreshData();
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Link</h2>

        <input
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="URL"
          onChange={(e) => setForm({ ...form, url: e.target.value })}
        />

        {!specificGroup && (
          <select onChange={(e) => setForm({ ...form, group: e.target.value })}>
            <option value="">Select group</option>
            {groups.map((g) => (
              <option key={g._id} value={g._id}>
                {g.name}
              </option>
            ))}
          </select>
        )}

        <div
          className={`file-upload ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-input"
            accept="image/*"
            onChange={(e) => handleImageChange(e.target.files[0])}
            className="file-input-hidden"
          />
          <label htmlFor="file-input" className="file-upload-label">
            <div className="upload-icon">
              <FaCloudUploadAlt />
            </div>
            <div className="upload-text">
              {fileName ? (
                <>
                  <FaImage className="check-icon" />
                  <p className="file-name">{fileName}</p>
                </>
              ) : (
                <>
                  <p className="main-text">Drag and drop your image here</p>
                  <p className="sub-text">or click to browse</p>
                </>
              )}
            </div>
          </label>
        </div>

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={submit}>Add</button>
        </div>
      </div>
    </div>
  );
}
