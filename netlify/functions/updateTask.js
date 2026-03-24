import { neon } from "@netlify/neon";

export default async (req, context) => {
  if (req.method !== "PUT") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const { id, text, completed, listId = "default" } = await req.json();

    if (!id) {
      return new Response(JSON.stringify({ error: "Task ID is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const sql = neon();

    const result = await sql(
      "UPDATE tasks SET text = COALESCE($1, text), completed = COALESCE($2, completed), updated_at = CURRENT_TIMESTAMP WHERE id = $3 AND list_id = $4 RETURNING id, text, completed, created_at",
      [text || null, completed !== undefined ? completed : null, id, listId]
    );

    if (result.length === 0) {
      return new Response(JSON.stringify({ error: "Task not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify(result[0]), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error updating task:", error);
    return new Response(JSON.stringify({ error: "Failed to update task" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const config = {
  path: "/api/tasks/update"
};
