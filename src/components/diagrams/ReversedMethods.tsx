import { useState } from 'react';
import { ALL_CARDS, getCardBySlug } from '../../data';
import type { TarotCard } from '../../types/tarot';
import { CardLink } from '../CardLink';
import { CardSelect } from '../CardSelect';
import { DiagramPanel } from './DiagramPanel';

const METHODS: Array<{
  id: string;
  label: string;
  how: string;
  read: (card: TarotCard) => string;
  question: string;
}> = [
  {
    id: 'wewnatrz',
    label: 'Do wewnątrz',
    how: 'Temat karty działa po cichu, w tobie.',
    read: (card) => card.generalMeaning.reversed.internalVsExternal,
    question: 'Co z tej karty dzieje się teraz tylko w moich myślach?',
  },
  {
    id: 'miara',
    label: 'Nadmiar albo brak',
    how: 'Cechy karty jest za dużo lub za mało.',
    read: (card) => card.generalMeaning.upright.shadowOrWarning,
    question: 'Czego jest tu za dużo, a czego brakuje?',
  },
  {
    id: 'blokada',
    label: 'Zatrzymanie',
    how: 'Coś opóźnia lub blokuje temat karty.',
    read: (card) => card.generalMeaning.reversed.blockagesAndDelays,
    question: 'Co stoi na drodze i czy zależy to ode mnie?',
  },
  {
    id: 'obraz',
    label: 'Odwrócony obraz',
    how: 'Patrzysz dosłownie na to, co zmienia się, gdy scena stoi na głowie.',
    read: (card) => {
      const [first, second] = card.visualSymbolism.elements;
      return `Odszukaj na odwróconym obrazie dwa szczegóły: „${first.name}” oraz „${second.name}”. Wyobraź sobie, że działa na nie ciążenie. Co wypada, co się uwalnia, a co utrzymuje się mimo wszystko?`;
    },
    question: 'Co widzę dopiero wtedy, gdy obraz jest do góry nogami?',
  },
];

/** Ta sama odwrócona karta czytana czterema metodami. */
export function ReversedMethods() {
  const [slug, setSlug] = useState('8-moc');
  const [methodId, setMethodId] = useState(METHODS[0].id);
  const card = getCardBySlug(slug)!;
  const method = METHODS.find(({ id }) => id === methodId)!;

  function drawAnother() {
    const others = ALL_CARDS.filter((item) => item.slug !== slug);
    setSlug(others[Math.floor(Math.random() * others.length)].slug);
  }

  return (
    <div className="reversed-methods">
      <div className="diagram-controls">
        <CardSelect id="reversed-card" label="Karta" value={slug} onChange={setSlug} />
        <button type="button" className="text-btn" onClick={drawAnother}>
          Wylosuj inną
        </button>
      </div>
      <div className="reversed-layout">
        <CardLink
          to={`/karta/${slug}`}
          state={{
            fromSearch: '/wiedza?dzial=czytanie&rozdzial=odwrocone',
            fromLabel: 'Wróć do kart odwróconych',
          }}
          className="reversed-card"
        >
          <img src={card.image} alt={`${card.name}, karta odwrócona`} className="card-img" />
        </CardLink>
        <div>
          <ul className="choice-list" aria-label="Metoda czytania">
            {METHODS.map(({ id, label }) => (
              <li key={id}>
                <button type="button" aria-pressed={id === methodId} onClick={() => setMethodId(id)}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <DiagramPanel choice={methodId}>
            <h3 className="serif-title">{card.name}</h3>
            <p className="note">{method.how}</p>
            <p>{method.read(card)}</p>
            <p>
              <strong>Pytanie.</strong> {method.question}
            </p>
          </DiagramPanel>
        </div>
      </div>
    </div>
  );
}
