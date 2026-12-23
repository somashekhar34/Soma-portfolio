import { useEffect, useRef, useState } from "react";
import "./UnselectedPage.css";

const ASSET_BASE = `${import.meta.env.BASE_URL}unselected`;

type Character = {
  name: string;
  image: string;
  caption: string;
};

type Pair = {
  title: string;
  accent: string;
  characters: [Character, Character];
};

const pairs: Pair[] = [
  {
    title: "Memory",
    accent: "#d59a5b",
    characters: [
      { name: "Eli", image: "eli.webp", caption: "Forgets the date. Never forgets what matters." },
      { name: "Tara", image: "tara.webp", caption: "Keeper of old paths and older stories." },
    ],
  },
  {
    title: "Stillness",
    accent: "#5fa08c",
    characters: [
      { name: "Aarya Guru", image: "aarya.webp", caption: "Notices everything, all at once." },
      { name: "Sloo", image: "sloo.webp", caption: "Never in a hurry. Makes the world slow down too." },
    ],
  },
  {
    title: "Spark",
    accent: "#e0793f",
    characters: [
      { name: "Aiko", image: "aiko.webp", caption: "Ten ideas at once, and one of them works." },
      { name: "Kiki", image: "kiki.webp", caption: "Leaps first. Grabs the shiny thing on the way." },
    ],
  },
  {
    title: "Heart",
    accent: "#c9697a",
    characters: [
      { name: "Noah", image: "noah.webp", caption: "Kind first, every time." },
      { name: "Milo", image: "milo.webp", caption: "Knows who needs a friend." },
    ],
  },
];

export default function UnselectedPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [viewing, setViewing] = useState<Character | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "THE UNSELECTED | A SOMA-TOON animated story";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const openViewer = (character: Character) => {
    setViewing(character);
    dialogRef.current?.showModal();
  };

  return (
    <div className="unselected-page">
      <a className="sr-only focus:not-sr-only" href="#story">
        Skip to content
      </a>
      <nav className="u-subnav">
        <a href="#story">Story</a>
        <a href="#cast">Characters</a>
        <a href="#trailer">Trailer</a>
      </nav>

      <header id="top">
        <p className="eyebrow">A SOMA-TOON animated story</p>
        <h1>THE UNSELECTED</h1>
        <p className="lead">The machines learned to think. Did anyone teach them to care?</p>
        <a className="u-button" href="#trailer">
          Watch the trailer
        </a>
      </header>

      <main>
        <section id="story">
          <h2>The story</h2>
          <p>God gave us grey matter. We created our own version of it, Artificial Intelligence.</p>
          <p>We taught machines to think, learn, create and make decisions. But did we ever teach them to care?</p>
          <p>As machines begin to optimize humanity itself, four individuals remain unpredictable.</p>
          <p>A person with <strong>Dementia.</strong> An elephant that remembers.</p>
          <p>A person with <strong>Anxiety.</strong> A sloth that embraces stillness.</p>
          <p>A person with <strong>ADHD.</strong> A monkey that thrives in chaos.</p>
          <p>A person with an <strong>Unfiltered Heart.</strong> A dog whose loyalty knows no conditions.</p>
          <p>The algorithm calls them anomalies.</p>
          <p>We call them <strong>THE UNSELECTED.</strong></p>
          <p>Four humans. Four animals. A world controlled by machines.</p>
          <p className="u-question"><strong>How are they going to save us?</strong></p>
        </section>

        <section id="cast">
          <h2>Four pairs</h2>
          <p className="hint">Select a character for a closer look.</p>
          <div className="pairs">
            {pairs.map((pair) => (
              <article key={pair.title} className="pair" style={{ "--a": pair.accent } as React.CSSProperties}>
                <h3>{pair.title}</h3>
                <div className="duo">
                  {pair.characters.map((character) => (
                    <figure key={character.name}>
                      <button
                        className="zoom"
                        type="button"
                        aria-label={`Enlarge ${character.name}`}
                        onClick={() => openViewer(character)}
                      >
                        <img
                          src={`${ASSET_BASE}/images/${character.image}`}
                          alt={character.name}
                          width={800}
                          height={1200}
                          loading="lazy"
                        />
                      </button>
                      <figcaption>
                        <h4>{character.name}</h4>
                        <p>{character.caption}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="trailer">
          <h2>Trailer</h2>
          <div className="screen">
            <video controls playsInline preload="metadata" poster={`${ASSET_BASE}/images/mars.webp`}>
              <source src={`${ASSET_BASE}/video/trailer.mp4`} type="video/mp4" />
              Your browser cannot play this video.
            </video>
          </div>
        </section>
      </main>

      <footer>
        <p>The next evolution begins on Mars.</p>
        <small>&copy; SOMA-TOON</small>
      </footer>

      <dialog
        ref={dialogRef}
        aria-labelledby="v-name"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <form method="dialog">
          <button className="u-close" aria-label="Close">
            &times;
          </button>
        </form>
        {viewing && (
          <>
            <img src={`${ASSET_BASE}/images/${viewing.image}`} alt={viewing.name} />
            <h3 id="v-name">{viewing.name}</h3>
            <p>{viewing.caption}</p>
          </>
        )}
      </dialog>
    </div>
  );
}
