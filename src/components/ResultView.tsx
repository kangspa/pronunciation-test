import { useState } from 'react';
import { charTimingClass, charTimingText } from '../lib/charTiming';
import { grade, isMismatch } from '../lib/scoring';
import type { Analysis, CharResult } from '../lib/scoring';

const pct = (v: number) => `${(v * 100).toFixed(0)}%`;

function tone(score: number) {
  if (score >= 0.9) return 'great';
  if (score >= 0.7) return 'good';
  if (score >= 0.4) return 'ok';
  return 'low';
}

type Mistake =
  // A target character heard as another one, or not heard at all (heard = null).
  | { kind: 'char'; index: number; word: Array<string>; pos: number; heard: string | null }
  // A sound heard where the target has nothing, right after word[pos]
  // (which may be mid-word); word = null means before the first character.
  | { kind: 'extra'; word: Array<string> | null; pos: number; char: string };

function findMistakes(analysis: Analysis): Array<Mistake> {
  const wordOf: Array<{ word: Array<string>; pos: number }> = [];
  for (const w of analysis.words) {
    const chars = w.map((c) => c.target);
    chars.forEach((_, pos) => wordOf.push({ word: chars, pos }));
  }
  const extrasAfter = new Map<number, Array<string>>();
  for (const ins of analysis.insertions) extrasAfter.set(ins.after, [...(extrasAfter.get(ins.after) ?? []), ins.char]);

  const out: Array<Mistake> = [];
  const pushExtras = (after: number) => {
    for (const char of extrasAfter.get(after) ?? []) {
      out.push(after >= 0 ? { kind: 'extra', ...wordOf[after], char } : { kind: 'extra', word: null, pos: -1, char });
    }
  };
  pushExtras(-1);
  analysis.chars.forEach((c, i) => {
    if (isMismatch(c)) out.push({ kind: 'char', index: i, ...wordOf[i], heard: c.heard });
    pushExtras(i);
  });
  return out;
}

