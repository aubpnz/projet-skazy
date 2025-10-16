import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [values, setValues] = useState({}); // key: `${r}-${c}` -> { value, readOnly }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('http://localhost:8080/api/squares');
        if (!res.ok) return;
        const data = await res.json();
        const map = {};
        for (const s of data) {
          map[`${s.row}-${s.col}`] = { value: s.value ?? '', readOnly: !!s.readOnly };
        }
        setValues(map);
      } catch (_) {
        // ignore for now
      }
    }
    load();
  }, []);

  async function upsertValue(row, col, value) {
    try {
      await fetch(`http://localhost:8080/api/squares/upsert?row=${row}&col=${col}&value=${encodeURIComponent(value)}`, {
        method: 'POST'
      });
    } catch (_) {
      // ignore for now
    }
  }

  return (
    <div className="App" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {(() => {
        const rows = 6;
        const cols = 7; // columns 0..6

        // Build ordered snake path (27 unique cells)
        const snakePath = [];
        const seen = new Set();
        const pushCell = (r, c) => {
          const k = `${r}-${c}`;
          if (!seen.has(k)) {
            seen.add(k);
            snakePath.push(k);
          }
        };

        // Column 0: down 6 (rows 0..5)
        for (let r = 0; r < 6; r++) pushCell(r, 0);
        // Bottom row: 3 horizontally (cols 0..2)
        for (let c = 0; c <= 2; c++) pushCell(5, c);
        // Column 2: up 6 (rows 0..5)
        for (let r = 0; r < 6; r++) pushCell(r, 2);
        // Top row: 3 horizontally (cols 2..4)
        for (let c = 2; c <= 4; c++) pushCell(0, c);
        // Column 4: down 6 (rows 0..5)
        for (let r = 0; r < 6; r++) pushCell(r, 4);
        // Bottom row: 3 horizontally (cols 4..6)
        for (let c = 4; c <= 6; c++) pushCell(5, c);
        // Final segment: go up 5 from (5,6) to reach total of 27 cells
        for (let r = 4; r >= 0; r--) pushCell(r, 6);

        const snakeSet = new Set(snakePath);
        const pathIndexMap = new Map(snakePath.map((k, i) => [k, i]));

        const cellSize = 88;
        const gap = 2;

        return (
          <div style={{
            display: 'grid',
            gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
            gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
            gap,
          }}>
            {Array.from({ length: rows }).map((_, r) => (
              Array.from({ length: cols }).map((__, c) => {
                const key = `${r}-${c}`;
                const isSnake = snakeSet.has(key);
                if (isSnake) {
                  const idx = pathIndexMap.get(key);
                  const isSecond = idx === 1;
                  const isThird = idx === 2;
                  const isFourth = idx === 3;
                  const isSixth = idx === 5; // two after the fourth
                  const isEighth = idx === 7; // two after the sixth
                  const isNinth = idx === 8; // requested index 8
                  const isTenth = idx === 9; // two after the eighth
                  const isEleventh = idx === 10; // below the last 'x'
                  const isTwelfth = idx === 11; // below 12

                  const fixedValue = key === '0-6' ? '66'
                    : key === '1-6' ? '='
                    : key === '2-6' ? '10'
                    : key === '3-6' ? '-'
                    : key === '5-6' ? ':'
                    : key === '5-4' ? 'x'
                    : key === '3-4' ? '+'
                    : key === '2-4' ? '11'
                    : key === '1-4' ? '-'
                    : key === '0-3' ? '-'
                    : (isSecond ? '+' : isThird ? '13' : isFourth ? 'x' : isSixth ? ':' : isEighth ? '+' : isTenth ? 'x' : isEleventh ? '12' : isTwelfth ? '+' : undefined);
                  const readOnly = Boolean(fixedValue);

                  if (readOnly) {
                    return (
                      <input
                        key={key}
                        type="text"
                        readOnly
                        value={fixedValue}
                        style={{
                          width: cellSize,
                          height: cellSize,
                          border: '1px solid black',
                          backgroundColor: 'white',
                          boxSizing: 'border-box',
                          textAlign: 'center',
                          fontSize: Math.floor(cellSize * 0.46),
                        }}
                      />
                    );
                  }

                  const current = values[key]?.value ?? '';

                  return (
                    <input
                      key={key}
                      type="text"
                      inputMode="numeric"
                      pattern="[1-9]"
                      maxLength={1}
                      value={current}
                      onChange={(e) => {
                        const v = e.target.value.replace(/[^1-9]/g, '').slice(0, 1);
                        setValues((prev) => ({ ...prev, [key]: { value: v, readOnly: false } }));
                        if (v !== '') upsertValue(r, c, v);
                      }}
                      style={{
                        width: cellSize,
                        height: cellSize,
                        border: '1px solid black',
                        backgroundColor: 'white',
                        boxSizing: 'border-box',
                        textAlign: 'center',
                        fontSize: Math.floor(cellSize * 0.46),
                      }}
                    />
                  );
                }
                return (
                  <div
                    key={key}
                    style={{ width: cellSize, height: cellSize, border: 'none', backgroundColor: 'transparent' }}
                  />
                );
              })
            ))}
          </div>
        );
      })()}
    </div>
  );
}

export default App;
