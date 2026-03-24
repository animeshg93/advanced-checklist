import { neon } from "@netlify/neon";

export default async (req, context) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const { text, listId = "default" } = await req.json();

    if (!text || text.trim().length === 0) {
      return new Response(JSON.stringify({ error: "Task text is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const sql = neon();

    const result = await sql(
      "INSERT INTO tasks (text, completed, list_id) VALUES ($1, $2, $3) RETURNING id, text, completed, created_at",
      [text.trim(), false, listId]
    );

    return new Response(JSON.stringify(result[0]), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error adding task:", error.message, error);
    return new Response(JSON.stringify({ 
      error: "Failed to add task",
      details: error.message 
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const config = {
  path: "/api/tasks/add"
};
