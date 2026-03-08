import sql from "@/app/api/utils/sql";

// Delete a history item
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return Response.json(
        { error: "History ID is required" },
        { status: 400 },
      );
    }

    await sql`
      DELETE FROM generation_history
      WHERE id = ${id}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deleting history:", error);
    return Response.json(
      { error: "Failed to delete history item" },
      { status: 500 },
    );
  }
}
