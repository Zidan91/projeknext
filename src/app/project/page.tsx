"use client";

import projects from "../../../data/projects";
import { useState } from "react";

export default function ProjectPage() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Projects</h1>
      <p>Projek yang pernah saya Kerjakan</p>
      <div style={{ marginTop: '2rem' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              marginBottom: '2rem',
              border: '1px solid #ccc',
              padding: '1rem',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              transform: hoveredProject === project.id ? 'scale(1.05)' : 'scale(1)',
              cursor: 'pointer'
            }}
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div style={{ marginTop: '1rem' }}>

            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
