import { useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { ArrowRight, Bot, MessageCircle, X } from 'lucide-react';
import { scrollToSection } from '../utils/navigation';

const topics = [
  {
    question: 'What has Sachin built?',
    answer: 'Try CampusClear for college clearances, VoultRoute for EV charging routes, or the AI tutor for summarizing lessons.',
    action: 'Explore projects',
    section: '#projects',
  },
  {
    question: 'What tools does he use?',
    answer: 'Sachin builds interfaces with React and TypeScript, APIs with Python and FastAPI, and AI features with Gemini and Scikit-learn.',
    action: 'See skills',
    section: '#skills',
  },
  {
    question: 'Can I hire him?',
    answer: 'Sachin is open to engineering roles and freelance projects. Share your idea, timeline and contact details to start a conversation.',
    action: 'Contact Sachin',
    section: '#contact',
  },
];

export function PortfolioChat() {
  const [topic, setTopic] = useState<typeof topics[number] | null>(null);

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label="Portfolio chat"
        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 grid size-13 place-items-center rounded-full bg-navy text-surface shadow-lg shadow-navy/20 hover:bg-pine transition-colors cursor-pointer"
      >
        <MessageCircle size={23} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label="Portfolio assistant"
          side="top"
          align="end"
          sideOffset={12}
          collisionPadding={12}
          className="z-[60] w-80 max-w-[calc(100vw-2rem)] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto rounded-3xl border border-line bg-surface text-navy shadow-2xl shadow-navy/20"
        >
          <div className="flex items-center gap-3 bg-mint px-4 py-3">
            <Bot className="text-pine" size={22} />
            <h2 className="font-display font-bold">Portfolio assistant</h2>
            <Popover.Close aria-label="Close chat" className="ml-auto p-2 rounded-full cursor-pointer hover:bg-navy/10">
              <X size={17} />
            </Popover.Close>
          </div>
          <div className="p-4 text-sm">
            <p>Hi! What would you like to know about Sachin?</p>
            <div className="my-3 flex flex-wrap justify-end gap-2">
              {topics.map((item) => (
                <button
                  key={item.section}
                  type="button"
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                  className="cursor-pointer rounded-2xl border border-line px-3 py-2 text-xs font-semibold hover:border-pine aria-pressed:bg-navy aria-pressed:text-surface"
                >
                  {item.question}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {topic && (
                <div className="rounded-2xl rounded-tl-sm bg-ivory p-3 leading-relaxed">
                  <p>{topic.answer}</p>
                  <Popover.Close
                    onClick={() => scrollToSection(topic.section)}
                    className="mt-2 inline-flex items-center gap-1 text-pine font-bold cursor-pointer hover:underline"
                  >
                    {topic.action} <ArrowRight size={15} />
                  </Popover.Close>
                </div>
              )}
            </div>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
