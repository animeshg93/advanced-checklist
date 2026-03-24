import { neon } from "@netlify/neon";

async function runMigrations() {
  const sql = neon();

  try {
    console.log("Running database migrations...");

    // Create tasks table
    await sql(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        text VARCHAR(255) NOT NULL,
        completed BOOLEAN DEFAULT FALSE,
        list_id VARCHAR(50) DEFAULT 'default',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create indexes
    await sql(`CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id)`);
    await sql(`CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at)`);

    console.log("✅ Database migrations completed successfully!");
  } catch (error) {
    console.error("❌ Migration error:", error);
    process.exit(1);
  }
}

runMigrations();
