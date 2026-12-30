import React from 'react'

const data = {
  asOf: '2026-12-30',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "9", note: "none closed, none new" },
    { label: "Oldest open", value: "151 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "0.90%", note: "128 of 14,188 · YTD 5,378 · last log 29 Dec" },
    { label: "Avg daily audits", value: "11.3", note: "642 total · 4 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.0", note: "121,242 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "200 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.1 wk", note: "978 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "74.6", note: "10-day" },
    { label: "Molded ZPOH", value: "72.6", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "79.9", note: "Target 125" },
    { label: "10-day actual", value: "3,558", note: "All / day · 59% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.0", note: "115,261 yd late" },
    { label: "10-day output", value: "3,251", note: "10-day avg" },
    { label: "Yards scheduled", value: "232,826", note: "Total 244,205" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "39" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "0", note: "16 missing ship date" },
    { label: "Past due %", value: "0%", note: "0 of 23 dated" },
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
    { label: "Yards at risk", value: "17,985", note: "Over lead time" },
    { label: "On-time ship %", value: "77.8%", note: "Rolling 3 mo · 21 of 27 by due date" },
  ],
  movers: {
    better: "Zippers on order 196,077 → 121,242 (108 → 101 orders); Full ERP weeks 6.5 → 4.0. Laminate past due 125,289 → 115,261 yd.",
    worse: "Raw open orders 38 → 39; Molded past due 100 → 200 units. Production to 12/29: ZPOH 74.6, 10-day 3,558/day.",
    notes: "Kaiser cross-dock zippers (72,000) now count only as Raw/crossdock. Cycle and on-time tiles now include NetSuite (S-ORD+SO): zip cycle 231+33, 187+31, 231+33, 193+34; zip on-time 247+34; lam 16+13, 15+12, 15+12. BC gap: 5 BC orders (3,913) on schedule tabs not in Order Zip Data. No new duplicates. Laminate BC 0 + NS 244,205 yd. Crossdock BC 0 + NS 39.",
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