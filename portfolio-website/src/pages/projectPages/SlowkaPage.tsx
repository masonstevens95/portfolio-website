import { ProjectPageTemplate } from "../ProjectPageTemplate";

export const SlowkaPage = () => (
  <ProjectPageTemplate
    title="Słówka"
    subtitle="A web app for learning Polish from English"
  >
    <section className="w-full mx-auto px-4 text-[var(--ink)] space-y-6 text-lg leading-relaxed">
      <h2 className="text-2xl font-bold text-[var(--ink)] mb-4">What It Is</h2>

      <p>
        <strong>Słówka</strong> ("little words") is a web app I'm building to
        learn Polish. It's shaped around what the research on fast language
        learning says works: spaced repetition, lots of real input, and
        speaking early. The only score it keeps is real ability.
      </p>

      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Reviews</strong> scheduled with FSRS, over about 2,000 words
          grouped into families, with etymology on each word page.
        </li>
        <li>
          <strong>A library</strong> of Polish texts and subtitles. Each shows
          how much of it you already know; tap a word to turn its sentence into
          a card.
        </li>
        <li>
          <strong>Talk</strong>: short scenes to act out (ordering food, a
          train ticket, meeting family), with the other side read aloud and
          missed lines coming back as reviews.
        </li>
        <li>
          <strong>A grammar map</strong> and lesson path through the A1 units,
          with progress that follows you between devices.
        </li>
      </ul>

      <p>
        It's built with Svelte, Bun and Vercel, stores everything in IndexedDB
        so it works offline, and syncs to Neon Postgres when you ask it to.
      </p>

      <p>
        Try it live:{" "}
        <a
          href="https://slowka-three.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--spruce)] underline hover:text-[var(--ink)]"
        >
          slowka-three.vercel.app
        </a>
      </p>
    </section>
  </ProjectPageTemplate>
);
