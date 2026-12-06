import api from "../api/axios";
import { useData } from "../context/useData";
import "../styles/modal.css";
import { toast } from "react-toastify";

export default function DeleteModal({ item, type, onClose }) {
  const { refreshData } = useData();
  const handleDelete = async () => {
    try {
      if (type === "group") {
        await api.delete(`/groups/${item._id}`);
        toast.success(`"${item.name}" deleted successfully!`);
      } else if (type === "link") {
        await api.delete(`/links/${item._id}`);
        toast.success("Link deleted successfully!");
      }
      refreshData();
      onClose();
    } catch (error) {
      toast.error(`Failed to delete ${type}`);
      console.error(error);
    }
  };

  const title = type === "group" ? "Delete Group" : "Delete Link";
  const message =
    type === "group"
      ? `Are you sure you want to delete "${item.name}" and all its links?`
      : `Are you sure you want to delete this link?`;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
          <button onClick={handleDelete} className="delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
