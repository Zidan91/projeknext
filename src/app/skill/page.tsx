import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGit } from "react-icons/fa";
import Image from "next/image";

export default function SkillPage() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={50} color="#E34F26" /> },
    { name: "CSS", icon: <FaCss3Alt size={50} color="#1572B6" /> },
    { name: "JavaScript", icon: <FaJs size={50} color="#F7DF1E" /> },
    { name: "React", icon: <FaReact size={50} color="#61DAFB" /> },
    { name: "Next.js", icon: <FaReact size={50} color="#ffffffff" /> },
    { name: "Node.js", icon: <FaNodeJs size={50} color="#339933" /> },
    { name: "Git", icon: <FaGit size={50} color="#F05032" /> },
    { name: "Dart", icon: <Image src="/dart.svg" alt="Dart" width={50} height={50} /> },
    { name: "Flutter", icon: <Image src="/flutter.svg" alt="Flutter" width={50} height={50} /> },
  ];

  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>My Skills</h1>
      <p>Skill Yang Saya punya</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', marginTop: '2rem', maxWidth: '800px', margin: '2rem auto' }}>
        {skills.map((skill, index) => (
          <div key={index} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {skill.icon}
            <h3 style={{ marginTop: '0.5rem' }}>{skill.name}</h3>
          </div>
        ))}
      </div>
    </main>
  );
}
