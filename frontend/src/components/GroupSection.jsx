import { useState } from "react";
import LinkCard from "./LinkCard";
import "../styles/group.css";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import EditGroupModal from "../modals/EditGroupModal";
import DeleteModal from "../modals/DelelteModal";
import { useData } from "../context/useData";
import AddLinkModal from "../modals/AddLinkModal";

export default function GroupSection({ group }) {
  const { links } = useData();
  const [editGroup, setEditGroup] = useState(false);
  const [deleteGroup, setDeleteGroup] = useState(false);
  const [addLinkInsideGroup, setAddLinkInsideGroup] = useState(false);
  const filteredLinks = links.filter((link) => link.group._id === group._id);
  return (
    <>
      <section className="group-section">
        <div className="group-header">
          <h2 className="group-title">
            {group.name}{" "}
            <span className="links-number">{filteredLinks.length}</span>
          </h2>

          <div className="group-actions">
            <button
              className="group-btn edit"
              onClick={() => setEditGroup(true)}
            >
              <FaEdit />
            </button>
            <button
              className="group-btn delete"
              onClick={() => setDeleteGroup(true)}
            >
              <FaTrash />
            </button>
            <button
              className="group-btn add"
              onClick={() => setAddLinkInsideGroup(true)}
            >
              <FaPlus />
            </button>
          </div>
        </div>

        <div className="links-grid">
          {filteredLinks.map((link) => (
            <LinkCard key={link._id} link={link} />
          ))}

          {links.length === 0 && <p className="empty">No links yet</p>}
        </div>
      </section>
      <div className="separator"></div>
      {/* EDIT GROUP MODAL */}
      {editGroup && (
        <EditGroupModal group={group} onClose={() => setEditGroup(false)} />
      )}

      {/* DELETE GROUP MODAL */}
      {deleteGroup && (
        <DeleteModal
          item={group}
          type="group"
          onClose={() => setDeleteGroup(false)}
        />
      )}

      {/*  ADD LINK INSIDE GROUP MODAL */}
      {addLinkInsideGroup && (
        <AddLinkModal
          specificGroup={group}
          onClose={() => setAddLinkInsideGroup(false)}
        />
      )}
    </>
  );
}
