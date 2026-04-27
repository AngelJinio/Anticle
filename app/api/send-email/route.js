import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  console.log("API HIT");

  const { title, content } = await request.json();

  try {
    await resend.emails.send({
      from: "ANTICLE <onboarding@resend.dev>",
      to: "anjiejinio@gmail.com",
      subject: `New Article Posted: ${title}`,
      html: `
        <h2>${title}</h2>
        <p>${content}</p>
        <p>Log in to ANTICLE to read and comment.</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}