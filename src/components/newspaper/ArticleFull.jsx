import React, { useRef, useState, useLayoutEffect, useEffect, useCallback, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import articleImg from '../../assets/NewspaperArticle.png';

const LIST_ITEM = /^(?:[-*+]|\d+\.)\s/;

// Split list blocks into one block per item so long lists can flow across
// columns/pages instead of being pushed whole to the next column.
function splitBlocks(content) {
  return content
    .split(/\n\n+/)
    .filter(b => b.trim())
    .flatMap(block => {
      if (!LIST_ITEM.test(block)) return [block];
      return block.split(/\n(?=(?:[-*+]|\d+\.)\s)/);
    });
}

const blockClass = block =>
  LIST_ITEM.test(block) ? 'article-block article-block-li' : 'article-block';

export default function ArticleFull({ article, onBack }) {
  const rawBlocks = useMemo(() => splitBlocks(article.content), [article.content]);

  const [pageGroups, setPageGroups] = useState(null);
  const [page, setPage] = useState(0);

  const measureRef = useRef(null);
  const colRef = useRef(null); // left column — source of truth for available height

  const buildPages = useCallback(() => {
    if (!measureRef.current || !colRef.current) return;
    const colH = colRef.current.offsetHeight;
    if (!colH) return;

    const children = Array.from(measureRef.current.children);
    const groups = [];
    let group = [[], []];
    let col = 0;
    let accumulated = 0;

    children.forEach((child, i) => {
      const style = window.getComputedStyle(child);
      const margins = (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
      const h = child.offsetHeight + margins;

      // Keep a heading on the same column as the block that follows it
      let needed = h;
      const next = children[i + 1];
      if (next && /^#{1,6}\s/.test(rawBlocks[i].trim())) {
        needed += next.offsetHeight + (parseFloat(window.getComputedStyle(next).marginBottom) || 0);
      }

      if (accumulated + needed > colH && accumulated > 0) {
        col++;
        accumulated = 0;
        if (col >= 2) {
          groups.push(group);
          group = [[], []];
          col = 0;
        }
      }
      group[col].push(rawBlocks[i]);
      accumulated += h;
    });

    if (group[0].length || group[1].length) groups.push(group);

    setPageGroups(groups.length ? groups : [[rawBlocks, []]]);
    setPage(0);
  }, [rawBlocks]);

  useLayoutEffect(() => {
    buildPages();
  }, [buildPages]);

  // Rebuild if window is resized (column height changes)
  useEffect(() => {
    const ro = new ResizeObserver(buildPages);
    if (colRef.current) ro.observe(colRef.current);
    // Images load after first measure; re-paginate once they have real height
    if (measureRef.current) ro.observe(measureRef.current);
    return () => ro.disconnect();
  }, [buildPages]);

  const total = pageGroups?.length ?? 1;

  return (
    <div className="article-full-spread" onClick={e => e.stopPropagation()}>
      <div className="article-img-container">
        <img src={articleImg} alt="" className="article-full-bg" />

        {/* Hidden measuring column — same width and font as one page */}
        <div className="article-measure" ref={measureRef}>
          {rawBlocks.map((block, i) => (
            <div key={i} className={blockClass(block)}>
              <ReactMarkdown>{block}</ReactMarkdown>
            </div>
          ))}
        </div>

        {/* Left page */}
        <div className="article-col article-col-left" ref={colRef}>
          {pageGroups?.[page]?.[0]?.map((block, i) => (
            <div key={i} className={blockClass(block)}>
              <ReactMarkdown>{block}</ReactMarkdown>
            </div>
          ))}
        </div>

        {/* Right page */}
        <div className="article-col article-col-right">
          {pageGroups?.[page]?.[1]?.map((block, i) => (
            <div key={i} className={blockClass(block)}>
              <ReactMarkdown>{block}</ReactMarkdown>
            </div>
          ))}
        </div>
      </div>

      <div className="article-nav">
        <button className="article-nav-btn" onClick={onBack}>← Back to paper</button>
        <span className="article-nav-page">{page + 1} / {total}</span>
        <div className="article-nav-arrows">
          <button
            className="article-nav-btn"
            onClick={() => setPage(p => p - 1)}
            disabled={page === 0}
          >◀ Prev</button>
          <button
            className="article-nav-btn"
            onClick={() => setPage(p => p + 1)}
            disabled={page === total - 1}
          >Next ▶</button>
        </div>
      </div>
    </div>
  );
}
