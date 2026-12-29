import React from 'react'

const data = {
  asOf: '2026-12-29',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "9", note: "none closed, none new" },
    { label: "Oldest open", value: "150 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "0.90%", note: "128 of 14,188 · YTD 5,331 · last log 23 Dec" },
    { label: "Avg daily audits", value: "11.2", note: "629 total · 4 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "6.5", note: "196,077 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "100 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.1 wk", note: "978 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "72.8", note: "10-day" },
    { label: "Molded ZPOH", value: "70.6", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "78.2", note: "Target 125" },
    { label: "10-day actual", value: "3,308", note: "All / day · 54% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.8", note: "125,289 yd late" },
    { label: "10-day output", value: "2,596", note: "10-day avg" },
    { label: "Yards scheduled", value: "237,949", note: "Total 244,772" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "38" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "0", note: "17 missing ship date" },
    { label: "Past due %", value: "0%", note: "0 of 21 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "68.4 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "18.1 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "24.3 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "11.9 d", note: "Rolling 3 mo · On-time ship 71.2%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "64.4 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-33.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "17,985", note: "Over lead time" },
    { label: "On-time ship %", value: "76.5%", note: "Rolling 3 mo · 13 of 17 by due date" },
  ],
  movers: {
    better: "Zippers on order 198,602 to 196,077 (108 orders); Molded past due 600 to 100; Raw past due 1 to 0; laminate on order 248,696 to 244,772 yd.",
    worse: "Lam scheduled 217,801 to 237,949 (master-entry row no longer counted). Production to 12/28: ZPOH 72.8, 10-day 3,308/day.",
    notes: "Zippers 196,077 / 108 / 6.5 wk. BC gap: 5 BC orders (3,913) on schedule tabs not in Order Zip Data. No new duplicates. Possible: SO15197/98 vs S-ORD112938/9. Samples not counted: SO15323, SO15324, SO15332, SO15333. Laminate BC 0 + NS 244,772 yd. Crossdock BC 0 + NS 38.",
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