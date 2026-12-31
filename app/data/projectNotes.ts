import type { Project } from "../../lib/data";

export const projectNotes: Record<
  string,
  { platform: string; topic: string; sections: [string, string][] }
> = {
  "bull-desk": {
    platform: "Web & mobile",
    topic: "Market research",
    sections: [
      [
        "It started with a calendar",
        "I wanted to know whether the same stocks kept having strong months at the same time each year. I compared January with previous Januaries, then repeated that for each month. Those rankings became the first version of Bull Desk.",
      ],
      [
        "From rankings to research",
        "A ranking gave me a shortlist and a new question. Was the whole sector moving too? That led me to add sector rotation. I can also run a historical backtest to see how the ranking behaved using only the history available at each step.",
      ],
      [
        "Take the shortlist with you",
        "The Next.js dashboard has room for comparing charts and running backtests. The React Native app puts a live board, ranked stocks and individual setups within reach on a smaller screen.",
      ],
    ],
  },
  "clinical-q": {
    platform: "Web",
    topic: "Exam preparation",
    sections: [
      [
        "Practice or take a test",
        "Students can work through practice questions or sit a test, then review the results by answer type. Someone returning to a long exam can jump straight to the questions they skipped, flagged or got wrong.",
      ],
      [
        "Behind the question bank",
        "Administrators have a separate React interface for creating and editing tests, managing subscriptions and reviewing reports. The student interface keeps those controls out of the exam flow.",
      ],
    ],
  },
  "bhagavad-gita-app": {
    platform: "Mobile",
    topic: "Reading & learning",
    sections: [
      [
        "Find a verse",
        "Readers can browse 18 chapters, open a verse and see the Sanskrit text alongside Hindi and English translations. Favourites offer a shortcut back to a meaningful passage.",
      ],
      [
        "Pick up where you left off",
        "The home screen keeps the last reading position close at hand. A separate journey view records completed verses, reading streaks and milestones, leaving the verse screen focused on the text.",
      ],
    ],
  },
  "zu-chat": {
    platform: "Mobile",
    topic: "Messaging",
    sections: [
      [
        "From a first conversation to a friend",
        "Zu Chat separates random conversations from chats with friends. A friend request gives people a way to stay in touch and find each other again.",
      ],
      [
        "Keeping conversations in sync",
        "Socket.IO connects the React Native app to a Node.js backend. Separate Zustand stores track the active conversation, friend requests and unread messages so each screen can respond to new events.",
      ],
    ],
  },
  "leaving-cert-plus": {
    platform: "Web",
    topic: "Education",
    sections: [
      [
        "Study by subject",
        "Leaving Cert Plus brings study materials and quizzes together for Irish secondary school students. A student can review a topic and check their understanding with a quiz.",
      ],
      [
        "Return to revision",
        "Progress tracking gives students a starting point for their next study session. The site uses Nuxt and Pinia for the interface and application state, with Stripe for subscriptions.",
      ],
    ],
  },
  "cj-fallon": {
    platform: "Web",
    topic: "Digital publishing",
    sections: [
      [
        "A classroom bookshelf",
        "CJ Fallon brings digital textbooks, teaching resources and interactive material together for Irish schools. A teacher can plan a lesson around a textbook and use the supporting resources in class.",
      ],
      [
        "From book to activity",
        "A digital library has to serve two different tasks. Readers need to find the right book, while teachers need to locate material for a particular lesson. The web interface uses Nuxt, Pinia and Bootstrap.",
      ],
    ],
  },
};
export function platformFor(p: Project) {
  return (
    projectNotes[p.name]?.platform ??
    (p.tech.includes("React Native") ? "Mobile" : "Web")
  );
}
export function workUrl(p: Project) {
  return "/work/" + encodeURIComponent(p.name);
}
