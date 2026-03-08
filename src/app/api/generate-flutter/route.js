import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { description, imageUrl, modificationType } = body;

    if (!description && !imageUrl) {
      return Response.json(
        { error: "Please provide either a description or an image URL" },
        { status: 400 },
      );
    }

    // Build the prompt for Gemini
    let userPrompt = "";

    if (modificationType === "modify" && description) {
      userPrompt = `Modify the existing Flutter code based on this instruction: ${description}

Only provide the modified sections that changed. Preserve all unchanged code.`;
    } else if (imageUrl) {
      userPrompt = `Analyze this UI design image and generate complete Flutter code that recreates it.

Requirements:
- Use Material 3 design
- Create a full Flutter screen widget
- Use proper widget structure (Scaffold, AppBar, etc)
- Add comments for important sections
- Make it responsive
- Use const constructors where possible

Image URL: ${imageUrl}`;
    } else {
      userPrompt = `Generate a complete Flutter screen based on this description: ${description}

Requirements:
- Use Material 3 design
- Create a full Flutter screen widget
- Use proper widget structure (Scaffold, AppBar, Container, Column, Row, etc)
- Extract reusable widgets if necessary
- Add comments explaining important UI sections
- Follow good naming conventions
- Make it responsive
- Use const constructors where possible
- Avoid deprecated widgets

Provide only the Flutter code, ready to run in a Flutter project.`;
    }

    const systemPrompt = `You are an expert Flutter UI developer. Generate clean, production-ready Flutter code based on user requirements.

Output format:
1. Brief explanation of the UI structure (2-3 sentences)
2. Complete Flutter code in a single file
3. Ensure code can run directly in a Flutter project

Always use modern Flutter widgets and best practices.`;

    // Call Google Gemini 2.5 Pro
    const response = await fetch("/integrations/google-gemini-2-5-pro/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      return Response.json(
        { error: "Failed to generate Flutter code. Please try again." },
        { status: 500 },
      );
    }

    const data = await response.json();
    const generatedCode = data.choices?.[0]?.message?.content;

    if (!generatedCode) {
      return Response.json(
        { error: "No code was generated. Please try again." },
        { status: 500 },
      );
    }

    // Save to history
    try {
      await sql`
        INSERT INTO generation_history (description, image_url, generated_code)
        VALUES (${description || null}, ${imageUrl || null}, ${generatedCode})
      `;
    } catch (historyError) {
      console.error("Failed to save to history:", historyError);
      // Continue even if history save fails
    }

    return Response.json({
      code: generatedCode,
      success: true,
    });
  } catch (error) {
    console.error("Error generating Flutter code:", error);
    return Response.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 },
    );
  }
}
