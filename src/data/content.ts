import { type Poem, type Thought } from "@/lib/index";

/**
 * A collection of poems capturing the hazy, vulnerable essence of late-night writing.
 */
export const poems: Poem[] = [
  {
    id: "1",
    title: "Ghost of a Breath",
    content: `The smoke curls like questions 
I never had the courage to ask. 
It lingers in the corners of the room,
A grey architecture of things left unsaid.

I watch the cherry glow,
A tiny sun dying in my hand,
And wonder if the light we see 
Is just the memory of what was burning.`,
    date: "2026-02-12",
    mood: "Melancholy",
    tags: ["smoke", "reflection", "ephemeral"]
  },
  {
    id: "2",
    title: "3 AM Static",
    content: `The ceiling is breathing tonight.
It inhales the shadows and exhales 
The low hum of a world that won't sleep.

My thoughts are tangled in the sheets,
Frayed edges of a dream I can't quite hold.
I am writing with ink made of gravity,
Heavy and pulling towards the floor.`,
    date: "2026-02-10",
    mood: "Introspective",
    tags: ["insomnia", "vulnerability", "night"]
  },
  {
    id: "3",
    title: "Slow Motion Bruise",
    content: `The air tastes like lavender and ash.
Every movement is a ceremony now,
A slow unfolding of skin and bone.

I am terrified of how much I feel
When the noise finally stops.
It’s easier to be a ghost 
Than to be the one who haunts.`,
    date: "2026-02-05",
    mood: "Raw",
    tags: ["healing", "fear", "sensory"]
  },
  {
    id: "4",
    title: "Velvet Haze",
    content: `Wrapped in a blanket of thick blue air,
The edges of the table lose their bite.
Everything is soft, rounded, forgiven.

I found a word in the bottom of the glass,
But it dissolved before I could speak it.
Maybe some things are better 
Left as a taste on the tongue.`,
    date: "2026-01-28",
    mood: "Dreamy",
    tags: ["haze", "lost words", "comfort"]
  }
];

/**
 * Stream-of-consciousness snippets and raw fragments.
 */
export const thoughts: Thought[] = [
  {
    id: "t1",
    content: "Forgot how the ceiling looked at this hour. It's definitely breathing. Or maybe I am just finally noticing it.",
    timestamp: "2026-02-13T03:42:00",
    location: "Living Room Floor"
  },
  {
    id: "t2",
    content: "Words feel like honey when the mind is slow. Thick, sweet, and impossible to move quickly.",
    timestamp: "2026-02-12T23:15:00",
    location: "The Balcony"
  },
  {
    id: "t3",
    content: "Why does honesty only come out when the lights are low and the lungs are full of grey?",
    timestamp: "2026-02-11T01:05:00"
  },
  {
    id: "t4",
    content: "The ticking of the clock is getting louder. It sounds like it's judging my lack of productivity, but I'm busy feeling everything at once.",
    timestamp: "2026-02-09T04:20:00",
    location: "Kitchen Counter"
  },
  {
    id: "t5",
    content: "Everything is connected by invisible threads of smoke. If I pull one, does the whole room unravel?",
    timestamp: "2026-02-07T22:30:00",
    location: "Study"
  },
  {
    id: "t6",
    content: "vulnerability is a terrifying kind of freedom.",
    timestamp: "2026-02-04T02:11:00"
  }
];