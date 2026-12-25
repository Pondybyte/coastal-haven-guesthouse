"use client";

export default function Error({ reset }) {
  return (
    <main className="error-screen">
      <span className="eyebrow">A MOMENT, PLEASE</span>
      <h1>We lost the<br /><em>thread.</em></h1>
      <p>Something unexpected interrupted the page. You can try again, or return to the beginning.</p>
      <div className="error-screen__actions">
        <button className="button button--dark" type="button" onClick={() => reset()}>Try again <span aria-hidden="true">↻</span></button>
        <a className="text-link" href="/">Back to the beginning <span aria-hidden="true">→</span></a>
      </div>
    </main>
  );
}
