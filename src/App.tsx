import { ChoirDemo } from './choir/ChoirDemo'
import { Mark } from './components/Mark'
import { ThemeToggle } from './components/ThemeToggle'

export function App() {
  return (
    <>
      <header>
        <span>Jiyoung Kim</span>
        <ThemeToggle />
      </header>
      <main>
        <h1>
          I <Mark kind="circle">design</Mark> and <Mark kind="underline">build</Mark> interfaces.
        </h1>
        <p className="lead">
          I’m a frontend developer in London, working in Figma, React and TypeScript.
        </p>

        <section aria-labelledby="work">
          <h2 id="work">Work</h2>
          <article className="featured">
            <div>
              <h3>Choir app</h3>
              <p>
                Shows a choir of about 30 people what they are singing this Sunday. It reads the
                Google Sheet the choir already keeps, so editors have no new tool to learn.
              </p>
              <p className="muted">Personal project. React, TypeScript, Cloudflare Workers.</p>
              <p>
                <a href="https://github.com/ji0kim/choir">See the code</a>
              </p>
            </div>
            <ChoirDemo />
          </article>
          <article>
            <h3>EMaC product wizard</h3>
            <p>
              A guided wizard that replaced an Excel matrix and removed a handover, so three steps
              became two. I designed the UI around the product types and the database structure, and
              built the frontend in React.
            </p>
            <p>
              I also designed and built two shared Storybook components. One is a wizard that
              reloads saved progress, so people can carry on where they left off. The other is a
              mini version for adding and editing items.
            </p>
            <p className="muted">
              EMaC, 2022 to 2026. I also provided Figma prototypes to four development squads.
            </p>
          </article>
        </section>

        <section aria-labelledby="more">
          <h2 id="more">More experience</h2>
          <article>
            <h3 className="minor">Innovation Group</h3>
            <ul className="points">
              <li>Made internal business applications responsive across screen sizes.</li>
              <li>Improved the user experience of existing pages with more consistent components.</li>
              <li>
                Set up one shared reference for colours, typography and components, in place of
                duplicate files and scattered variables.
              </li>
            </ul>
            <p className="muted">2026 to now. Blazor and C#.</p>
          </article>
          <article>
            <h3 className="minor">MYFAIR, Seoul</h3>
            <p>
              UI/UX and new pages for the company website, guided by Mouseflow and Google Analytics.
            </p>
            <p className="muted">2020 to 2021. HTML, CSS and Figma.</p>
          </article>
        </section>
      </main>
      <footer>
        <h2>Contact</h2>
        <p>
          <a href="mailto:jiyoung.kim.fe@gmail.com">jiyoung.kim.fe@gmail.com</a>
        </p>
        <p>
          <a href="https://github.com/ji0kim">GitHub</a>
          <a href="https://www.linkedin.com/in/jiyoung-kim-417105150/">LinkedIn</a>
        </p>
      </footer>
    </>
  )
}
