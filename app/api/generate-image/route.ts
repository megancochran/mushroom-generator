import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildMushroomPrompt } from '@/lib/prompt-builder';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mushroom } = body;

    if (!mushroom) {
      return NextResponse.json(
        { error: 'Mushroom data is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    const prompt = buildMushroomPrompt(mushroom);

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      response_format: "b64_json",
    });

    const imageBase64 = response.data[0].b64_json;

    if (!imageBase64) {
      throw new Error('No image data received from OpenAI');
    }

    return NextResponse.json({
      imageBase64: `data:image/png;base64,${imageBase64}`
    });
  } catch (error) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    );
  }
}