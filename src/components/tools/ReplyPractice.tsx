import { useState } from 'react';
import { REPLY_CASES } from '../../data/learning';

/** Zdanie z rozmowy przy stole i trzy odpowiedzi do rozważenia. */
export function ReplyPractice() {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const item = REPLY_CASES[index];

  function go(to: number) {
    setIndex((to + REPLY_CASES.length) % REPLY_CASES.length);
    setChosen(null);
  }

  return (
    <div className="tool">
      <div className="text-block">
        <p className="note">
          Sytuacja {index + 1} z {REPLY_CASES.length}
        </p>
        <h3 className="serif-title">„{item.says}”</h3>
      </div>
      <ul className="quiz-words">
        {item.replies.map((reply, i) => (
          <li
            key={reply.text}
            className={chosen === null ? undefined : reply.good ? 'is-right' : chosen === i ? 'is-wrong' : 'is-other'}
          >
            <button type="button" className="btn" aria-pressed={chosen === i} onClick={() => setChosen(i)}>
              {reply.text}
            </button>
          </li>
        ))}
      </ul>
      <div className="text-block" role="status">
        {chosen !== null && (
          <>
            <h3>{item.replies[chosen].good ? 'To dobra droga' : 'Można lepiej'}</h3>
            <p>{item.replies[chosen].why}</p>
          </>
        )}
      </div>
      <div className="tool-row">
        <button type="button" className={chosen === null ? 'text-btn' : 'btn'} onClick={() => go(index + 1)}>
          Następna sytuacja
        </button>
        <button type="button" className="text-btn" onClick={() => go(index - 1)}>
          Poprzednia
        </button>
      </div>
    </div>
  );
}
