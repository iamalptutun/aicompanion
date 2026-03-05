import { NextRequest, NextResponse } from "next/server";

const NOVITA_API_KEY = process.env.NOVITA_API_KEY;

export async function POST(req: NextRequest) {
  try {
    const { visualPrompt, characterName } = await req.json();

    if (!visualPrompt) {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }

    if (!NOVITA_API_KEY) {
      return NextResponse.json({
        imageUrl: null,
        fallback: `I'd love to show you a photo, but my camera seems to be acting up right now! 📸😊`,
      });
    }

    // Enhanced prompt for higher quality
    const enhancedPrompt = `${visualPrompt}, professional photography, 8k resolution, stunning lighting, ultra detailed, masterpiece quality, sharp focus, award winning photography`;
    const negativePrompt = "ugly, blurry, low quality, distorted, deformed, extra limbs, bad anatomy, watermark, text, logo";

    // Try txt2img endpoint
    const response = await fetch("https://api.novita.ai/v3/async/txt2img", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${NOVITA_API_KEY}`,
      },
      body: JSON.stringify({
        model_name: "realvisxlV40_v40Bakedvae_223515.safetensors",
        prompt: enhancedPrompt,
        negative_prompt: negativePrompt,
        width: 512,
        height: 768,
        sampler_name: "DPM++ 2M Karras",
        cfg_scale: 7,
        steps: 25,
        batch_size: 1,
        n_iter: 1,
        seed: -1,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Novita API error:", response.status, errText);
      return NextResponse.json({
        imageUrl: null,
        fallback: `My camera is a little shy today! Come back later for photos 😉`,
      });
    }

    const taskData = await response.json();
    const taskId = taskData.task_id;

    if (!taskId) {
      return NextResponse.json({
        imageUrl: null,
        fallback: `Couldn't start the photo session. Try again in a moment! 📸`,
      });
    }

    // Poll for result (max 30 seconds)
    let imageUrl: string | null = null;
    for (let i = 0; i < 15; i++) {
      await new Promise((r) => setTimeout(r, 2000));

      const pollRes = await fetch(`https://api.novita.ai/v3/async/task-result?task_id=${taskId}`, {
        headers: { Authorization: `Bearer ${NOVITA_API_KEY}` },
      });

      if (!pollRes.ok) continue;

      const pollData = await pollRes.json();

      if (pollData.task?.status === "TASK_STATUS_SUCCEED") {
        imageUrl = pollData.images?.[0]?.image_url || null;
        break;
      } else if (pollData.task?.status === "TASK_STATUS_FAILED") {
        break;
      }
    }

    if (imageUrl) {
      return NextResponse.json({ imageUrl });
    } else {
      return NextResponse.json({
        imageUrl: null,
        fallback: `My photo took too long to develop! I'm like vintage film sometimes 😄 Try again?`,
      });
    }
  } catch (error) {
    console.error("Image API error:", error);
    return NextResponse.json({
      imageUrl: null,
      fallback: `Something went wrong with the photo! But just imagine me smiling at you ✨`,
    });
  }
}
