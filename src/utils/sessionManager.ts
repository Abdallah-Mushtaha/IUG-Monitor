import type { Message } from "./messageUtils";

export const processUserMessage = (content: string): [Message, Message] => {
  const userMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content,
    timestamp: new Date().toISOString(),
    type: "text",
  };

  const systemMessage: Message = {
    id: (Date.now() + 1).toString(),
    role: "assistant",
    content: `لقد استلمت رسالتك: "${content}"`,
    timestamp: new Date().toISOString(),
    type: "text",
  };

  return [userMessage, systemMessage];
};

export const processFileUpload = (
  fileName: string,
  serverResponse?: any
): [Message, Message] => {
  const fileMessage: Message = {
    id: Date.now().toString(),
    role: "user",
    content: `📎 تم رفع ملف: ${fileName}`,
    timestamp: new Date().toISOString(),
    type: "file",
  };

  let formattedContent = "";

  if (serverResponse && serverResponse.summary) {
    formattedContent = `
### 📊 ملخص التحليل (النتيجة: ${serverResponse.score || 0}%)

${serverResponse.summary}

---

**✅ نقاط القوة | Strengths**
${serverResponse.strengths?.map((s: string) => `* ${s}`).join("\n") || "No strengths identified."}

---

**⚠️ ملاحظات للتحسين | Weaknesses**
${serverResponse.weaknesses?.map((w: string) => `* ${w}`).join("\n") || "No weaknesses identified."}

---

**💡 الاقتراحات | Suggestions**
${serverResponse.suggestions?.map((s: string) => `* ${s}`).join("\n") || "No suggestions available."}

---
*بالتوفيق في تطوير مشروعك! 🚀*
    `.trim();
  } else {
    formattedContent = ` تم رفع ملف "${fileName}" بنجاح، ولكن لم يتم استلام تحليل مفصل من السيرفر.`;
  }

  const responseMessage: Message = {
    id: (Date.now() + 1).toString(),
    role: "assistant",
    content: formattedContent,
    timestamp: new Date().toISOString(),
    type: "text",
  };

  return [fileMessage, responseMessage];
};

export const getUploadErrorMessage = (error: any): string => {
  const msg = error.response?.data?.errors?.AIReview_NoNewContent?.[0];

  if (msg === "No New Content.") {
    return " هذا الملف تم تحليله مسبقًا، حاول تعديل الملف أو رفع ملف جديد.";
  }

  return " حدث خطأ أثناء رفع الملف.";
};