import { NextResponse } from "next/server";

interface RequestBody {
  name: string;
  phone: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: RequestBody = await request.json();
    const { name, phone, message } = body;

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json({ error: "Missing Telegram configuration" }, { status: 500 });
    }

    const telegramRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`,
      }),
    });

    if (!telegramRes.ok) {
      const errorText = await telegramRes.text();
      return NextResponse.json({ error: "Telegram API error", details: errorText }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
    