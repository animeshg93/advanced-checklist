import { neon } from "@netlify/neon";

export default async (req, context) => {
  try {
    const sql = neon();

    // Create tasks table if it doesn't exist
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

    return new Response(JSON.stringify({ 
      success: true,
      message: "Database initialized successfully"
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error initializing database:", error);
    return new Response(JSON.stringify({ 
      error: "Failed to initialize database",
      details: error.message
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const config = {
  path: "/api/init"
};
