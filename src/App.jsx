import React from 'react'

const data = {
  asOf: '2026-12-04',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "none closed, none new" },
    { label: "Oldest open", value: "125 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.9", note: "148,070 zippers on order" },
    { label: "Molded backlog", value: "0.3 wk", note: "8,000 units" },
    { label: "Coil backlog", value: "0.7 wk", note: "8,600 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "200 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "80.0", note: "10-day" },
    { label: "Molded ZPOH", value: "68.6", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "94.7", note: "Target 125" },
    { label: "10-day actual", value: "4,913", note: "All / day · 81% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "8.0", note: "143,105 yd late" },
    { label: "10-day output", value: "3,314", note: "10-day avg" },
    { label: "Yards scheduled", value: "209,059", note: "Total 237,487" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "63" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "7" },
    { label: "Past due %", value: "16%", note: "7 of 43" },
  ],
  cycleZip: [
    { label: "Order → start", value: "77.9 d" },
    { label: "Start → complete", value: "16.5 d" },
    { label: "Start → ship", value: "22.1 d" },
    { label: "Complete → ship", value: "10.1 d", note: "On-time ship 65.3%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "73.2 d" },
    { label: "Due → ship", value: "-24.6 d", note: "Early vs due" },
    { label: "Yards at risk", value: "26,281", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "13 of 18 by due date" },
  ],
  movers: {
    better: "Zippers on order 147,220 to 148,070 (4.9 wk). ZPOH 78.9 to 80.0, now current to 12/3. Raw outstanding 148,693 to 143,310 yd.",
    worse: "Crossdock/Raw open 47 to 63 (sheet moved 19 laminate-tape orders onto Raw), past due 7 of 43. Laminate on order 237,487 yd. Oldest complaint 125 d. 10-day 4,913/day. Production to 12/3: ZPOH 80.0, 10-day 4,913/day.",
    notes: "BC+NS fresh 12/4 5:46 AM. 148,070 = BC 37,719 + NS 110,351. New duplicate SO15180 = S-ORD114135 (ATMOS, PO 1526). Totals block ends week 11/23. Laminate BC 0 + NS 237,487 yd. Crossdock sheet 62 + NS 1 = 63. Laminate BC 0 + NS 237,487 yd. Crossdock BC 23 + NS 40.",
  },
}

function Tile({ label, value, note, stale, sub, subStale }) {
  return (
    <div className={stale ? 'tile stale' : 'tile'}>
      <span className="label">{label}</span>
      <span className="value">{value}</span>
      {(note || sub) && <span className="note">{note}{note && sub ? ' · ' : ''}{sub && <span style={subStale ? { color: '#f59e0b', fontWeight: 600 } : undefined}>{sub}</span>}</span>}
    </div>
  )
}

function Block({ title, className, tiles }) {
  return (
    <section className={`block ${className}`}>
      <h2>{title}</h2>
      <div className="tiles">
        {tiles.map((t, i) => <Tile key={i} {...t} />)}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <header>
        <img src="/logo.jpg" alt="Lenzip" className="logo" />
        <span className="as-of">{data.asOf}</span>
      </header>
      <main>
        <Block title="Safety" className="safety" tiles={data.safety} />
        <Block title="Quality" className="quality" tiles={data.quality} />
        <Block title="Zipper Delivery" className="delivery" tiles={data.delivery} />
        <Block title="Zipper Output" className="output" tiles={data.output} />
        {/* Bottom row order (locked 2026-11-11, Jakub): Laminate, Cycle · Laminate, Cycle · Zippers, Raw / Crossdock */}
        <Block title="Laminate" className="laminate" tiles={data.laminate} />
        <Block title="Cycle · Laminate" className="cycle-lam" tiles={data.cycleLam} />
        <Block title="Cycle · Zippers" className="cycle-zip" tiles={data.cycleZip} />
        <Block title="Raw / Crossdock" className="raw" tiles={data.raw} />
        <section className="block movers">
          <h2>What Moved</h2>
          <div className="movers-grid">
            <div className="mover better"><h3>Better</h3><p>{data.movers.better}</p></div>
            <div className="mover worse"><h3>Worse</h3><p>{data.movers.worse}</p></div>
            <div className="mover notes"><h3>Notes</h3><p>{data.movers.notes}</p></div>
          </div>
        </section>
      </main>
    </>
  )
}