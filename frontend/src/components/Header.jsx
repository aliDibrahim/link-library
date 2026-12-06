import { useEffect, useState } from "react";
import "../styles/header.css";
import { FiLink, FiFolderPlus } from "react-icons/fi";
import AddGroupModal from "../modals/AddGroupModal";
import AddLinkModal from "../modals/AddLinkModal";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Header() {
  const [showAddGroup, setShowAddGroup] = useState(false);
  const [showAddLink, setShowAddLink] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <header className="header">
        <h1>Link Library</h1>

        <div className="header-actions">
          <button className="action-btn" onClick={() => setShowAddGroup(true)}>
            <FiFolderPlus />
            <span>Add Group</span>
          </button>

          <button className="action-btn" onClick={() => setShowAddLink(true)}>
            <FiLink />
            <span>Add Link</span>
          </button>

          <button
            className="theme-btn"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? (
              <FaMoon className="dark" />
            ) : (
              <FaSun className="light" />
            )}
          </button>
        </div>
      </header>
      {/* ADD GROUP MODAL */}
      {showAddGroup && <AddGroupModal onClose={() => setShowAddGroup(false)} />}

      {/* ADD LINK MODAL */}
      {showAddLink && <AddLinkModal onClose={() => setShowAddLink(false)} />}
    </>
  );
}
