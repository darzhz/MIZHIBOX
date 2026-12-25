import { useState } from 'react';
import { tickerItems } from '../data/content';

function TickerGroup({ hidden = false }) {
  return (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {tickerItems.map((item) => (
        <span className="ticker__item" key={item}>
          <span className="ticker__plus" aria-hidden="true">
            +
          </span>
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="ticker" data-paused={paused ? 'true' : 'false'}>
      <div className="ticker__viewport">
        <div className="ticker__track">
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>
      <button
        type="button"
        className="ticker__toggle mono"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Resume ticker' : 'Pause ticker'}
      >
        <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
      </button>
    </div>
  );
}
