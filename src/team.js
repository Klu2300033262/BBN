import React, { useEffect, useState } from "react";
import axios from "axios";
import "./team.css";


/* ================================
   DESIGNATION HIERARCHY (TOP → BOTTOM)
================================ */
const designationPriority = [
  "president",
  "vice president",
  "technical lead",
  "non technical lead",
  "tech team",
  "event manager",
  "social media lead",
  "social media team",
  "drafting",
  "session manager",
];

/* ================================
   GET DESIGNATION RANK
================================ */
const getDesignationRank = (designation) => {
  if (!designation) return designationPriority.length + 1;

  const d = designation.toLowerCase();

  for (let i = 0; i < designationPriority.length; i++) {
    if (d.includes(designationPriority[i])) {
      return i;
    }
  }

  return designationPriority.length + 1;
};

const Team = () => {

  /* ✅ SCROLL TO TOP WHEN PAGE LOADS */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // eslint-disable-next-line
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("y23");

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/team");
        const team = response.data.team || [];

        setTeamMembers(team);
        localStorage.setItem("public_team", JSON.stringify(team));
        filterByBatch(team, selectedBatch);
      } catch (error) {
        console.error("Backend error, loading from cache:", error);

        const cachedTeam = localStorage.getItem("public_team");
        if (cachedTeam) {
          const parsedTeam = JSON.parse(cachedTeam);
          setTeamMembers(parsedTeam);
          filterByBatch(parsedTeam, selectedBatch);
        } else {
          setTeamMembers([]);
          setFilteredMembers([]);
        }
      }
    };

    fetchTeamMembers();
  }, [selectedBatch]);

  /* ================================
     FILTER + SORT BY BATCH & HIERARCHY
  ================================ */
  const filterByBatch = (team, batch) => {
    const filtered = team
      .filter((member) => member.batch === batch)
      .sort(
        (a, b) =>
          getDesignationRank(a.designation) -
          getDesignationRank(b.designation)
      );

    setFilteredMembers(filtered);
  };

  const handleBatchChange = (batch) => {
    setSelectedBatch(batch);
  };

  return (
    <div className="team-container">

      {/* Batch Filter */}
      <div className="batch-filter">
        {["y22", "y23", "y24"].map((batch) => (
          <button
            key={batch}
            className={selectedBatch === batch ? "active" : ""}
            onClick={() => handleBatchChange(batch)}
          >
            {batch.toUpperCase()}
          </button>
        ))}
      </div>

      <h1 className="team-heading">Our Team</h1>

      {/* Team Grid */}
      <div className="team-grid">
        {filteredMembers.map((member) => (
          <div key={member.id} className="team-card">

            <div className="team-photo">
              {member.photo ? (
                <img src={member.photo} alt={member.full_name} />
              ) : (
                <div className="no-photo">No Photo</div>
              )}
            </div>

            <div className="team-details">
              <h2 className="team-name">{member.full_name}</h2>
              <p className="team-designation">{member.designation}</p>
              <p className="team-about">{member.about}</p>
            </div>

            {/* Social Links */}
            <div className="team-links">
              {member.linkedin_link && (
                <a
                  href={member.linkedin_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-social-icon"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
              )}

              {member.github_link && (
                <a
                  href={member.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-social-icon"
                >
                  <i className="bi bi-github"></i>
                </a>
              )}

              {member.outlook_email && (
                <a
                  href={`mailto:${member.outlook_email}`}
                  className="t-social-icon"
                >
                  <i className="bi bi-envelope"></i>
                </a>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
