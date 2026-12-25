export default function NotFound() {
  return (
    <main className="error-screen">
      <span className="eyebrow">404 · A WRONG TURN</span>
      <h1>This path<br /><em>ends at the sea.</em></h1>
      <p>We couldn’t find the page you were looking for. The coast is still right where you left it.</p>
      <a className="button button--dark" href="/">Back to Coastal Haven <span aria-hidden="true">→</span></a>
    </main>
  );
}
