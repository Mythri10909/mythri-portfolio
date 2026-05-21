require("dotenv").config();
const { neon } = require("@neondatabase/serverless");
const bcrypt = require("bcryptjs");

const sql = neon(process.env.DATABASE_URL);

async function setup() {
  console.log("Creating tables...");

  await sql`
    CREATE TABLE IF NOT EXISTS "Admin" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      "createdAt" TIMESTAMP DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "HomeContent" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      greeting TEXT DEFAULT '',
      "typingTexts" TEXT[] DEFAULT '{}',
      subtitle TEXT DEFAULT '',
      description TEXT DEFAULT '',
      "profileImage" TEXT DEFAULT ''
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Experience" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      company TEXT NOT NULL,
      role TEXT NOT NULL,
      period TEXT NOT NULL,
      location TEXT DEFAULT '',
      points TEXT[] DEFAULT '{}',
      skills TEXT[] DEFAULT '{}',
      "order" INT DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Project" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      image TEXT DEFAULT '',
      tech TEXT[] DEFAULT '{}',
      "githubUrl" TEXT DEFAULT '',
      "liveUrl" TEXT DEFAULT '',
      "order" INT DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Skill" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      category TEXT NOT NULL,
      items TEXT[] DEFAULT '{}',
      "order" INT DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Education" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      school TEXT NOT NULL,
      degree TEXT NOT NULL,
      period TEXT NOT NULL,
      cgpa TEXT DEFAULT '',
      coursework TEXT[] DEFAULT '{}',
      "order" INT DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Certification" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      issuer TEXT NOT NULL,
      description TEXT DEFAULT '',
      link TEXT DEFAULT '',
      "order" INT DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "Message" (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      "isRead" BOOLEAN DEFAULT false,
      "createdAt" TIMESTAMP DEFAULT now()
    )
  `;

  console.log("✅ All tables created!");

  // Create admin
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
  await sql`
    INSERT INTO "Admin" (email, password)
    VALUES (${process.env.ADMIN_EMAIL}, ${hashedPassword})
    ON CONFLICT (email) DO NOTHING
  `;
  console.log("✅ Admin user created!");
  console.log("🚀 Database setup complete!");
}

setup().catch(e => { console.error("❌ Error:", e.message); process.exit(1); });
