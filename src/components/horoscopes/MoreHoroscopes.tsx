import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { calculateHoroscope } from '../../utils/birthHoroscope';
import { myBirth } from '../../utils/birthMemory';
import { NeedsBirth } from '../NeedsBirth';
import { OtherDataNote } from '../OtherDataNote';
import { Tabs } from '../Tabs';
import { DayHoroscope } from './DayHoroscope';
import { HousePassages } from './HousePassages';
import { PairHoroscope } from './PairHoroscope';
import { PersonalPoints } from './PersonalPoints';

const KINDS = [
  { id: 'dzien' as const, label: 'Na dziś' },
  { id: 'okresy' as const, label: 'Okresy' },
  { id: 'dwoje' as const, label: 'Dwie osoby' },
  { id: 'punkty' as const, label: 'Punkty osobiste' },
];

/** Horoskopy, które korzystają z zapisanych danych urodzenia. */
export function MoreHoroscopes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const kind = KINDS.find((item) => item.id === searchParams.get('rodzaj'))?.id ?? 'dzien';
  const birth = myBirth.useCurrent();
  const { result } = useMemo(() => calculateHoroscope(birth), [birth]);
  const horoscope = result?.horoscope;

  return (
    <>
      <div className="container sub-tabs">
        <Tabs
          items={KINDS}
          value={kind}
          onChange={(id) => setSearchParams({ dzial: 'horoskopy', rodzaj: id }, { replace: true })}
          label="Rodzaje horoskopów"
          idPrefix="rodzaj"
        />
        <OtherDataNote />
      </div>
      <div id="rodzaj-panel" role="tabpanel" aria-labelledby={`rodzaj-tab-${kind}`}>
        {!horoscope ? (
          <NeedsBirth>Do tych horoskopów potrzebna jest data, godzina i miejsce urodzenia. Jeśli nie znasz godziny, zaznacz to w formularzu.</NeedsBirth>
        ) : (
          <>
            {kind === 'dzien' && <DayHoroscope horoscope={horoscope} />}
            {kind === 'okresy' && <HousePassages horoscope={horoscope} />}
            {kind === 'dwoje' && <PairHoroscope horoscope={horoscope} />}
            {kind === 'punkty' && <PersonalPoints horoscope={horoscope} />}
          </>
        )}
      </div>
    </>
  );
}
