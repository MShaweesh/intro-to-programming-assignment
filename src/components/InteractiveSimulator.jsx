import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const makeMatrix = (rows, cols, min, max) =>
  Array.from({ length: rows }, () => Array.from({ length: cols }, () => randInt(min, max)));

export default function InteractiveSimulator({ problemId, copy }) {
  const [q1, setQ1] = useState(() => [
    [59, 17, 26],
    [89, 49, 94],
    [27, 87, 98],
  ]);

  const [q2Arr, setQ2Arr] = useState(() => [71, 68, 88, 8, 75, 37, 80, 38, 70, 61]);
  const [q2X, setQ2X] = useState(20);

  const [q3, setQ3] = useState(() => [
    [60, 62, 27, 61, 93],
    [40, 34, 14, 24, 34],
    [64, 45, 64, 59, 19],
    [13, 69, 50, 77, 94],
    [16, 66, 93, 98, 79],
  ]);

  const [q4, setQ4] = useState(() => [
    [23, 29, 7, 57],
    [69, 82, 3, 34],
    [99, 43, 68, 79],
    [100, 20, 30, 90],
    [9, 94, 43, 14],
    [80, 67, 96, 48],
  ]);

  const [q5, setQ5] = useState(() => [
    38, 9, 33, 27, 38, 38, 43, 21, 36, 48, 36, 48, 20, 3, 33, 15, 30, 4, 30, 21, 34, 35, 6, 32,
    37, 25, 26, 10, 6, 34,
  ]);

  const [q6, setQ6] = useState(() => [
    [70, 87, 77],
    [19, 92, 65],
    [72, 45, 46],
  ]);

  const handleRegenerate = () => {
    if (problemId === 1) setQ1(makeMatrix(3, 3, 1, 100));
    if (problemId === 2) setQ2Arr(Array.from({ length: 10 }, () => randInt(1, 100)));
    if (problemId === 3) setQ3(makeMatrix(5, 5, 1, 100));
    if (problemId === 4) setQ4(makeMatrix(6, 4, 1, 100));
    if (problemId === 5) setQ5(Array.from({ length: 30 }, () => randInt(1, 50)));
    if (problemId === 6) setQ6(makeMatrix(3, 3, 0, 100));
  };

  if (problemId === 1) {
    const flat = q1.flat();
    const minVal = Math.min(...flat);
    const maxVal = Math.max(...flat);
    const norm = q1.map((row) =>
      row.map((v) => (maxVal === minVal ? 0 : (v - minVal) / (maxVal - minVal)))
    );

    return (
      <div className="sim-panel">
        <div className="sim-toolbar">
          <span className="eyebrow-tag mono">
            min = {minVal} &nbsp;|&nbsp; max = {maxVal}
          </span>
          <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
            <RefreshCw size={15} />
            <span>{copy.regenerate}</span>
          </button>
        </div>
        <div className="sim-matrices-row">
          <div className="matrix-box">
            <div className="matrix-caption">{copy.originalMatrix} (3×3)</div>
            <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {q1.flat().map((val, i) => (
                <div
                  key={i}
                  className={`matrix-cell ${
                    val === minVal ? 'highlight-coral' : val === maxVal ? 'highlight-emerald' : ''
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          </div>
          <div className="matrix-box">
            <div className="matrix-caption">{copy.normalizedMatrix}</div>
            <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {norm.flat().map((val, i) => {
                const alpha = (0.1 + val * 0.52).toFixed(2);
                const borderAlpha = (0.25 + val * 0.65).toFixed(2);
                return (
                  <div
                    key={i}
                    className="matrix-cell heatmap-cell"
                    style={{
                      background: `rgba(99, 102, 241, ${alpha})`,
                      borderColor: `rgba(99, 102, 241, ${borderAlpha})`,
                    }}
                    title={`Normalized: ${val.toFixed(6)}`}
                  >
                    {val.toFixed(3)}
                  </div>
                );
              })}
            </div>
            <div className="heatmap-legend">
              <span>{copy.heatmapMin}</span>
              <span className="heatmap-bar-seq" aria-hidden="true" />
              <span>{copy.heatmapMax}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (problemId === 2) {
    const target = Number.isNaN(Number(q2X)) ? 0 : Number(q2X);
    const sqDists = q2Arr.map((v) => (v - target) ** 2);
    const minDist = Math.min(...sqDists);
    const bestIdx = sqDists.indexOf(minDist);
    const closestVal = q2Arr[bestIdx];

    return (
      <div className="sim-panel">
        <div className="sim-toolbar">
          <label className="sim-input-group">
            <span>{copy.enterX}</span>
            <input
              type="number"
              className="sim-input"
              value={q2X}
              onChange={(e) => setQ2X(e.target.value)}
            />
          </label>
          <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
            <RefreshCw size={15} />
            <span>{copy.regenerate}</span>
          </button>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">
            <span>{copy.originalMatrix} (10)</span>
            <span>
              {copy.closestResult}:{' '}
              <strong style={{ color: 'var(--accent-secondary)' }}>{closestVal}</strong>
            </span>
          </div>
          <div
            className="matrix-grid"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))' }}
          >
            {q2Arr.map((val, idx) => (
              <div
                key={idx}
                className={`matrix-cell ${idx === bestIdx ? 'highlight-emerald' : ''}`}
                title={`(x - X)² = ${sqDists[idx]}`}
              >
                <div>{val}</div>
                <div style={{ fontSize: '0.68rem', opacity: 0.72, marginTop: 2 }}>
                  d²={sqDists[idx].toFixed(0)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (problemId === 3) {
    const colSecond = [0, 1, 2, 3, 4].map((c) => {
      const colVals = q3.map((row) => row[c]).sort((a, b) => a - b);
      return colVals[colVals.length - 2];
    });
    const highlighted = new Set();
    for (let c = 0; c < 5; c++) {
      for (let r = 0; r < 5; r++) {
        if (q3[r][c] === colSecond[c]) {
          highlighted.add(`${r}-${c}`);
          break;
        }
      }
    }

    return (
      <div className="sim-panel">
        <div className="sim-toolbar">
          <span className="eyebrow-tag mono">np.partition(array, -2, axis=0)[-2]</span>
          <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
            <RefreshCw size={15} />
            <span>{copy.regenerate}</span>
          </button>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">{copy.originalMatrix} (5×5)</div>
          <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {q3.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`matrix-cell ${highlighted.has(`${r}-${c}`) ? 'highlight-cyan' : ''}`}
                >
                  {val}
                </div>
              ))
            )}
          </div>
          <div className="sim-summary-pill">
            {copy.secondLargestResult}: [{colSecond.join(', ')}]
          </div>
        </div>
      </div>
    );
  }

  if (problemId === 4) {
    const rowSums = q4.map((r) => r.reduce((a, b) => a + b, 0));
    const evenIndices = rowSums
      .map((sum, idx) => (sum % 2 === 0 ? idx : -1))
      .filter((i) => i !== -1);

    return (
      <div className="sim-panel">
        <div className="sim-toolbar">
          <span className="eyebrow-tag mono">matrix.sum(axis=1) % 2 == 0</span>
          <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
            <RefreshCw size={15} />
            <span>{copy.regenerate}</span>
          </button>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">{copy.originalMatrix} (6×4)</div>
          <div className="matrix-scroll">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, direction: 'ltr', minWidth: 340 }}>
              {q4.map((row, r) => {
                const isEven = rowSums[r] % 2 === 0;
                return (
                  <div
                    key={r}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '44px repeat(4, 1fr) 82px',
                      gap: 6,
                      alignItems: 'center',
                    }}
                  >
                    <div className="matrix-cell" style={{ opacity: 0.75 }}>
                      r[{r}]
                    </div>
                    {row.map((val, c) => (
                      <div key={c} className={`matrix-cell ${isEven ? 'highlight-emerald' : ''}`}>
                        {val}
                      </div>
                    ))}
                    <div className={`matrix-cell ${isEven ? 'highlight-cyan' : ''}`}>
                      Σ={rowSums[r]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="sim-summary-pill">
            {copy.evenRowsResult}: [{evenIndices.join(', ')}]
          </div>
        </div>
      </div>
    );
  }

  if (problemId === 5) {
    const updated = q5.map((x) => (x % 3 === 0 || x % 5 === 0 ? -1 : x));
    const maskedTotal = updated.filter((v) => v === -1).length;

    return (
      <div className="sim-panel">
        <div className="sim-toolbar">
          <span className="eyebrow-tag mono">
            {copy.maskedCount}: <strong>{maskedTotal} / 30</strong>
          </span>
          <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
            <RefreshCw size={15} />
            <span>{copy.regenerate}</span>
          </button>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">{copy.resultMatrix} (30)</div>
          <div
            className="matrix-grid"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(52px, 1fr))' }}
          >
            {updated.map((val, i) => (
              <div
                key={i}
                className={`matrix-cell ${val === -1 ? 'highlight-coral' : 'highlight-cyan'}`}
                title={`Original: ${q5[i]}`}
              >
                <div>{val}</div>
                <div style={{ fontSize: '0.64rem', opacity: 0.65 }}>{q5[i]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const means = q6.map((row) => row.reduce((a, b) => a + b, 0) / row.length);
  const centered = q6.map((row, r) => row.map((v) => v - means[r]));
  const maxAbs = Math.max(1, ...centered.flat().map((v) => Math.abs(v)));

  return (
    <div className="sim-panel">
      <div className="sim-toolbar">
        <span className="eyebrow-tag mono">array - row_means.reshape(3, 1)</span>
        <button type="button" className="glass-btn glass-btn-accent" onClick={handleRegenerate}>
          <RefreshCw size={15} />
          <span>{copy.regenerate}</span>
        </button>
      </div>
      <div className="sim-matrices-row">
        <div className="matrix-box">
          <div className="matrix-caption">{copy.originalMatrix} (3×3)</div>
          <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {q6.flat().map((v, i) => (
              <div key={i} className="matrix-cell">
                {v}
              </div>
            ))}
          </div>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">{copy.rowMeansLabel}</div>
          <div className="matrix-grid" style={{ gridTemplateColumns: '1fr' }}>
            {means.map((m, i) => (
              <div key={i} className="matrix-cell highlight-cyan">
                Row {i}: μ = {m.toFixed(2)}
              </div>
            ))}
          </div>
        </div>
        <div className="matrix-box">
          <div className="matrix-caption">{copy.centeredMatrix}</div>
          <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {centered.flat().map((v, i) => {
              const ratio = Math.abs(v) / maxAbs;
              const alpha = (0.1 + ratio * 0.48).toFixed(2);
              const bg =
                v >= 0 ? `rgba(16, 185, 129, ${alpha})` : `rgba(244, 63, 94, ${alpha})`;
              const bd =
                v >= 0 ? 'rgba(16, 185, 129, 0.45)' : 'rgba(244, 63, 94, 0.45)';
              return (
                <div
                  key={i}
                  className="matrix-cell heatmap-cell"
                  style={{ background: bg, borderColor: bd }}
                  title={`Zero-Mean: ${v.toFixed(4)}`}
                >
                  {v >= 0 ? `+${v.toFixed(1)}` : v.toFixed(1)}
                </div>
              );
            })}
          </div>
          <div className="heatmap-legend">
            <span>{copy.heatmapDiverging}</span>
            <span className="heatmap-bar-div" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
