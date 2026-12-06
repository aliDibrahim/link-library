import { useState } from "react";
import api from "../api/axios";
import "../styles/modal.css";
import { FaCloudUploadAlt, FaImage } from "react-icons/fa";
import { useData } from "../context/useData";

export default function EditLinkModal({ link, onClose }) {
  const { groups, refreshData } = useData();
  const [form, setForm] = useState({
    title: link.title,
    url: link.url,
    group: link.group._id,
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
    Object.entries(form).forEach(([key, value]) => {
      if (value) data.append(key, value);
    });

    await api.put(`/links/${link._id}`, data);
    refreshData();
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Edit Link</h2>

        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
        />

        <select
          value={form.group}
          onChange={(e) => setForm({ ...form, group: e.target.value })}
        >
          {groups?.map((g) => (
            <option key={g._id} value={g._id}>
              {g.name}
            </option>
          ))}
        </select>

        <div
          className={`file-upload ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          Updat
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
          <button onClick={submit}>Save</button>
        </div>
      </div>
    </div>
  );
}
