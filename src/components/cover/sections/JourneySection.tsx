import { Plus } from "lucide-react";
import { engineeringJourney } from "@/data/content";
import styles from "./JourneySection.module.css";

export default function JourneySection() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className={styles.journeySection}>
      <div className={styles.journeyContainer}>
        <header className={styles.introduction}>
          <h2 id="journey-heading" className={styles.journeyHeadline}>
            My Engineering Journey
          </h2>
          <p>{engineeringJourney.intro}</p>
        </header>

        <ol className={styles.chapters}>
          {engineeringJourney.milestones.map(({ year, title, paragraphs }) => (
            <li key={year}>
              <details name="engineering-journey" className={styles.chapter}>
                <summary>
                  <span className={styles.year}>{year}</span>
                  <span className={styles.title}>{title}</span>
                  <Plus size={24} strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className={styles.story}>
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
