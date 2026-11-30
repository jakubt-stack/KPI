import React from 'react'

const data = {
  asOf: '2026-11-30',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "9", note: "none closed, none new" },
    { label: "Oldest open", value: "121 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.9", note: "147,323 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "600 units" },
    { label: "Coil backlog", value: "0.8 wk", note: "9,100 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "70 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "78.1", note: "Stale: 11/25/26", stale: true },
    { label: "Molded ZPOH", value: "67.0", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "94.7", note: "Target 125" },
    { label: "10-day actual", value: "5,262", note: "Stale: 11/25/26", stale: true },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.5", note: "116,824 yd late" },
    { label: "10-day output", value: "3,413", note: "Stale: 11/25/26", stale: true },
    { label: "Yards scheduled", value: "209,713", note: "Total 247,841" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "48" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "2" },
    { label: "Past due %", value: "12%", note: "2 of 17" },
  ],
  cycleZip: [
    { label: "Order → start", value: "78.0 d" },
    { label: "Start → complete", value: "15.4 d" },
    { label: "Start → ship", value: "21.3 d" },
    { label: "Complete → ship", value: "9.8 d", note: "On-time ship 64.7%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "73.2 d" },
    { label: "Due → ship", value: "-24.6 d", note: "Early vs due" },
    { label: "Yards at risk", value: "26,280", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "13 of 18 by due date" },
  ],
  movers: {
    better: "Zippers on order 157,498 to 147,323 (4.9 wk). On-time ship 64.7% (165 of 255). Laminate past due 116,824 yd; at risk 26,280. Production to 11/25: ZPOH 78.1, 10-day 5,262/day.",
    worse: "Molded past due 200 to 600 (SO15096). Crossdock open 45 to 48. Open complaints 8 to 9 (Coaxer RMA116143 reopened). Oldest 121 d.",
    notes: "BC+NS fresh 11/30 5:45 AM. 147,323 = BC 65,679 + NS 81,644. New duplicates: none. Possible: none. Totals week 11/23 now in the sheet. Raw qty includes flagged cross-dock zipper/laminate lines (Kaiser SO14988 36,000); counted once in zipper/laminate totals. Scrap/audits re-read through 25 Nov. Production log ends 25 Nov (plant closed 26–27). Laminate BC 0 + NS 247,841 yd. Crossdock BC 13 + NS 35.",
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