export function NotFoundPage() {
  return (
    <main id="main" tabIndex={-1} className="not-found">
      <div className="container not-found-inner">
        <p className="eyebrow">404 — Not in the ledger</p>
        <p className="not-found-code mono" aria-hidden="true">
          404
        </p>
        <h1 className="not-found-title">This route has no handler.</h1>
        <p className="not-found-text">
          The page you asked for is not part of this portfolio. Every link below is a real,
          prerendered page.
        </p>
        <div className="not-found-actions">
          <a className="btn btn-primary" href="/">
            Back to the portfolio
          </a>
          <a className="btn btn-secondary" href="/resume/">
            View résumé
          </a>
          <a className="btn btn-secondary" href="/code-architecture/">
            Code &amp; Architecture
          </a>
        </div>
      </div>
    </main>
  );
}
