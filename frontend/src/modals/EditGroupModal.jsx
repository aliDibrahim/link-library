import { useState } from "react";
import api from "../api/axios";
import "../styles/modal.css";
import { toast } from "react-toastify";
import { useData } from "../context/useData";

export default function EditGroupModal({ group, onClose }) {
  const [name, setName] = useState(group.name);
  const { refreshData } = useData();

  const submit = async () => {
    if (name.length === 0) {
      toast.warning("You must provide a group name");
      return;
    }

    if (name === group.name) {
      onClose();
      return;
    }

    try {
      await api.put(`/groups/${group._id}`, { name });
      toast.success("Group updated successfully!");
      refreshData();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update group");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Edit Group</h2>
        <input
          placeholder="Group name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={submit}>Update</button>
        </div>
      </div>
    </div>
  );
}
