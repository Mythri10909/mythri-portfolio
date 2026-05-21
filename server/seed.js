require("dotenv").config();
const { neon } = require("@neondatabase/serverless");

const sql = neon(process.env.DATABASE_URL);

async function seed() {
  console.log("Seeding data...");

  // Home Content
  await sql`DELETE FROM "HomeContent"`;
  await sql`
    INSERT INTO "HomeContent" (greeting, "typingTexts", subtitle, description, "profileImage")
    VALUES (
      'Hi, I''m C N Mythri',
      ARRAY['Software Engineer', 'Full Stack Developer', 'React & Node.js Developer', 'Problem Solver'],
      'Building Scalable Software Solutions',
      'Motivated Software Engineer with hands-on experience building full-stack and backend applications across clinical and enterprise domains. Skilled in React.js, Node.js, GraphQL, Java, SQL, and REST APIs. Passionate about building scalable, reliable software.',
      '/images/profile.jpg'
    )
  `;

  // Experience
  await sql`DELETE FROM "Experience"`;
  await sql`
    INSERT INTO "Experience" (company, role, period, location, points, skills, "order")
    VALUES (
      'Emmes Group',
      'Software Development Intern',
      'Feb 2026 - Present',
      'Remote',
      ARRAY[
        'Developing a clinical site management web application to centralize study, site, and investigator data for research operations.',
        'Built a scalable frontend using React.js and Tailwind CSS, improving UI consistency and responsiveness across modules.',
        'Designed and integrated GraphQL APIs with Node.js, enabling efficient and flexible data querying over REST.',
        'Managed structured clinical data using SQL databases with optimized queries for performance and reliability.',
        'Collaborated with cross-functional interns via Git workflows, improving team throughput and feature delivery cadence.'
      ],
      ARRAY['React.js', 'Tailwind CSS', 'Node.js', 'GraphQL', 'SQL', 'Git'],
      1
    )
  `;
  await sql`
    INSERT INTO "Experience" (company, role, period, location, points, skills, "order")
    VALUES (
      'Eversena',
      'Java Full Stack Intern',
      'Aug 2024 - Jan 2025',
      '',
      ARRAY[
        'Built backend modules and integrated REST APIs with relational databases using Java and SQL.',
        'Participated in code reviews and adopted best practices from senior engineers.',
        'Contributed to testing, debugging, and improving application stability across the production codebase.',
        'Collaborated with engineering teams from requirement gathering through to deployment.'
      ],
      ARRAY['Java', 'SQL', 'REST APIs', 'Git'],
      2
    )
  `;

  // Projects
  await sql`DELETE FROM "Project"`;
  await sql`
    INSERT INTO "Project" (title, description, tech, "githubUrl", "order")
    VALUES (
      'Secure Authentication & User Management System',
      'Built role-based login with password encryption, session management, and access permissions. Exposed user management functions as REST-style endpoints with input validation and error handling. Integrated JDBC with MySQL to manage authentication records and user data efficiently.',
      ARRAY['Java', 'JDBC', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      'https://github.com/Mythri10909',
      1
    )
  `;
  await sql`
    INSERT INTO "Project" (title, description, tech, "githubUrl", "order")
    VALUES (
      'Task & Attendance Tracking System (HRMS)',
      'Implemented attendance logging, approval flows, and admin dashboards for employee activity tracking. Built modules supporting real-world business workflows and management reporting.',
      ARRAY['Java', 'SQL', 'JDBC'],
      'https://github.com/Mythri10909',
      2
    )
  `;

  // Skills
  await sql`DELETE FROM "Skill"`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Languages', ARRAY['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'Python'], 1)`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Frontend', ARRAY['React.js', 'Tailwind CSS'], 2)`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Backend & APIs', ARRAY['Node.js', 'GraphQL', 'REST APIs', 'JDBC'], 3)`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Databases', ARRAY['MySQL', 'PostgreSQL'], 4)`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Tools', ARRAY['Git', 'GitHub', 'Postman', 'VS Code', 'MySQL Workbench'], 5)`;
  await sql`INSERT INTO "Skill" (category, items, "order") VALUES ('Concepts', ARRAY['OOP', 'DSA', 'DBMS', 'Operating Systems', 'SDLC', 'Agile'], 6)`;

  // Education
  await sql`DELETE FROM "Education"`;
  await sql`
    INSERT INTO "Education" (school, degree, period, cgpa, coursework, "order")
    VALUES (
      'Sree Rama Engineering College, JNTUA',
      'Bachelor of Engineering (B.E.), Computer Science',
      '2021 - 2025',
      '8.4 / 10',
      ARRAY['Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Design & Analysis of Algorithms', 'Compiler Design', 'Computer Organization & Architecture'],
      1
    )
  `;

  // Certifications
  await sql`DELETE FROM "Certification"`;
  await sql`INSERT INTO "Certification" (title, issuer, description, link, "order") VALUES ('Agile Fundamentals', 'Certification Provider', 'Scrum, sprints, and iterative delivery', 'https://github.com/Mythri10909/Certificates/blob/main/Agile%20fundamentals%20Certificate-Mythri.pdf', 1)`;
  await sql`INSERT INTO "Certification" (title, issuer, description, link, "order") VALUES ('Business Email Writing', 'Certification Provider', 'Professional written communication', 'https://github.com/Mythri10909/Certificates/blob/main/Business%20Email%20Writing%20Certificate-Mythri.pdf', 2)`;
  await sql`INSERT INTO "Certification" (title, issuer, description, link, "order") VALUES ('HTML & CSS', 'Certification Provider', 'Frontend fundamentals and styling', 'https://github.com/Mythri10909/Certificates/blob/main/HTML%20%26%20CSS%20Certificate%20-Mythri.pdf', 3)`;

  console.log("✅ All data seeded!");
}

seed().catch(e => { console.error("❌ Error:", e.message); process.exit(1); });
