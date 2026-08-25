import React, { useEffect, useState } from "react";
import axios from "axios";
import "./projects.css"; // CSS for styling

const Projects = () => {
    const [projects, setProjects] = useState([]);
    

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/projects");
                console.log("Fetched from backend:", response.data.projects);

                setProjects(response.data.projects);
                localStorage.setItem("public_projects", JSON.stringify(response.data.projects));
            } catch (error) {
                console.error("Backend error, loading from localStorage:", error);
                const cachedProjects = localStorage.getItem("public_projects");
                if (cachedProjects) {
                    setProjects(JSON.parse(cachedProjects));
                    console.log("Loaded projects from cache");
                } else {
                    console.log("No cached data found");
                }
            }
        };

        fetchProjects();
    }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
    return (
        <div className="projects-container">
            <h1 className="projects-heading">Our Projects</h1>

            {projects.length === 0 ? (
                <p className="no-projects">No project data available.</p>
            ) : (
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-details">
                                <h2 className="project-title">{project.title}</h2>
                                <p className="project-description">{project.description}</p>
                                <p className="project-status">
                                    <strong>Status:</strong> {project.status}
                                </p>
                                <p className="project-deadline">
                                    <strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}
                                </p>
                            </div>

                            <div className="project-team">
                                <h3>Team Members:</h3>
                                <ul className="team-list">
                                    {project.teamMembers && project.teamMembers.length > 0 ? (
                                        project.teamMembers.map((member, idx) => (
                                            <li key={idx} className="team-member">
                                                <p><strong>Name:</strong> {member.name}</p>
                                                <p><strong>Reg No:</strong> {member.reg_no}</p>
                                            </li>
                                        ))
                                    ) : (
                                        <li>No team members listed.</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Projects;
