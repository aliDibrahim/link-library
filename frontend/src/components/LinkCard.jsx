import { useState, useEffect, useRef } from "react";
import "../styles/card.css";
import EditLinkModal from "../modals/EditLinkModal";
import DeleteModal from "../modals/DelelteModal";

export default function LinkCard({ link }) {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [deleteLink, setDeleteLink] = useState(false);
  const containerRef = useRef(null);

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setEdit(true);
    setOpen(false);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteLink(true);
    setOpen(false);
  };

  const handleButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(!open);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [open]);
  return (
    <>
      <div className="link-card">
        <img
          src={`http://localhost:5000/uploads/${link.image}`}
          alt={link.title}
          className="link-image"
        />

        <a href={link.url} target="_blank" rel="noreferrer" className="link">
          {link.title}
        </a>

        <div className="dots-container" ref={containerRef}>
          <button className="dots" onClick={handleButtonClick}>
            ⋮
          </button>
          {open && (
            <div className="dropdown">
              <button onClick={handleEdit}>Edit</button>
              <button className="danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {edit && <EditLinkModal link={link} onClose={() => setEdit(false)} />}

      {deleteLink && (
        <DeleteModal
          item={link}
          type="link"
          onClose={() => setDeleteLink(false)}
        />
      )}
    </>
  );
}
