const reply = (status) => new Response(null, { status });
const TYPES = /\.(pdf|png|jpe?g|svg|webp|gif|heic|docx?|pptx?|xlsx?|odt|txt|csv|zip|rar|html|css|jsx?|tsx?|json|py)$/i;

export async function POST(request) {
  const form = await request.formData();
  const question = form.get("type") === "question";
  const token = question ? process.env.QUESTION_BOT_TOKEN : process.env.BOT_TOKEN;
  const chatId = question ? process.env.QUESTION_CHAT_ID : process.env.CHAT_ID;
  if (!token || !chatId) return reply(500);

  const student = String(form.get("student") || "").trim().slice(0, 80);
  const comment = String(form.get("comment") || "").trim().slice(0, 700);
  const file = form.get("file");

  const data = new FormData();
  data.append("chat_id", chatId);

  if (question) {
    if (student.length < 2 || comment.length < 5) return reply(400);
    data.append("text", `❓ Savol\n👤 ${student}\n💬 ${comment}`);
  } else {
    if (form.get("teacher") !== "Izzatilla" || student.split(/\s+/).length < 2 || comment.length < 5 || !TYPES.test(file?.name)) return reply(400);
    if (file.size > 4 * 1024 * 1024) return reply(413);
    data.append("caption", `📚 Uyga vazifa\n👤 ${student}\n💬 ${comment}`);
    data.append("document", file, file.name);
  }

  const method = question ? "sendMessage" : "sendDocument";
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", body: data });
  return reply(res.ok ? 200 : 502);
}