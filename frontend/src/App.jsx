import Header from "./components/Header";
import GroupSection from "./components/GroupSection";
import { ToastContainer } from "react-toastify";
import { useData } from "./context/useData";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { useState } from "react";
import Search_Stats from "./components/Search&stats";

function App() {
  const { links, groups } = useData();
  const [search, setSearch] = useState("");
  const filterdGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <ToastContainer
        position="bottom-left"
        autoClose={2000}
        newestOnTop
        theme="dark"
      />
      <Header linksNumber={links.length} groupsNumber={groups.length} />
      {/* Groups search and stats */}
      <Search_Stats
        search={search}
        setSearch={setSearch}
        linksNumber={links.length}
        groupsNumber={groups.length}
      />
      {/* GROUP SECTIONS */}
      {filterdGroups.map((group) => (
        <GroupSection key={group._id} group={group} />
      ))}
      <ScrollToTopButton />
    </>
  );
}

export default App;
