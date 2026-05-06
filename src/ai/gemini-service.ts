import { GoogleGenerativeAI } from "@google/generative-ai";

import { SYSTEM_PROMPT } from "@/config/assistant";

import {
  fallbackIntentParser,
  normalizeAction
} from "@/ai/intent-parser";

import { detectLanguage }
from "@/utils/language";

import guard
from "@/utils/gemini-guard";

import type {
  GeminiChatRequest,
  GeminiChatResponse
} from "@/types/assistant";

// Local-only commands
const LOCAL_ONLY_ACTIONS =
  new Set([
    "open_website",
    "open_app",
    "google_search",
    "whatsapp_message",
    "open_folder",
    "file_search",
    "open_chrome",
    "open_vscode",
    "open_youtube",
    "open_whatsapp"
  ]);

export async function askGemini(
  request: GeminiChatRequest
): Promise<GeminiChatResponse> {

  // Sanitize message
  const message =
    (request.message || "")
      .trim();

  // Empty guard
  if (!message) {

    return {

      text:
        "Message is required.",

      language:
        detectLanguage(
          message,
          request.settings.language
        ),

      action:
        fallbackIntentParser(
          message
        )
    };
  }

  // Detect language
  const language =
    detectLanguage(
      message,
      request.settings.language
    );

  // Local parser
  const localAction =
    fallbackIntentParser(
      message
    );

  // Local-only commands
  if (
    LOCAL_ONLY_ACTIONS.has(
      localAction.action
    )
  ) {

    return {

      text:
        language === "en-US"
          ? "Executing command locally."
          : "Local command execute ho raha hai.",

      language,

      action:
        localAction
    };
  }

  // Quick shortcuts
  const lower =
    message.toLowerCase();

  if (
    lower.startsWith("open ") ||
    lower.startsWith("search ") ||
    lower.startsWith("google ") ||
    lower.startsWith("youtube ")
  ) {

    const fallback =
      fallbackIntentParser(
        message
      );

    if (
      LOCAL_ONLY_ACTIONS.has(
        fallback.action
      )
    ) {

      return {

        text:
          language === "en-US"
            ? "Executing command locally."
            : "Local command execute ho raha hai.",

        language,

        action:
          fallback
      };
    }
  }

  // ENV KEY ONLY
  const key =
    process.env.GEMINI_API_KEY;

  console.log(
    "GEMINI ENV KEY =>",
    guard.maskKey(key)
  );

  // No key fallback
  if (
    !key ||
    key.includes("undefined")
  ) {

    return {

      text:
        language === "en-US"
          ? "Cloud AI unavailable. Using local assistant mode."
          : "Cloud AI unavailable hai. Local assistant mode use ho raha hai.",

      language,

      action:
        localAction
    };
  }

  // FIXED GEMINI INIT
  const genAI =
    new GoogleGenerativeAI(
      key
    );

  // FIXED MODEL CONFIG
  const model =
    genAI.getGenerativeModel({

      model:
        "gemini-1.5-flash",

      systemInstruction:
        SYSTEM_PROMPT,

      generationConfig: {
        temperature: 0.55
      }
    });

  // Convert history
  const history =
    (request.history || [])
      .slice(-12)
      .map((m) => ({

        role:
          m.role === "assistant"
            ? "model"
            : "user",

        parts: [
          {
            text:
              m.content
          }
        ]
      }));

  // Gemini requires first role=user
  while (
    history.length > 0 &&
    history[0].role !== "user"
  ) {
    history.shift();
  }

  // Request guard
  const payloadForHash =
    JSON.stringify({

      message,

      history:
        history.map(
          (h) =>
            h.parts?.[0]?.text
        )
    });

  const reqHash =
    guard.makeRequestHash(
      payloadForHash
    );

  const {
    allow,
    reason
  } =
    guard.shouldAllowRequest(
      reqHash
    );

  if (!allow) {

    console.warn(
      "Gemini blocked:",
      reason
    );

    return {

      text:
        language === "en-US"
          ? "Processing locally due to rapid requests."
          : "Rapid requests ke karan local mode use ho raha hai.",

      language,

      action:
        localAction
    };
  }

  guard.markRequestStart(
    reqHash
  );

  try {

    // SIMPLE PROMPT
    const prompt = `
User Message:
${message}

Language:
${request.settings.language}

IMPORTANT:
Return ONLY valid JSON.

Format:
{
  "text": "response",
  "language": "en-US",
  "action": {
    "action": "chat"
  }
}
`;

    // Start chat
    const chat =
      model.startChat({
        history
      });

    // Single request only
    const result =
      await chat.sendMessage(
        prompt
      );

    const raw =
      result.response.text();

    console.log(
      "RAW GEMINI RESPONSE =>",
      raw
    );

    // SAFE JSON PARSER
    try {

      const clean =
        raw
          ?.replace(/```json/g, "")
          ?.replace(/```/g, "")
          ?.trim();

      const parsed =
        JSON.parse(clean);

      let lang =
        parsed.language ||
        language;

      if (
        lang === "hinglish"
      ) {
        lang = "hi-IN";
      }

      return {

        text:
          parsed.text ||
          "Done.",

        language:
          lang,

        action:
          normalizeAction(
            parsed.action || {
              action: "chat"
            },
            message
          )
      };

    } catch (parseError) {

      console.warn(
        "Invalid JSON:",
        parseError
      );

      return {

        text:
          raw ||
          (language === "en-US"
            ? "I understood."
            : "Samajh gaya."),

        language,

        action: {
          action: "chat"
        }
      };
    }

  } catch (err: any) {

    console.error(
      "GEMINI ERROR =>",
      err?.message || err
    );

    const msg =
      err?.message ||
      String(err || "");

    // Rate limit
    if (
      /429|TooManyRequests/i
        .test(msg)
    ) {

      return {

        text:
          language === "en-US"
            ? "Rate limited. Please wait a moment."
            : "Rate limit lag gaya hai. Thodi der baad try karo.",

        language,

        action:
          localAction
      };
    }

    // Service unavailable
    if (
      /503|ServiceUnavailable/i
        .test(msg)
    ) {

      return {

        text:
          language === "en-US"
            ? "Gemini service temporarily unavailable."
            : "Gemini service temporary unavailable hai.",

        language,

        action:
          localAction
      };
    }

    // Generic fallback
    return {

      text:
        language === "en-US"
          ? "Cloud AI temporarily unavailable. Using local assistant mode."
          : "Cloud AI temporary unavailable hai. Local assistant mode use ho raha hai.",

      language,

      action:
        fallbackIntentParser(
          message
        )
    };

  } finally {

    guard.markRequestEnd(
      reqHash
    );
  }
}

export default askGemini;