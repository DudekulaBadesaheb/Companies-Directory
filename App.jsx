import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterIndustry, setFilterIndustry] = useState("");

  // Load data from local JSON
  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => setCompanies(data));
  }, []);

  // Filter Logic
  const filteredCompanies = companies.filter((c) => {
    return (
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterLocation === "" || c.location === filterLocation) &&
      (filterIndustry === "" || c.industry === filterIndustry)
    );
  });

  return (
    <div className="container">
      <h1 className="title">Companies Directory</h1>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          {[...new Set(companies.map((c) => c.location))].map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>

        <select
          value={filterIndustry}
          onChange={(e) => setFilterIndustry(e.target.value)}
        >
          <option value="">All Industries</option>
          {[...new Set(companies.map((c) => c.industry))].map((ind) => (
            <option key={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <center>
        {" "}
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Location</th>
              <th>Industry</th>
            </tr>
          </thead>

          <tbody>
            {filteredCompanies.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.location}</td>
                <td>{c.industry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
}

export default App;
