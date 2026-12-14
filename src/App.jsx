import React from 'react'

const data = {
  asOf: '2026-12-14',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "none closed, 1 new" },
    { label: "Oldest open", value: "135 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "5.3", note: "160,341 zippers on order" },
    { label: "Molded backlog", value: "0.2 wk", note: "6,000 units" },
    { label: "Coil backlog", value: "0.6 wk", note: "7,600 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "350 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "79.4", note: "Stale: 12/08/26", stale: true },
    { label: "Molded ZPOH", value: "71.1", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "91.6", note: "Target 125" },
    { label: "10-day actual", value: "4,256", note: "Stale: 12/08/26", stale: true },
  ],
  laminate: [
    { label: "Backlog weeks", value: "7.0", note: "126,536 yd late" },
    { label: "10-day output", value: "3,314", note: "Stale: 12/08/26", stale: true },
    { label: "Yards scheduled", value: "203,282", note: "Total 259,113" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "28" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "1", note: "13 missing ship date" },
    { label: "Past due %", value: "7%", note: "1 of 15 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "73.1 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.7 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "23.5 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "11.5 d", note: "Rolling 3 mo · On-time ship 67.4%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "70.8 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "48,407", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "Rolling 3 mo · 13 of 18 by due date" },
  ],
  movers: {
    better: "Coil backlog 0.7 to 0.6 wk. Crossdock/Raw open 29 to 28.",
    worse: "Zippers shown 152,666 to 160,341 (BC missing from Order Zip Data). Laminate backlog 7.0 wk. Open complaints 7, oldest 135 d.",
    notes: "BC gap: 5 BC orders (7,945) on schedule tabs not in Order Zip Data. SO15254 NSA / SO15259 Calvin Allen likely BC re-entries. Point Blank SO15231/32/33/40 possible duplicates. Possible: SO15197/98 vs S-ORD112938/9. Laminate BC 0 + NS 259,113 yd. Crossdock BC 0 + NS 28.",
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