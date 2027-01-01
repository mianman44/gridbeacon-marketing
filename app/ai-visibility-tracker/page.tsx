import type { Metadata } from "next";

import {
  Cards,
  Checklist,
  CtaBand,
  Faq,
  Hero,
  InlineCta,
  Note,
  Screenshot,
  Section,
  SeoLandingPage,
  Split,
  Stack,
  Steps,
  TextLink,
  Toc,
} from "@/components/marketing/seo-landing";
import { ProductPageStructuredData } from "@/components/marketing/structured-data";
import { pageMetadata, SIGNUP_URL } from "@/lib/seo";

/*
 * AI Visibility.
 *
 * Facts checked against the app (backend services/ai_visibility_*):
 * - Every paid plan, Solo included; Free sees an example. US only.
 * - 2 credits per answer collected; nothing for failed answers or
 *   searches with no AI answer; a stopped or failed check is refunded.
 * - Up to 10 questions per business, 20 on Agency; once or 3 times each.
 * - Asked from one location, not a grid. Repeats: 2 weeks or monthly.
 * - No PDF, share link or white label for these results yet.
 *
 * "Our own test" is the 72 live answers collected on December 27, 2026:
 * 3 cities, 2 questions, 4 tools, 3 tries. Keep its size and date next
 * to its numbers. Recounted January 1, 2027: at most 27 of 60 Maps
 * listings named by any sign (name, phone or website); one try finds
 * 62% (66% in a second run of 72) of what three find. Nothing here promises that AI will name a business.
 *
 * Screenshots are of a made-up business and are captioned so.
 */

const PATH = "/ai-visibility-tracker";
const IMAGES = "/marketing/ai-visibility";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "AI Visibility Tracker for Local Businesses | GridBeacon",
  description:
    "See how often ChatGPT, Gemini, Google AI Mode and AI Overviews name your business, which competitors they name instead, and what they said. Plans from $9 a month.",
  absoluteTitle: true,
});

const FAQS: [string, string][] = [
  [
    "What is an AI visibility tracker?",
    "A tool that asks AI assistants the questions your customers ask and records whether they name your business. GridBeacon's AI Visibility does this for local businesses, and also shows which competitors were named and the full text of each answer.",
  ],
  [
    "Which AI tools does GridBeacon check?",
    "ChatGPT, Gemini, Google AI Mode and Google AI Overviews. You choose which ones to include in each check. It doesn't check Perplexity, Claude or Grok.",
  ],
  [
    "How much does it cost?",
    "AI Visibility is included with every paid plan, from $9 a month, and uses 2 credits for each answer collected. For example, 6 questions, 4 AI tools and 3 times each is 72 answers, or up to 144 credits. You see the maximum before you start, and you aren't charged for answers that fail or don't exist.",
  ],
  [
    "Why ask the same question three times?",
    "Because AI answers vary. Asking 3 times gives a steadier score than asking once. You can choose to ask once to use fewer credits.",
  ],
  [
    "Can GridBeacon make ChatGPT recommend my business?",
    "No, and AI companies don't share how they choose which businesses to name. GridBeacon shows where you are and aren't named, and suggests things to work on based on those answers. It can't guarantee a better result.",
  ],
  [
    "Does it work outside the United States?",
    "Not yet. AI Visibility covers US businesses only. GridBeacon's Google Maps rank tracking works worldwide.",
  ],
  [
    "Will I see the same answers if I ask ChatGPT myself?",
    "Not always. AI tools can give different answers to different people and at different times. That's why the score is based on many answers rather than one.",
  ],
  [
    "Can I check it automatically?",
    "Yes. Repeat checks can run every 2 weeks or every month. They are off until you turn them on, so you're never charged for one by surprise.",
  ],
];

