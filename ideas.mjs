// The idea library and its one search tool, which the MCP server of server.mjs serves to the chat.
// Each idea is a reel a creator could shoot this week: the opening line, the shape of the video and why it lands.

export const IDEAS = [
  {
    title: 'Three ways to wear one kurta',
    niche: 'fashion',
    format: 'transition',
    hook: 'I bought one kurta and refused to buy another this month.',
    shots: 'Mirror shot in the plain kurta, then three snap transitions: office, brunch, a family dinner.',
    why: 'Saving money and outfit repeats are relatable, and viewers save it for later.',
  },
  {
    title: 'My honest first week with a new serum',
    niche: 'beauty',
    format: 'talking head',
    hook: 'Day one, no filter, and I will tell you exactly what changed.',
    shots: 'Same window light every morning for seven days, a ten second update each day.',
    why: 'A diary shape brings people back for the next part and builds trust before any product claim.',
  },
  {
    title: 'A small town weekend for under one day of leave',
    niche: 'travel',
    format: 'voiceover',
    hook: 'You do not need a long holiday to feel like you went somewhere.',
    shots: 'Train window, chai stall, a fort at golden hour, the walk back, with a calm voiceover.',
    why: 'Short trips feel doable, so viewers share them with the friend they want to go with.',
  },
  {
    title: 'Packing for a hill trip in one tote bag',
    niche: 'travel',
    format: 'pov',
    hook: 'POV: you said you would pack light and actually did it.',
    shots: 'Top down shot of the bag, each item dropped in with a one word label on screen.',
    why: 'The challenge gives a clear ending, and the list makes it worth saving.',
  },
  {
    title: 'Fridge leftovers into a ten minute dinner',
    niche: 'food',
    format: 'voiceover',
    hook: 'This is what was left in my fridge, and this is what I made.',
    shots: 'Open the fridge, three ingredients on the counter, quick cooking cuts, the first bite.',
    why: 'Everyone has the same problem at 9 PM, and the before and after keeps people watching.',
  },
  {
    title: 'Things I stopped buying in my twenties',
    niche: 'lifestyle',
    format: 'carousel',
    hook: 'Five things I quietly stopped buying, and I do not miss them.',
    shots: 'Five slides with a photo each and one honest line, the last slide asks what they would add.',
    why: 'A list with an opinion starts comments, and comments push a post further.',
  },
  {
    title: 'A realistic morning before a 10 AM job',
    niche: 'lifestyle',
    format: 'pov',
    hook: 'Not a 5 AM routine. Just a morning that actually works.',
    shots: 'Alarm, snooze, tea, two minutes of stretching, getting ready, leaving on time.',
    why: 'It answers the perfect routine trend with something viewers can copy tomorrow.',
  },
  {
    title: 'The one app that runs my content calendar',
    niche: 'tech',
    format: 'talking head',
    hook: 'I post every day and I plan it in fifteen minutes on Sunday.',
    shots: 'Face to camera with screen recordings of the calendar, ending on the week fully planned.',
    why: 'Creators want to know how other creators work, and a clear result makes the tip believable.',
  },
  {
    title: 'Asking an AI to plan my week of posts',
    niche: 'tech',
    format: 'voiceover',
    hook: 'I asked an AI to plan my week of posts. Here is what I kept and what I deleted.',
    shots: 'Screen recording of the plan, a tick or a cross on each idea, then the one I actually shot.',
    why: 'An honest review of a tool feels real, and the kept and deleted split gives a reason to watch to the end.',
  },
  {
    title: 'Styling a plain white shirt for a whole week',
    niche: 'fashion',
    format: 'carousel',
    hook: 'One white shirt, seven days, no one noticed.',
    shots: 'Seven mirror photos with the day and one styling note on each slide.',
    why: 'A simple rule makes it easy to follow, and the last slide invites people to try it.',
  },
  {
    title: 'A street food spot my city keeps a secret',
    niche: 'food',
    format: 'talking head',
    hook: 'If you live here and have not tried this, we need to talk.',
    shots: 'Walking up to the stall talking to camera, the order, the first bite, the price on screen.',
    why: 'Local pride gets tags and shares, and the price on screen answers the first comment.',
  },
  {
    title: 'Skincare shelf edit: keep, use up, gone',
    niche: 'beauty',
    format: 'transition',
    hook: 'My shelf was full and my skin was not happier, so I sorted it.',
    shots: 'The crowded shelf, each product moved into three baskets, then the clean shelf reveal.',
    why: 'A reveal at the end holds attention, and the three baskets give a clear story.',
  },
];

// The library's words for niche and format, offered to the model as the only values it may send, since a word
// outside them would find no idea.
export const NICHES = [...new Set(IDEAS.map((idea) => idea.niche))].sort();
export const FORMATS = [...new Set(IDEAS.map((idea) => idea.format))].sort();

export const FIND_IDEAS = 'find_reel_ideas';

export const IDEA_TOOLS = [
  {
    name: FIND_IDEAS,
    description: 'Find reel ideas in the library by niche and format. With no arguments it lists every idea.',
    inputSchema: {
      type: 'object',
      properties: {
        niche: { type: 'string', enum: NICHES, description: 'The creator\'s niche. Leave it out for any niche.' },
        format: { type: 'string', enum: FORMATS, description: 'The shape of the reel. Leave it out for any format.' },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

function readChoice(value, allowed, name) {
  if (value === undefined || value === null || value === '') {
    return { value: null };
  }
  const word = typeof value === 'string' ? value.trim().toLowerCase() : value;
  if (typeof word === 'string' && allowed.includes(word)) {
    return { value: word };
  }
  return { error: `${name} must be one of ${allowed.join(', ')}, or left out. It was ${JSON.stringify(value)}.` };
}

// The ideas of the niche and the format, or the error the model reads when a value is not in the library.
export function findIdeas(args = {}) {
  const niche = readChoice(args.niche, NICHES, 'niche');
  if ('error' in niche) {
    return niche;
  }
  const format = readChoice(args.format, FORMATS, 'format');
  if ('error' in format) {
    return format;
  }
  return {
    ideas: IDEAS.filter((idea) => (!niche.value || idea.niche === niche.value)
      && (!format.value || idea.format === format.value)),
  };
}
