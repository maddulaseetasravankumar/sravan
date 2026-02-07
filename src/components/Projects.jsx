function Projects() {
  const projects = [
    { name: "Portfolio Website", tech: "React, CSS", link: "#" },
    { name: "Task Manager App", tech: "React, Node.js", link: "#" },
    { name: "E-commerce Site", tech: "React, Node.js, MongoDB", link: "#" },
  ];

  return (
    <section style={{ padding: "50px", background: "#f4f4f4" }}>
      <h2>My Projects</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {projects.map((project, index) => (
          <div key={index} style={{ border: "1px solid #333", padding: "20px", borderRadius: "5px", width: "200px" }}>
            <h3>{project.name}</h3>
            <p>{project.tech}</p>
            <a href={project.link} target="_blank" rel="noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
