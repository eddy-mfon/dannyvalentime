// Hardcoded responses to remove API key dependency
const POEM_TEMPLATES = [
  "In your eyes, I see the light,\nDanny, you make everything bright.\nA love so true, a heart so grand,\nThe best girl in all the land.",
  "Danny, my valentine, my soul,\nYou make me feel completely whole.\nWith every breath and every beat,\nYou make my life so very sweet.",
  "From the moment we first met,\nA day I never will forget.\nDanny, you are my heart's desire,\nA love that sets my soul on fire."
];

const NOTE_TEMPLATES = [
  "Danny, you are the most incredible person I know. Every day with you is a gift.",
  "I'm so lucky to have you in my life, Danny. You make everything better just by being you.",
  "To my favorite human: thank you for being mine. I love you more than words can say!",
  "Danny, you're my best friend and my greatest love. I can't wait for all our future adventures.",
  "Just a reminder that you're absolutely stunning, both inside and out. I'm obsessed with you!"
];

export const generatePoem = async (topic: string, style: string): Promise<string> => {
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 800));
  const randomIndex = Math.floor(Math.random() * POEM_TEMPLATES.length);
  return POEM_TEMPLATES[randomIndex];
};

export const generateLoveNote = async (topic: string, tone: string): Promise<string> => {
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 800));
  const randomIndex = Math.floor(Math.random() * NOTE_TEMPLATES.length);
  return NOTE_TEMPLATES[randomIndex];
};