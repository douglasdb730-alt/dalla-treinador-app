import ThemeButton from "../components/ThemeButton";
import Track from "../components/Track";

export default function Home() {
  return (
    <>
      <header>
        <svg
          width="56"
          height="32"
          viewBox="0 0 56 32"
          aria-label="Dalla"
          role="img"
        >
          <path
            fill="var(--red)"
            d="M0 31 13 1h7L7 31zm11 0L24 1h19c23 0 10 30-9 30zm16-9h7c7 0 13-12 5-12h-7z"
          />
        </svg>
        <ThemeButton />
      </header>
      <main>
        <section>
          <span>Assessoria de corrida</span>
          <h1>
            Dalla <strong>Treinador</strong>
          </h1>
          <p>Nosso app está a caminho.</p>
          <a href="https://www.instagram.com/dalla.treinador/">
            Acompanhe no Instagram <b aria-hidden>↗</b>
          </a>
        </section>
        <Track />
      </main>
      <footer>Discípulos de Leopoldo</footer>
    </>
  );
}
