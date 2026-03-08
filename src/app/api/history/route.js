import sql from "@/app/api/utils/sql";

// Get all history items
export async function GET() {
  try {
    const history = await sql`
      SELECT id, description, image_url, generated_code, created_at
      FROM generation_history
      ORDER BY created_at DESC
      LIMIT 50
    `;

    return Response.json({ history, success: true });
  } catch (error) {
    console.error("Error fetching history:", error);
    return Response.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}

// Save a new history item
export async function POST(request) {
  try {
    const body = await request.json();
    const { description, imageUrl, generatedCode } = body;

    if (!generatedCode) {
      return Response.json(
        { error: "Generated code is required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO generation_history (description, image_url, generated_code)
      VALUES (${description || null}, ${imageUrl || null}, ${generatedCode})
      RETURNING id, description, image_url, generated_code, created_at
    `;

    return Response.json({ item: result[0], success: true });
  } catch (error) {
    console.error("Error saving history:", error);
    return Response.json({ error: "Failed to save history" }, { status: 500 });
  }
}
