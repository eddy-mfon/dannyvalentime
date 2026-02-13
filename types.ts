export interface MemoryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
  rotation: number;
}

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GeneratedNote {
  text: string;
  tone: string;
}

export interface StepProps {
  onNext: () => void;
  onBack?: () => void;
}
