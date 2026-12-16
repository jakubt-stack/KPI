import React from 'react'

const data = {
  asOf: '2026-12-16',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "none closed, none new" },
    { label: "Oldest open", value: "137 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "6.1", note: "185,035 zippers on order" },
    { label: "Molded backlog", value: "0.2 wk", note: "5,596 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "100 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "69.0", note: "10-day" },
    { label: "Molded ZPOH", value: "68.1", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "71.0", note: "Target 125" },
    { label: "10-day actual", value: "2,746", note: "All / day · 45% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "7.0", note: "126,536 yd late" },
    { label: "10-day output", value: "3,304", note: "10-day avg" },
    { label: "Yards scheduled", value: "211,870", note: "Total 222,243" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "27" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "2", note: "13 missing ship date" },
    { label: "Past due %", value: "14%", note: "2 of 14 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "72.5 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.7 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "23.6 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "11.7 d", note: "Rolling 3 mo · On-time ship 67.7%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "70.8 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "24,743", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "Rolling 3 mo · 13 of 18 by due date" },
  ],
  movers: {
    better: "Laminate 10-day 2,584 to 3,304 yd/day; production log now through 12/15.",
    worse: "Zippers shown 150,767 to 185,035 (6.1 wk), mostly Kaiser SO15273 36,000. Laminate yards at risk 16,568 to 24,743. Crossdock 26 to 27; past due 7% to 14%. Production to 12/15: ZPOH 69.0, 10-day 2,746/day.",
    notes: "BC gap: 6 BC orders (4,013) on schedule tabs not in Order Zip Data. Possible: S-ORD110001 vs SO15258 (Sailrite 100); SO15197/98 vs S-ORD112938/9. Point Blank SO15231/32/33/40 possible duplicates. Laminate BC 0 + NS 222,243 yd. Crossdock BC 0 + NS 27.",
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