function Mistakes({ mistakes, onSelect }: { mistakes: Array<Mistake>; onSelect: (index: number) => void }) {
  if (mistakes.length === 0) {
    return <p className="mistakes-none">모든 글자가 원문대로 들렸어요.</p>;
  }
  return (
    <div className="mistakes">
      <span className="label">다르게 들린 곳 {mistakes.length}개</span>
      <ul>
        {mistakes.map((m, k) =>
          m.kind === 'char' ? (
            <li key={k}>
              <button type="button" className="mistake" onClick={() => onSelect(m.index)}>
                <span>
                  {m.word.map((ch, p) => (p === m.pos ? <mark key={p}>{ch}</mark> : ch))}
                </span>
                <span className="mistake-arrow" aria-hidden>
                  →
                </span>
                {m.heard === null ? (
                  <span className="mistake-missing">안 들림</span>
                ) : (
                  <span>
                    {m.word.map((ch, p) => (p === m.pos ? <mark key={p}>{m.heard}</mark> : ch))}
                  </span>
                )}
              </button>
            </li>
          ) : (
            <li key={k}>
              <span className="mistake extra">
                {m.word ? (
                  <span>
                    {m.word.map((ch, p) => (
                      <span key={p}>
                        {ch}
                        {p === m.pos && <mark>{m.char}</mark>}
                      </span>
                    ))}
                  </span>
                ) : (
                  <mark>{m.char}</mark>
                )}
                <span className="mistake-missing">{m.word ? `「${m.char}」 소리가 더 들림` : '맨 앞에 더 들림'}</span>
              </span>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

export function ResultView({
  analysis,
  elapsedMs,
  showScore = true,
  charTiming,
}: {
  analysis: Analysis;
  elapsedMs: number;
  // false when a surrounding view already shows the pronunciation score.
  showScore?: boolean;
  // Signed seconds per target character versus the original (+ = late); songs with a word-timing model.
  charTiming?: Array<number>;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const g = grade(analysis.overall);
  const ring = Math.max(0, Math.min(100, analysis.overall));

  const insertionsAfter = new Map<number, Array<string>>();
  for (const ins of analysis.insertions) {
    insertionsAfter.set(ins.after, [...(insertionsAfter.get(ins.after) ?? []), ins.char]);
  }
  const mistakes = findMistakes(analysis);

  // Index into analysis.chars of each word's first character.
  const wordStarts: Array<number> = [];
  let next = 0;
  for (const w of analysis.words) {
    wordStarts.push(next);
    next += w.length;
  }
  const detail: CharResult | null = selected !== null ? analysis.chars[selected] : null;

  return (
    <div className="result">
      {!showScore && (
        <>
          <h3>발음 {analysis.overall.toFixed(1)}점</h3>
          <p className="muted small">
            평균 정확도 {analysis.accuracy.toFixed(1)}% · 평균 신뢰도 {analysis.confidence.toFixed(1)}%
            {analysis.insertions.length > 0 && ` · 추가로 들린 글자 ${analysis.insertions.length}개`}
          </p>
        </>
      )}
      {showScore && <div className="score-row">
        <div className={`score-ring tone-${g.tone}`} style={{ '--p': ring } as React.CSSProperties}>
          <div className="score-ring-inner">
            <strong>{analysis.overall.toFixed(1)}</strong>
            <span>/ 100</span>
          </div>
        </div>
        <div className="score-summary">
          <p className={`grade tone-${g.tone}`}>{g.label}</p>
          <dl>
            <div>
              <dt>평균 정확도</dt>
              <dd>{analysis.accuracy.toFixed(1)}%</dd>
            </div>
            <div>
              <dt>평균 신뢰도</dt>
              <dd>{analysis.confidence.toFixed(1)}%</dd>
            </div>
            {analysis.insertions.length > 0 && (
              <div>
                <dt>추가로 들린 글자</dt>
                <dd>{analysis.insertions.length}개</dd>
              </div>
            )}
          </dl>
          <p className="muted small">분석 {(elapsedMs / 1000).toFixed(1)}초</p>
        </div>
      </div>}

      <div className="heard">
        <span className="label">모델이 들은 문장</span>
        <p>{analysis.heardText || '(인식된 문장 없음)'}</p>
      </div>

      <Mistakes mistakes={mistakes} onSelect={setSelected} />

      <div className="tiles" aria-label="글자별 결과">
        {insertionsAfter.get(-1)?.map((c, i) => (
          <span key={`ins--1-${i}`} className="insertion" title="원문에 없는데 들린 소리">
            +{c}
          </span>
        ))}
        {analysis.words.map((word, wi) => (
          <div className="word" key={wi}>
            {word.map((c, k) => {
              const i = wordStarts[wi] + k;
              const mismatch = isMismatch(c);
              const timing = charTimingClass(charTiming?.[i]);
              return (
                <span className="tile-wrap" key={i}>
                  <button type="button"
                    className={`tile tone-${tone(c.score)} ${selected === i ? 'selected' : ''} ${timing ? `timing-${timing}` : ''}`}
                    onClick={() => setSelected(selected === i ? null : i)}
                    title={`정확도 ${pct(c.accuracy)} · 신뢰도 ${pct(c.confidence)}`}
                  >
                    <span className="tile-target">{c.target}</span>
                    <span className={`tile-heard ${mismatch ? 'mismatch' : ''}`}>{c.heard ?? '–'}</span>
                    <span className="tile-score">{pct(c.score)}</span>
                  </button>
                  {insertionsAfter.get(i)?.map((x, k) => (
                    <span key={`ins-${i}-${k}`} className="insertion" title="원문에 없는데 들린 소리">
                      +{x}
                    </span>
                  ))}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {charTiming && (
        <p className="legend small">
          글자 아래 줄: <span className="swatch early" /> 원곡보다 빨리 <span className="swatch late" /> 원곡보다 늦게 (0.25초 넘게
          어긋난 글자, 진할수록 0.5초 이상)
        </p>
      )}

      {detail ? (
        <div className="detail">
          <strong className="detail-char">{detail.target}</strong>
          <div>
            <p>
              {detail.heard === null
                ? '이 글자는 들리지 않았어요.'
                : !isMismatch(detail)
                  ? `「${detail.heard}」로 정확히 들렸어요.`
                  : `「${detail.heard}」처럼 들렸어요.`}
            </p>
            <p className="muted small">
              정확도 {pct(detail.accuracy)} × 신뢰도 {pct(detail.confidence)} = 점수 {pct(detail.score)}
              {detail.heardConfidence !== null && ` · 들린 글자 확신도 ${pct(detail.heardConfidence)}`}
            </p>
            {selected !== null && charTimingText(charTiming?.[selected]) && (
              <p className="small">{charTimingText(charTiming?.[selected])}</p>
            )}
          </div>
        </div>
      ) : (
        <p className="muted small">글자를 누르면 자세한 점수를 볼 수 있어요.</p>
      )}

      <details className="explain">
        <summary>점수는 어떻게 계산되나요?</summary>
        <ul>
          <li>
            <b>정확도</b>: 모델이 들은 글자가 원문 글자와 얼마나 같은지예요. 한글은 초성·중성·종성을 따로 비교해서
            「장」을 「정」으로 읽으면 67%가 돼요.
          </li>
          <li>
            <b>신뢰도</b>: 녹음을 들은 모델이 「여기서 원문 글자가 발음됐다」고 판단한 확률이에요.
          </li>
          <li>
            <b>글자 점수</b> = 정확도 × 신뢰도. <b>전체 점수</b>는 글자 점수의 평균이고, 원문에 없는 소리가 들리면 그만큼
            감점돼요. 모든 글자의 정확도와 신뢰도가 100%일 때만 100점이 돼요.
          </li>
          <li>
            음성 인식 모델은 자연스러운 문장 쪽으로 보정하려는 경향이 있어서, 사람 귀와 다르게 판단할 수 있어요.
          </li>
        </ul>
      </details>
    </div>
  );
}
