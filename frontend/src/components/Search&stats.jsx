import { FiSearch } from "react-icons/fi";
import "../styles/search&stats.css";
const Search_Stats = ({ search, setSearch, linksNumber, groupsNumber }) => {
  return (
    <div className="search-stats">
      <div className="search">
          <FiSearch className="search-icon" aria-hidden="true" />
        <input
          type="text"
          value={search}
          placeholder="Search by group name"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="stats">
        <p>{linksNumber} Links</p>
        <p>{groupsNumber} Groups</p>
      </div>
    </div>
  );
};

export default Search_Stats;
