export async function POST(request) {
  try {
    const { prompt } = await request.json();

    if (!prompt || !prompt.trim()) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }

    // Pollinations.ai — completely free, no API key needed
    const encodedPrompt = encodeURIComponent(prompt.trim());
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true`;

    const apiResponse = await fetch(imageUrl);

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      return Response.json(
        { error: `API error (${apiResponse.status}): ${errorText}` },
        { status: apiResponse.status }
      );
    }

    // Pollinations returns the image directly as binary
    const arrayBuffer = await apiResponse.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const contentType = apiResponse.headers.get("content-type") || "image/jpeg";
    const dataUrl = `data:${contentType};base64,${base64}`;

    return Response.json({ image: dataUrl });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
