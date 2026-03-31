export default function BioContent() {
  return (
    <section
      style={{
        display: "grid",
        gap: "24px",
      }}
    >
      {/* Main Story */}
      <div
        style={{
        backgroundColor: "var(--surface)",
          border: "1px solid var(--border-color)",
          borderRadius: "20px",
          padding: "28px",
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.15)",
          color: "var(--text-color)",
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: "16px" }}>
          My Story
        </h2>

        <p style={{ color: "var(--text-color)", lineHeight: 1.9 }}>
          Hi! I’m <strong>Raymond O. Pedriña</strong>, a 3rd year Information
          Technology student with a strong interest in web development and
          software engineering. I am currently focused on building modern,
          responsive applications using technologies like React, JavaScript,
          and basic backend tools.
        </p>

        <p style={{ color: "var(--text-color)", lineHeight: 1.9 }}>
          As part of my studies, I have been developing my skills in software
          development, database design, and information assurance and security.
          I enjoy analyzing how systems are structured—from user interfaces to
          databases—and how each part works together to create efficient and
          reliable applications.
        </p>

        <p style={{ color: "var(--text-color)", lineHeight: 1.9 }}>
          I have also worked on academic and personal projects such as simple
          web applications and system-based projects, where I applied concepts
          like CRUD operations, database integration, and user interface
          design. These experiences continue to strengthen both my technical
          skills and my ability to think critically.
        </p>

        <p style={{ color: "var(--text-color)", lineHeight: 1.9 }}>
          What motivates me in programming is the ability to turn ideas into
          real and useful systems. I value continuous learning, attention to
          detail, and problem-solving, which help me grow steadily as a
          developer.
        </p>

        <p style={{ color: "var(--text-color)", lineHeight: 1.9, marginBottom: 0 }}>
          Outside of coding, I spend time exploring new technologies, watching
          tutorials, and staying updated with industry trends. I also enjoy
          listening to music and finding inspiration from other developers and
          tech communities.
        </p>
      </div>

      {/* Info Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        {[
          {
            title: "Skills I’m Building",
            text: "HTML, CSS, JavaScript, React, SQL, frontend development, and proper system documentation.",
          },
          {
            title: "My Current Focus",
            text: "Developing responsive web apps, improving database design skills, and understanding full system architecture.",
          },
          {
            title: "Areas of Interest",
            text: "Information Assurance and Security, full-stack development, and interactive system design.",
          },
          {
            title: "Future Goals",
            text: "To become a competent full-stack developer, contribute to meaningful projects, and build systems that improve everyday processes.",
          },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              backgroundColor: "var(--surface-soft)",
              border: "1px solid var(--border-color)",
              borderRadius: "18px",
              padding: "22px",
              color: "var(--text-color)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{item.title}</h3>
            <p style={{ marginBottom: 0, color: "var(--text-color)", lineHeight: 1.8 }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}