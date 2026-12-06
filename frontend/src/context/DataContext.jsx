import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import { toast } from "react-toastify";
import api from "../api/axios";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [groups, setGroups] = useState([]);
  const [links, setLinks] = useState([]);

  const refreshData = useCallback(async () => {
    try {
      const [groupRes, linkRes] = await Promise.all([
        api.get("/groups"),
        api.get("/links"),
      ]);

      setGroups(Array.isArray(groupRes.data) ? groupRes.data : []);
      setLinks(Array.isArray(linkRes.data) ? linkRes.data : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to refresh groups and links.");
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      try {
        const [groupRes, linkRes] = await Promise.all([
          api.get("/groups"),
          api.get("/links"),
        ]);

        if (!active) return;
        setGroups(Array.isArray(groupRes.data) ? groupRes.data : []);
        setLinks(Array.isArray(linkRes.data) ? linkRes.data : []);
      } catch (error) {
        if (!active) return;
        console.error(error);
        toast.error("Failed to load groups and links.");
      }
    }

    loadInitialData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <DataContext.Provider value={{ groups, links, refreshData }}>
      {children}
    </DataContext.Provider>
  );
}

export default DataContext;