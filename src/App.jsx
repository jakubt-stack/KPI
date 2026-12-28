import React from 'react'

const data = {
  asOf: '2026-12-28',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "9", note: "none closed, none new" },
    { label: "Oldest open", value: "149 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "6.5", note: "198,602 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "600 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.1 wk", note: "978 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "69.8", note: "Stale: 12/23/26", stale: true },
    { label: "Molded ZPOH", value: "68.5", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "72.8", note: "Target 125" },
    { label: "10-day actual", value: "3,040", note: "Stale: 12/23/26", stale: true },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.8", note: "125,289 yd late" },
    { label: "10-day output", value: "2,956", note: "Stale: 12/23/26", stale: true },
    { label: "Yards scheduled", value: "235,102", note: "Total 248,696" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "34" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "1", note: "18 missing ship date" },
    { label: "Past due %", value: "6%", note: "1 of 16 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "69.4 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.8 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "24.2 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "12.0 d", note: "Rolling 3 mo · On-time ship 70.7%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "70.8 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "17,985", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "Rolling 3 mo · 13 of 18 by due date" },
  ],
  movers: {
    better: "Lam yards at risk 37,038 to 17,985 (SO15310 now scheduled); ZPOH 64.2 to 69.8 (22-23 Dec logged); zip on-time 70.1% to 70.7% (rolling 3 mo).",
    worse: "Lam scheduled 198,091 to 235,102 (K4 counts master-entry row 9 SO15310 17,301 twice); production log ends 23 Dec (Stale: 12/23/26).",
    notes: "Zippers 198,602 / 108 / 6.5 wk unchanged. BC gap: 5 BC orders (3,913) on schedule tabs not in Order Zip Data. No new duplicates. Possible: SO15197/98 vs S-ORD112938/9. Samples not counted: SO15323, SO15324, SO15332, SO15333. Laminate BC 0 + NS 248,696 yd. Crossdock BC 0 + NS 34.",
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