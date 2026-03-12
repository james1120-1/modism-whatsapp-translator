import pkg from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import OpenAI from "openai";

const { Client } = pkg;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const client = new Client();

client.on("qr", qr => {
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("WhatsApp bot ready!");
});

client.on("message", async msg => {

  if (!msg.from.includes("@g.us")) return;

  const text = msg.body;

  if (text.length < 6) return;

  try {

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: "Translate between Traditional Chinese and Indonesian naturally."
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    const reply = response.choices[0].message.content;

    msg.reply(reply);

  } catch (err) {
    console.log(err);
  }

});

client.initialize();
