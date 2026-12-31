import React from 'react'

const data = {
  asOf: '2026-12-31',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "9", note: "none closed, none new" },
    { label: "Oldest open", value: "152 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "0.90%", note: "128 of 14,188 · YTD 5,378 · last log 29 Dec" },
    { label: "Avg daily audits", value: "11.3", note: "642 total · 4 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.0", note: "121,622 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "200 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.1 wk", note: "978 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "76.4", note: "10-day" },
    { label: "Molded ZPOH", value: "75.2", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "79.8", note: "Target 125" },
    { label: "10-day actual", value: "3,847", note: "All / day · 63% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.0", note: "115,261 yd late" },
    { label: "10-day output", value: "3,710", note: "10-day avg" },
    { label: "Yards scheduled", value: "232,826", note: "Total 244,532" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "35" },
    { label: "Avg fulfillment", value: "9.5 d", note: "Target 14 d · 90 orders · Rolling 30 d" },
    { label: "Past due orders", value: "0", note: "13 missing ship date" },
    { label: "Past due %", value: "0%", note: "0 of 22 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "60.7 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.1 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "23.4 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "11.4 d", note: "Rolling 3 mo · On-time ship 74.4%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "64.0 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.5 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "18,421", note: "Over lead time" },
    { label: "On-time ship %", value: "77.8%", note: "Rolling 3 mo · 21 of 27 by due date" },
  ],
  movers: {
    better: "Raw open orders 39 → 35. Raw avg fulfillment now from NetSuite: 9.5 d (90 orders).",
    worse: "Zippers on order 121,242 → 121,622 (101 → 103 orders); laminate at risk 17,985 → 18,421 yd. Production to 12/30: ZPOH 76.4, 10-day 3,847/day.",
    notes: "Kaiser cross-dock zippers (72,000) count only as Raw/crossdock. BC gap: 5 BC orders (3,913) on schedule tabs not in Order Zip Data. No new duplicates. New SO15358 has a verbal PO. Laminate BC 0 + NS 244,532 yd. Crossdock BC 0 + NS 35.",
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