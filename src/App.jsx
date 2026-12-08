import React from 'react'

const data = {
  asOf: '2026-12-08',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "none closed, none new" },
    { label: "Oldest open", value: "129 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.9", note: "149,116 zippers on order" },
    { label: "Molded backlog", value: "0.5 wk", note: "13,700 units" },
    { label: "Coil backlog", value: "0.7 wk", note: "8,100 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "350 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "79.6", note: "10-day" },
    { label: "Molded ZPOH", value: "69.8", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "93.8", note: "Target 125" },
    { label: "10-day actual", value: "4,517", note: "All / day · 74% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "7.4", note: "133,076 yd late" },
    { label: "10-day output", value: "3,325", note: "10-day avg" },
    { label: "Yards scheduled", value: "198,815", note: "Total 237,595" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "38" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "1" },
    { label: "Past due %", value: "5%", note: "1 of 22" },
  ],
  cycleZip: [
    { label: "Order → start", value: "73.9 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.6 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "23.0 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "10.9 d", note: "Rolling 3 mo · On-time ship 67.3%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "70.8 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "26,280", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "Rolling 3 mo · 13 of 18 by due date" },
  ],
  movers: {
    better: "Rolling 3 mo from today: zipper Order to start 77.9 to 73.9 d. Laminate backlog 8.0 to 7.4 wk. Crossdock/Raw open 42 to 38, past due 1 of 22. Production current to 12/7.",
    worse: "Zippers on order 147,711 to 149,116 (4.9 wk). Zipper past due 17,100 to 22,150 (Molded 13,700 incl. NS SO15207 5,200). Laminate yards scheduled 209,059 to 198,815. Oldest complaint 129 d. Production to 12/7: ZPOH 79.6, 10-day 4,517/day.",
    notes: "BC+NS fresh 12/8 5:46 AM. 149,116 = BC 24,738 + NS 124,378 (sheet L2 149,166 incl. SO15202 50 not in NS pull). No new duplicates; possible (not merged): SO15188 vs S-ORD113366, SO15197/SO15198 vs S-ORD112938/9. Cycle tiles rolling 3 mo. Laminate BC 0 + NS 237,595 yd. Crossdock BC 0 + NS 38.",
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