function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

  return (
    <section style={{ padding: "50px" }}>
      <h2>My Skills</h2>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px", padding: 0 }}>
        {skills.map((skill, index) => (
          <li key={index} style={{ padding: "10px", border: "1px solid #333", borderRadius: "5px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
