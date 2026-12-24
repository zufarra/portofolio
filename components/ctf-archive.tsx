import { ctfCompetitions, ctfWriteupsUrl } from "@/lib/editorial-content";
import { withDots } from "@/lib/text";
import { Board } from "./board";
import { ButtonLink } from "./button-link";

const placed = ctfCompetitions.filter((ctf) => ctf.tier !== "qualifier");
const entered = ctfCompetitions.filter((ctf) => ctf.tier === "qualifier");
const years = [...new Set(entered.map((ctf) => ctf.year))];

/** Results hang as cloth flags; the remaining entries share one board, by year. */
export function CtfArchive() {
  return (
    <section className="wrap ctf" aria-labelledby="ctf-title">
      <div className="ctf-head">
        <div>
          <h2 id="ctf-title" className="title-m">
            CTF Writeups
          </h2>
          <p className="lead section-intro">
            Technical writeups documenting my approaches, analysis, and solutions to challenges from national and international Capture The Flag (CTF) competitions.
          </p>
        </div>
        <ButtonLink href={ctfWriteupsUrl} target="_blank" rel="noopener noreferrer">
          Open writeups<span className="sr-only"> (opens in a new tab)</span>
        </ButtonLink>
      </div>

      <div className="ctf-rail" aria-hidden="true" />
      <ul className="flags" aria-label="CTF finals and awards">
        {placed.map((ctf) => (
          <li key={ctf.name} className="flag" data-tier={ctf.tier}>
            <p className="title-s">{ctf.result ?? ctf.stage}</p>
            <p className="strong">{ctf.name}</p>
            <p className="flag-note">{ctf.note ? withDots(`${ctf.note} · ${ctf.year}`) : ctf.year}</p>
          </li>
        ))}
      </ul>

      <Board className="qualifiers">
        <h3 className="title-s">Qualifiers</h3>
        <div className="qualifiers-years">
          {years.map((year) => (
            <div key={year}>
              <h4>{year}</h4>
              <ul>
                {entered
                  .filter((ctf) => ctf.year === year)
                  .map((ctf) => (
                    <li key={ctf.name}>{ctf.name}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Board>
    </section>
  );
}