export default function AiVisibilityTrackerPage() {
  return (
    <SeoLandingPage>
      <ProductPageStructuredData name="AI Visibility Tracker" path={PATH} />

      <Hero
        crumb="AI Visibility Tracker"
        eyebrow="AI Visibility"
        title="Does AI Recommend Your Business?"
        lede={
          <>
            People now ask ChatGPT and Google&apos;s AI who to call. GridBeacon&apos;s
            AI visibility tracker asks the questions your customers ask, then
            shows how often you&apos;re named, who is named instead, and exactly
            what the AI said.
          </>
        }
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        primaryNote="AI Visibility needs a paid plan, from $9 a month. US businesses only."
        secondary={{ label: "See How It Works", href: "#how" }}
        facts={["ChatGPT and Gemini", "Google AI Mode and AI Overviews", "2 credits per answer"]}
        media={
          <Screenshot
            eager
            src={`${IMAGES}/results-by-question-20270101.webp`}
            width={1354}
            height={1236}
            alt="AI Visibility results table: six customer questions down the side, and how many of 3 tries named the business in ChatGPT, Gemini, AI Mode and AI Overviews"
            caption="Example with a made-up business: how many of 3 tries named it, for each question and AI tool."
          />
        }
      />

      <Section
        id="what"
        eyebrow="What you learn"
        title="What the AI Visibility Tracker Shows You"
      >
        <Cards
          columns={4}
          items={[
            { title: "How often you're named", body: "A score out of 100: the share of AI answers that name your business, in total and for each AI tool." },
            { title: "Who is named instead", body: "Every competitor the AI tools mentioned, and how often." },
            { title: "What the AI said", body: "The full text of every answer, with your business name highlighted." },
            { title: "What to work on", body: "Up to three suggestions, based on the answers in your own check." },
          ]}
        />
        {/* The wide capture is unreadable on a phone, so phones get the app's own phone layout. */}
        <Stack>
          <div className="hidden sm:block">
            <Screenshot
              src={`${IMAGES}/score-20270101.webp`}
              width={1600}
              height={357}
              sizes="(min-width: 1240px) 1180px, 100vw"
              alt="AI Visibility Score of 50 out of 100, with the share for ChatGPT, Gemini, AI Mode and AI Overviews and a chart of the score over five checks"
              caption="Example with a made-up business: the score, each AI tool's share and the score over time."
            />
          </div>
          <div className="sm:hidden">
            <Screenshot
              src={`${IMAGES}/score-phone-20270101.webp`}
              width={796}
              height={1226}
              sizes="100vw"
              alt="AI Visibility Score of 50 out of 100, with the share for ChatGPT, Gemini, AI Mode and AI Overviews and a chart of the score over five checks"
              caption="Example with a made-up business: the score, each AI tool's share and the score over time."
            />
          </div>
        </Stack>
        <Toc
          items={[
            ["Maps rankings vs AI answers", "maps-vs-ai"],
            ["How it works", "how"],
            ["Read the answers", "answers"],
            ["What it costs", "cost"],
            ["What it can't do", "limits"],
            ["FAQ", "faq"],
          ]}
        />
      </Section>

      <Section
        id="maps-vs-ai"
        tone="tint"
        eyebrow="Why check both"
        title="Ranking on Google Maps Doesn't Mean AI Names You"
        intro={
          <p>
            Before building AI Visibility, we ran our own test on December 27,
            2026: two questions in each of three US cities, asked three times in
            each of the four AI tools. That gave us 72 answers.
          </p>
        }
      >
        <Cards
          items={[
            { tag: "Every answer", title: "All 72 named local businesses", body: "When someone asks an AI tool for a local company, it names names. Yours is either there or it isn't." },
            { tag: "Maps vs AI", title: "Most top Maps listings weren't named", body: "We compared the answers with the top 20 Google Maps listings in each city. AI named fewer than half of those 60 listings." },
            { tag: "Why we ask 3 times", title: "One try misses a lot", body: "Asking once found, on average, about two-thirds of the businesses that asking three times did." },
          ]}
        />
        <Note>
          This was a small test on one day, with Maps checked from one central
          point in each city, so your trade and city may differ. To see your
          Maps side, use the{" "}
          <TextLink href="/google-maps-rank-tracker">Google Maps rank tracker</TextLink>.{" "}
          <TextLink href="/blog/ai-local-business-recommendations">Read the full results</TextLink>.
        </Note>
      </Section>

      <Section id="how" eyebrow="How it works" title="How to Check Your AI Visibility">
        <Steps
          items={[
            { title: "Choose your questions", body: "Start from suggestions based on your keywords and city, or write your own. Ask up to 10 per business, or 20 on Agency." },
            { title: "Choose the AI tools", body: "Pick any of the four, and whether to ask each question once or 3 times. You see the most it can cost before you start." },
            { title: "Run the check", body: "It usually takes a few minutes. You can leave the page; we'll email you when it's done." },
            { title: "Check again later", body: "Repeat it yourself, every 2 weeks or monthly. We only call it a change from 10 points, because scores move a little on their own." },
          ]}
        />
      </Section>

      <Section id="answers" tone="tint" eyebrow="The proof" title="Read What AI Says About Your Business">
        <Split
          media={
            <div className="mx-auto max-w-[400px]">
              <Screenshot
                src={`${IMAGES}/answer-20270101.webp`}
                width={848}
                height={1188}
                sizes="(min-width: 1024px) 420px, 100vw"
                alt="A Gemini answer to the question Best garage door repair in Dallas, with the business name highlighted in a list of four companies"
                caption="Example answer for a made-up business."
              />
            </div>
          }
        >
          <p>
            A score tells you where you stand. The answers show you why it
            looks that way. Select any result to read what the AI tool said.
          </p>
          <Checklist
            items={[
              "Your business name is highlighted wherever it appears.",
              "See who was named with you, or instead of you.",
              "For ChatGPT and Gemini, see the websites used for the answer.",
              "If a name might be yours but we aren't sure, we ask you instead of guessing.",
            ]}
          />
        </Split>
      </Section>

      <Section id="competitors" eyebrow="Competitors" title="See Which Competitors AI Names Instead">
        <Split
          reverse
          media={
            <Screenshot
              src={`${IMAGES}/who-ai-names-20270101.webp`}
              width={1100}
              height={742}
              alt="A list of businesses AI named, ordered by the share of 66 answers each one appeared in, with the tracked business in third place"
              caption="Example with made-up names: how often each business was named in 66 answers."
            />
          }
        >
          <p>
            GridBeacon counts every business named across your check, so you can
            see who AI mentions most often for your services in your city.
          </p>
          <p>
            Then it points to where you could start: a question where a
            competitor is named and you aren&apos;t, an AI tool that rarely
            mentions you, or a website AI used that doesn&apos;t lead to you.
          </p>
          <InlineCta>
            <TextLink href="/local-seo-competitor-analysis">See your competitors on Google Maps too</TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="cost"
        tone="tint"
        eyebrow="Pricing"
        title="What an AI Visibility Check Costs"
        intro={<p>It uses the same credits as your scans: 2 for each answer collected. There is no separate subscription.</p>}
      >
        <Cards
          columns={4}
          items={[
            { tag: "6 answers", title: "Up to 12 credits", body: "3 questions, 2 AI tools, asked once each." },
            { tag: "24 answers", title: "Up to 48 credits", body: "6 questions, all 4 AI tools, asked once each." },
            { tag: "72 answers", title: "Up to 144 credits", body: "6 questions, all 4 AI tools, asked 3 times each." },
            { tag: "120 answers", title: "Up to 240 credits", body: "10 questions, all 4 AI tools, asked 3 times each." },
          ]}
        />
        <Note>
          You aren&apos;t charged for answers that fail, or when Google shows no
          AI answer. If a check can&apos;t finish, or you stop it, all of its
          credits come back. Solo includes 3,000 credits a month for $9, and
          Starter 8,000 for $19.99. See <TextLink href="/pricing">all plans</TextLink>.
        </Note>
      </Section>

      <Section
        id="limits"
        eyebrow="Straight answer"
        title="What AI Visibility Doesn't Do"
        intro={<p>Worth knowing before you pay for it:</p>}
      >
        <Checklist
          variant="cross"
          items={[
            "It can't make AI recommend you, or guarantee a better score.",
            "It covers US businesses only.",
            "It doesn't check Perplexity, Claude or Grok.",
            <>It asks from one location, not every point of a grid. <TextLink href="/local-falcon-alternative">Local Falcon</TextLink> does that.</>,
            "There is no PDF report, client link or white label for these results yet.",
          ]}
        />
      </Section>

      <Section id="faq" tone="tint" eyebrow="FAQ" title="AI Visibility Questions">
        <Faq items={FAQS.map(([question, answer]) => [question, <p key="a">{answer}</p>])} />
      </Section>

      <CtaBand
        title="Find Out Whether AI Names You"
        body="Create a free account and add your business. AI Visibility is included when you choose any paid plan."
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        note="No credit card required to sign up."
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </SeoLandingPage>
  );
}
