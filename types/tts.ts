export interface TTSRequest {
  text: string;
  voice?: string;
  language?: string;
}

export interface TTSResponse {
  audio: string;
  success: boolean;
  metadata?: {
    textLength: number;
    voice: string;
    timestamp: string;
  };
}

export interface TTSError {
  error: string;
  success: false;
}

export interface VoiceOption {
  value: string;
  label: string;
  language: string;
}

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
}

export interface GenerationState {
  isGenerating: boolean;
  progress: number;
  error: string | null;
}
