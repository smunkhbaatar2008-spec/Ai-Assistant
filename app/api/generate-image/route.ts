import { auth } from "@clerk/nextjs/server";

export const POST = async (request: Request) => {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { prompt } = (await request.json()) as { prompt?: string };
  if (typeof prompt !== "string" || !prompt.trim()) {
    return Response.json({ error: "No prompt" }, { status: 400 });
  }

  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-2.6-flare",
      prompt: prompt.slice(0, 4000),
      size: "1024x1024",
      quality: "low",
      n: 1,
    }),
  });

  if (!res.ok) {
    console.error(await res.text());
    return Response.json({ error: "Image generation failed" }, { status: 500 });
  }

  const data = await res.json();
  const item = data.data?.[0];
  const image = item?.b64_json ? `data:image/png;base64,${item.b64_json}` : item?.url;
  if (!image) return Response.json({ error: "No image returned" }, { status: 500 });
  return Response.json({ image });
};
