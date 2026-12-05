const ADJECTIVES: readonly string[] = [
  'turbo', 'mega', 'neon', 'cosmic', 'atomic', 'sleepy', 'sneaky', 'wobbly',
  'grumpy', 'fancy', 'funky', 'dizzy', 'jolly', 'rusty', 'shiny', 'fuzzy',
  'crispy', 'spicy', 'salty', 'lucky', 'mighty', 'tiny', 'giant', 'silent',
  'noisy', 'retro', 'laser', 'hyper', 'quantum', 'glitchy', 'analog', 'caffeinated',
];

const NOUNS: readonly string[] = [
  'modem', 'floppy', 'joystick', 'cassette', 'toaster', 'capybara', 'penguin', 'potato',
  'kernel', 'gopher', 'walkman', 'mainframe', 'router', 'keyboard', 'cursor', 'sprite',
  'cartridge', 'diskette', 'compiler', 'semicolon', 'transistor', 'capacitor', 'pager', 'arcade',
  'robot', 'otter', 'llama', 'raccoon', 'pigeon', 'waffle', 'noodle', 'pretzel',
];

const pick = (words: readonly string[]) => words[Math.floor(Math.random() * words.length)];

export const randomVisitorName = () => `${pick(ADJECTIVES)}-${pick(NOUNS)}`;

export const isVisitorName = (name: string): boolean => {
  const [adjective, noun, ...rest] = name.split('-');
  return rest.length === 0 && ADJECTIVES.includes(adjective) && NOUNS.includes(noun);
};
