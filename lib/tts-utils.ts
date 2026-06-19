import { VoiceOption } from "@/types/tts";

export const voiceOptions: VoiceOption[] = [
  {
    value: "en-US-Standard-A",
    label: "English (US) - Female",
    language: "en-US",
  },
  {
    value: "en-US-Standard-B",
    label: "English (US) - Male",
    language: "en-US",
  },
  {
    value: "en-GB-Standard-A",
    label: "English (UK) - Female",
    language: "en-GB",
  },
  {
    value: "en-GB-Standard-B",
    label: "English (UK) - Male",
    language: "en-GB",
  },
  { value: "es-ES-Standard-A", label: "Spanish - Female", language: "es-ES" },
  { value: "fr-FR-Standard-A", label: "French - Female", language: "fr-FR" },
  { value: "de-DE-Standard-A", label: "German - Female", language: "de-DE" },
  { value: "it-IT-Standard-A", label: "Italian - Female", language: "it-IT" },
  {
    value: "pt-BR-Standard-A",
    label: "Portuguese (Brazil) - Female",
    language: "pt-BR",
  },
  { value: "ja-JP-Standard-A", label: "Japanese - Female", language: "ja-JP" },
  { value: "ko-KR-Standard-A", label: "Korean - Female", language: "ko-KR" },
  {
    value: "zh-CN-Standard-A",
    label: "Chinese (Mandarin) - Female",
    language: "zh-CN",
  },
];

export function validateText(text: string): {
  isValid: boolean;
  error?: string;
} {
  if (!text || typeof text !== "string") {
    return { isValid: false, error: "Text is required" };
  }

  if (text.trim().length === 0) {
    return { isValid: false, error: "Text cannot be empty" };
  }

  if (text.length > 5000) {
    return {
      isValid: false,
      error: "Text length cannot exceed 5000 characters",
    };
  }

  return { isValid: true };
}

export function sanitizeText(text: string): string {
  return text.trim().replace(/[<>]/g, "");
}

export function getVoiceByValue(value: string): VoiceOption | undefined {
  return voiceOptions.find((voice) => voice.value === value);
}

export function getVoicesByLanguage(language: string): VoiceOption[] {
  return voiceOptions.filter((voice) => voice.language === language);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function downloadAudio(audioUrl: string, filename?: string): void {
  const link = document.createElement("a");
  link.href = audioUrl;
  link.download = filename || `speech-${Date.now()}.mp3`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function createAudioFromBase64(base64Data: string): string {
  const audioBlob = new Blob([Buffer.from(base64Data, "base64")], {
    type: "audio/mpeg",
  });
  return URL.createObjectURL(audioBlob);
}
