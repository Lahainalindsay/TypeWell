import { ArticleAnswer } from "../../../src/features/editorial/ArticleAnswer";
import journalStyles from "../../../src/features/editorial/journalArticle.module.css";
import type { Metadata } from "next";
import { Breadcrumbs } from "../../../src/components/Breadcrumbs";
import { AuthorByline, RelatedGuides } from "../../../src/features/editorial/ArticleVisual";
import { typingAiArticle } from "../../../src/features/editorial/typingInTheAgeOfAi";
import { absoluteUrl } from "../../../src/lib/seo/site";
import { author, publisher } from "../../../src/lib/seo/structured";
import styles from "../hawaiian-language-revival/article.module.css";

const { path, title, description, date, image } = typingAiArticle;
const url = absoluteUrl(path);
const imageUrl = absoluteUrl(image.src);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: { title, description, url, type: "article", publishedTime: date, images: [{ ...image, url: imageUrl }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt: image.alt }] }
};

export default function TypingInTheAgeOfAiArticle() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: date,
    dateModified: date,
    image: imageUrl,
    inLanguage: "en",
    author,
    publisher
  };

  return (
    <main id="main-content" tabIndex={-1} className={`${styles.page} ${journalStyles.article}`}>
      <Breadcrumbs items={[{ name: "Journal", url: "/blog/" }, { name: "Typing in the Age of AI", url: path }]} />
      <article>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Typing technique</p>
          <h1>{title}</h1>
          <p className={styles.subtitle}>{description}</p>
          <AuthorByline date={date} />
        </header>
        <figure className={styles.hero}>
          <img {...image} srcSet="/images/typing-in-the-age-of-ai-600.webp 600w, /images/typing-in-the-age-of-ai-1000.webp 1000w, /images/typing-in-the-age-of-ai.webp 1536w" sizes="(max-width: 700px) 100vw, 1050px" fetchPriority="high" />
          <figcaption>AI-generated editorial illustration.</figcaption>
        </figure>
        <div className={styles.body}>
          <ArticleAnswer question="Is typing still worth learning in the age of AI?">Yes. Typing is still useful for entering instructions, revising AI drafts, editing code, and working quietly when dictation is impractical. Start with a one-minute test to measure your speed and accuracy, then practice the keys that cause the most errors.</ArticleAnswer>
          <p className={styles.lead}>AI can write emails, summarize meetings, explain quantum physics, and produce a suspiciously confident recipe for “healthy brownies” that somehow still contains two cups of sugar.</p>
          <p>So naturally, you might wonder: do I still need to learn how to type?</p>
          <p>Yes. Absolutely. Unequivocally. With all ten fingers, ideally.</p>
          <p>Typing is not going away just because AI showed up wearing a shiny new hat. In fact, the better AI gets, the more useful typing becomes. Strange, isn’t it? The robots arrived, and somehow your keyboard skills still matter.</p>

          <h2>AI Still Needs Instructions</h2>
          <p>AI can do a lot, but it does not read your mind. Yet. Probably.</p>
          <p>To get good results, you still need to tell it what you want. That means prompts, edits, follow-up questions, corrections, notes, outlines, and the occasional “No, not like that, make it less weird.”</p>
          <p>The faster and more clearly you can type, the faster you can think out loud on the page. And when you’re working with AI, that matters.</p>
          <p>A slow typist using AI is like someone driving a sports car in first gear. Technically, the engine is powerful. Practically, everyone behind you is annoyed.</p>

          <h2>Typing Is Thinking With Your Fingers</h2>
          <p>Good typing is not just about speed. It is about reducing friction.</p>
          <p>When you have to hunt for every key like you’re searching for buried treasure, your brain gets interrupted. You’re not fully thinking about your idea anymore. You’re thinking, “Where is the semicolon, and why is it hiding from me?”</p>
          <p>Once typing becomes automatic, your hands stop being the bottleneck. Your thoughts move more freely. You can write, revise, search, code, chat, brainstorm, and complain in group chats at full speed.</p>
          <p>That’s not just productivity. That’s modern survival.</p>

          <h2>Voice Typing Is Great Until It Isn’t</h2>
          <p>Yes, you can talk to your computer now. That’s useful. Sometimes.</p>
          <p>But voice typing has limits.</p>
          <p>It is less charming in a quiet office. It is awkward on a train. It is risky in a coffee shop if your message starts with, “Dear HR, I regret to inform you…” And it becomes deeply inconvenient the moment your dog barks, your roommate sneezes, or your software decides “quarterly report” means “courtly raccoon.”</p>
          <p>Typing is private. Typing is precise. Typing does not require you to announce your thoughts to everyone within twelve feet.</p>

          <h2>Editing Still Belongs to Humans</h2>
          <p>AI can generate text quickly, but someone still has to make it good.</p>
          <p>That someone is you.</p>
          <p>You still need to delete the awkward sentence. Fix the tone. Add the detail. Remove the phrase “in today’s fast-paced world” before it spreads. Make the message sound like a person rather than a committee of motivational posters.</p>
          <p>And editing is much easier when your fingers can keep up.</p>
          <p>Fast typing lets you shape ideas quickly. You can move paragraphs, rewrite sentences, compare versions, and make small changes without feeling like you’re chiseling words into stone.</p>

          <h2>The Keyboard Is Still Everywhere</h2>
          <p>Phones are everywhere. Voice assistants are everywhere. AI tools are everywhere.</p>
          <p>And yet, somehow, the keyboard remains undefeated.</p>
          <p>School assignments? Keyboard. Work chats? Keyboard. Spreadsheets? Keyboard. Coding? Keyboard. Searching the web? Keyboard. Writing prompts? Keyboard. Panic-emailing your boss after attaching the wrong file? Very much keyboard.</p>
          <p>Even if technology changes, typing remains one of the basic ways we interact with it. It is the handshake between your brain and the machine.</p>
          <p>A faster handshake helps.</p>

          <h2>Speed Gives You More Room to Be Lazy</h2>
          <p>Let’s be honest. Nobody learns to type because they dream of becoming “more efficient” in a deeply inspirational way.</p>
          <p>You learn to type faster so things take less time.</p>
          <p>A message that used to take ten minutes takes three. A rough draft gets done before your motivation evaporates. A form gets filled out before you forget why you opened it. A thought makes it onto the screen before it wanders off forever.</p>
          <p>Typing faster does not mean you must do more work. It means the same work becomes less annoying.</p>
          <p>That is a noble goal.</p>

          <h2>AI Rewards Clear Communicators</h2>
          <p>The better you communicate, the better your tools work.</p>
          <p>This has always been true, but AI makes it painfully obvious. A vague prompt gets vague results. A clear prompt gets something useful. A thoughtful follow-up gets something better.</p>
          <p>Typing helps you practice that clarity. It teaches you to put thoughts into words quickly, revise them, and be specific.</p>
          <p>In other words, typing is not just a mechanical skill. It is a communication skill. And in the age of AI, communication is the whole game.</p>

          <h2>So, Should You Still Practice Typing?</h2>
          <p>Yes.</p>
          <p>Practice typing because it saves time. Practice because it makes writing feel easier. Practice because computers, AI tools, search bars, documents, chats, and login forms are not going anywhere.</p>
          <p>Practice because “I’ll just use voice typing” sounds great until you have to whisper a password into your laptop like a spy with seasonal allergies.</p>
          <p>AI may change how we work, write, and learn. But you still need a fast, reliable way to get your ideas into the machine.</p>
          <p>And for now, the humble keyboard is still sitting there, waiting.</p>
          <p>Probably judging your posture.</p>
          <p>So <a href="/1-minute-typing-test/">open a typing test</a>, stretch your fingers, and get moving. The future may be powered by artificial intelligence, but it still has a spacebar.</p>

          <aside className={styles.finalCta}>
            <h2>See what your fingers can do in one minute</h2>
            <p>Check your speed and accuracy, then use <a href="/learn/">touch typing lessons</a> to make the keyboard feel more familiar.</p>
            <a className={styles.button} href="/1-minute-typing-test/">Take the 1-minute typing test →</a>
          </aside>
          <RelatedGuides topics={["wpm-vs-kph", "best-typing-test-websites"]} />
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
