import { useState } from "react";
import api from "../api/axios";
import "../styles/modal.css";
import { toast } from "react-toastify";
import { useData } from "../context/useData";

export default function AddGroupModal({ onClose }) {
  const [name, setName] = useState("");
  const { refreshData } = useData();

  const submit = async () => {
    if (name.length === 0) {
      toast.warning("You must provide a group name");
      return;
    }
    await api.post("/groups", { name });
    toast.success("Group added successfully!");
    refreshData();
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Group</h2>
        <input
          placeholder="Group name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={submit}>Add</button>
        </div>
      </div>
    </div>
  );
}
