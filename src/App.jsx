import React from 'react'

const data = {
  asOf: '2026-12-03',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "none closed, 1 new" },
    { label: "Oldest open", value: "124 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.8", note: "147,220 zippers on order" },
    { label: "Molded backlog", value: "0.3 wk", note: "8,000 units" },
    { label: "Coil backlog", value: "0.7 wk", note: "8,600 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "200 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "78.9", note: "Stale: 12/01/26", stale: true },
    { label: "Molded ZPOH", value: "68.2", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "92.6", note: "Target 125" },
    { label: "10-day actual", value: "5,088", note: "Stale: 12/01/26", stale: true },
  ],
  laminate: [
    { label: "Backlog weeks", value: "8.0", note: "143,104 yd late" },
    { label: "10-day output", value: "3,358", note: "Stale: 12/01/26", stale: true },
    { label: "Yards scheduled", value: "209,059", note: "Total 237,268" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "47" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "7" },
    { label: "Past due %", value: "27%", note: "7 of 26" },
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
    { label: "Yards at risk", value: "26,280", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "13 of 18 by due date" },
  ],
  movers: {
    better: "Zippers on order 147,804 to 147,220 (4.8 wk). Coil past due 9,100 to 8,600. Crossdock open 48 to 47, past due 8 to 7 of 26. Raw outstanding 151,670 to 148,693 yd.",
    worse: "Open complaints 6 to 7 (RMA114338 new). Oldest complaint 124 d. Molded past due 8,000, Metal 200. Laminate on order 237,268 yd. ZPOH/10-day stale (log ends 1 Dec).",
    notes: "BC+NS fresh 12/3 6:08 AM. 147,220 = BC 39,200 + NS 108,020. New duplicate: SO15167 = S-ORD114242 (NSA, PO 857133-00). Possible (not merged): SO15118 vs S-ORD114189. Totals block ends week 11/23. Sheet B4 reads 43 vs 7 of 26 here (ship-date rule). Scrap/safety carried. Laminate BC 0 + NS 237,268 yd. Crossdock BC 4 + NS 43. Laminate BC 0 + NS 237,268 yd. Crossdock BC 4 + NS 43.",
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