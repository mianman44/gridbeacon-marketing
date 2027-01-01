import Link from "next/link";
import { BlogArticle } from "@/components/marketing/blog-article";
import styles from "@/components/marketing/blog.module.css";
import { BLOG_POSTS } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

/* Every figure was counted from the saved answers of our own test
   (December 27, 2026, 10:22 UTC; the repeat round at 10:34 UTC), with
   spelling variants of a name merged by hand. Keep the sample size
   next to the numbers, and don't name the businesses: the post is
   about the tools, not about them. Nothing here says why an AI tool
   names a business, because we don't know. */
const post = BLOG_POSTS[5];
const base = pageMetadata({ path: `/blog/${post.slug}`, title: post.seoTitle, absoluteTitle: true, description: post.description, image: { url: post.image, width: post.imageWidth, height: post.imageHeight, alt: post.imageAlt } });
export const metadata = { ...base, openGraph: { ...base.openGraph, type: "article" as const, publishedTime: post.date, modifiedTime: post.date } };

export default function AiLocalBusinessRecommendations() {
  return <BlogArticle post={post}>
    <p>AI tools do recommend local businesses, and they name them freely. We asked ChatGPT, Gemini, Google AI Mode and Google AI Overviews for a local company 72 times, and every answer named at least two. But the tools rarely agreed: of the 105 businesses they named, 62 came from one tool only, and just 5 came from all four.</p>
    <p>Here is what we did, what we found, and what it means if you run a local business.</p>
    <nav className={styles.toc} aria-label="On this page"><strong>In this post</strong><ol><li><a href="#test">How we ran the test</a></li><li><a href="#names">AI always named businesses</a></li><li><a href="#agree">The tools rarely agreed</a></li><li><a href="#repeat">Answers changed each time</a></li><li><a href="#question">The question changed the names</a></li><li><a href="#maps">Google Maps rank was a poor guide</a></li><li><a href="#sources">The websites AI used</a></li><li><a href="#do">What you can do</a></li><li><a href="#limits">Limits of this test</a></li></ol></nav>
    <h2 id="test">1. How we ran the test</h2>
    <p>On December 27, 2026, we asked two questions in each of three US cities: one for the best company, and one for an emergency.</p>
    <div className={styles.tableWrap}><table><caption>6 questions × 4 AI tools × 3 tries = 72 answers</caption><thead><tr><th>City</th><th>&ldquo;Best&rdquo; question</th><th>Emergency question</th></tr></thead><tbody>
      <tr><td>Dallas</td><td>best garage door repair in Dallas</td><td>emergency garage door repair Dallas</td></tr>
      <tr><td>Denver</td><td>best plumber in Denver</td><td>emergency plumber Denver</td></tr>
      <tr><td>Phoenix</td><td>best dentist in Phoenix</td><td>emergency dentist Phoenix</td></tr>
    </tbody></table></div>
    <p>We collected the answers through a data provider rather than from anyone&apos;s personal account. We then listed every business each answer named, and counted different spellings of the same name as one business.</p>
    <p>About ten minutes later we collected another 72 answers to the same questions, to see whether the patterns held. They did. The figures below are from the first round unless we say otherwise.</p>
    <h2 id="names">2. AI always named businesses</h2>
    <p>Not one of the 72 answers stuck to general advice. Each named between two and nine businesses, and a typical answer named five.</p>
    <p>That is a short list. Across all the answers, the tools named 28 garage door companies in Dallas, 40 plumbers in Denver and 37 dentists in Phoenix, but any one person asking would see only a handful of them.</p>
    <h2 id="agree">3. The tools rarely agreed</h2>
    <p>This was the clearest result. Of 105 businesses, 62 (59%) were named by one tool and none of the others. Only 5 were named by all four. The second round looked much the same: 66 of 106 came from one tool, and 3 came from all four.</p>
    <p>So being named by ChatGPT tells you little about Gemini, and the other way around. Even Google&apos;s own AI tools gave different lists.</p>
    <h2 id="repeat">4. Answers changed each time</h2>
    <p>We asked every question three times in each tool. Out of 24 sets of three, only 2 named exactly the same businesses each time.</p>
    <ul><li><strong>One try misses a lot.</strong> On average, a single answer contained 63% of the businesses that three answers found.</li><li><strong>Few names are steady.</strong> Only 28% of the businesses found for a question in a tool appeared in all three of its answers.</li></ul>
    <p>If you ask ChatGPT about your business once and it isn&apos;t there, that doesn&apos;t mean it never is. If it is there, that doesn&apos;t mean it always will be.</p>
    <h2 id="question">5. The question changed the names</h2>
    <p>Asking for the &ldquo;best&rdquo; company and asking for an emergency one produced mostly different lists. Only 26 of the 105 businesses were named for both. In Phoenix it was 4 of 37.</p>
    <p>That makes sense: a dentist people trust for a check-up isn&apos;t always the one open at midnight. It also means one question can&apos;t show you the whole picture.</p>
    <h2 id="maps">6. Google Maps rank was a poor guide</h2>
    <p>We also looked up the top 20 Google Maps results for each trade, searching from the center of each city. Fewer than half of those 60 listings were named in any AI answer.</p>
    <p>A first place on Maps didn&apos;t settle it either:</p>
    <div className={styles.tableWrap}><table><caption>How often AI named the business ranked first on Google Maps, out of 24 answers per city</caption><thead><tr><th>City</th><th>Search on Maps</th><th>Answers naming the #1</th></tr></thead><tbody>
      <tr><td>Dallas</td><td>garage door repair</td><td>12 of 24</td></tr>
      <tr><td>Denver</td><td>plumber</td><td>1 of 24</td></tr>
      <tr><td>Phoenix</td><td>dentist</td><td>8 of 24</td></tr>
    </tbody></table></div>
    <p>In Denver, the plumber AI named most often, in 15 of 24 answers, was 14th on Maps. Maps rankings also change from street to street, so a <Link href="/google-maps-rank-tracker">grid of points across the city</Link> would show a fuller picture than our single search.</p>
    <h2 id="sources">7. The websites AI used</h2>
    <p>ChatGPT and Gemini listed the websites behind 30 of their 36 answers. No single site dominated: they used 51 different websites, and none appeared in more than 5 of the 30 answers.</p>
    <p>The list was a mix of the companies&apos; own websites, directories such as Angi, Zocdoc and the BBB, &ldquo;best of&rdquo; lists, and the odd Reddit thread.</p>
    <h2 id="do">8. What you can do</h2>
    <p>AI companies don&apos;t publish how they choose which businesses to name, so be careful with anyone who promises to get you in. These steps are sensible whatever the method:</p>
    <ul><li><strong>Ask what your customers would ask.</strong> Use real services and your city, not your business name. Include both &ldquo;best&rdquo; and urgent questions if you do both kinds of work.</li><li><strong>Ask more than once, in more than one tool.</strong> Count how often you appear, rather than trusting one answer.</li><li><strong>Look at the websites used.</strong> If a directory or list keeps coming up, check that you&apos;re on it and that your details are right. A <Link href="/citation-audit">citation audit</Link> can find listings with the wrong details.</li><li><strong>Say clearly what you do and where.</strong> Have a page on your website for each main service and the area you cover.</li><li><strong>Keep working on Google Maps.</strong> Our test doesn&apos;t show that Maps matters less. It shows that the two need checking separately.</li></ul>
    <aside className={styles.note}><strong>Check your own business</strong><p>This test led us to build AI Visibility. It asks your customers&apos; questions in all four tools, up to three times each, and shows how often you&apos;re named, who is named instead and what the AI said. It covers US businesses and needs a paid plan, from $9 a month.</p><p><Link href="/ai-visibility-tracker">See how the AI visibility tracker works</Link></p></aside>
    <h2 id="limits">9. Limits of this test</h2>
    <p>This was a small test: three trades, three cities, one day. Other trades and smaller towns may look different, and AI tools change often. Merging name spellings took some judgment, so a count could be off by a few. We also can&apos;t say why a business was named or left out, only how often it was.</p>
    <p>Want to compare with your Maps results? The <Link href="/google-maps-rank-checker">free Google Maps rank checker</Link> shows your rank at nine points around your business.</p>
  </BlogArticle>;
}
