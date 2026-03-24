import { neon } from "@netlify/neon";

export default async (req, context) => {
  if (req.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const sql = neon();
    const listId = new URL(req.url).searchParams.get("listId") || "default";

    const tasks = await sql(
      "SELECT id, text, completed, created_at FROM tasks WHERE list_id = $1 ORDER BY created_at ASC",
      [listId]
    );

    return new Response(JSON.stringify(tasks), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch tasks" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const config = {
  path: "/api/tasks"
};
