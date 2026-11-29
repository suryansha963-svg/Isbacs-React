import { Link } from 'react-router-dom';
import { JOURNAL_ARTICLES } from '../data/journalArticles.js';

export default function JournalArticles() {
  return (
    <main className="page active editorial-page">
      <header className="editorial-hero">
        <div className="editorial-hero-inner">
          <Link to="/publications" className="editorial-back">← Publications &amp; Research</Link>
          <div className="editorial-kicker">Journal · Online · Monthly</div>
          <h1>Journal Articles</h1>
          <p className="editorial-journal-title">Journal of Bio Agro Chemical Research</p>
          <p className="editorial-intro">Research papers, reviews and survey studies published in the journal.</p>
          <Link to="/journal/editorial-board" className="editorial-back" style={{ marginTop: '1rem', marginBottom: 0 }}>Meet the Editorial Board →</Link>
        </div>
      </header>
      <section className="section editorial-section">
        <div className="section-inner">
          <div className="article-list">
            {JOURNAL_ARTICLES.map((a) => (
              <article className="article-card" key={a.slug}>
                <div className="pub-item-meta"><span className="pub-type journal">{a.type}</span></div>
                <h2>{a.title}</h2>
                <div className="pub-authors">{a.authors}</div>
                <div className="article-affiliation">{a.affiliation}</div>
                <p className="article-summary">{a.summary}</p>
                <div className="article-keywords">
                  {a.keywords.map((k) => <span key={k}>{k}</span>)}
                </div>
                <div className="article-actions">
                  <a href={a.pdf} target="_blank" rel="noopener noreferrer" className="article-btn primary">📄 Read PDF</a>
                  <a href={a.pdf} download className="article-btn">⬇ Download PDF</a>
                  {a.docx && <a href={a.docx} download className="article-btn">⬇ Word (.docx)</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
