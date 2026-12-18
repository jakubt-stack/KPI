import React from 'react'

const data = {
  asOf: '2026-12-18',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "8", note: "none closed, 1 new" },
    { label: "Oldest open", value: "139 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "6.2", note: "189,018 zippers on order" },
    { label: "Molded backlog", value: "0.2 wk", note: "5,200 units" },
    { label: "Coil backlog", value: "0.3 wk", note: "3,568 units" },
    { label: "Metal backlog", value: "0.1 wk", note: "1,078 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "66.3", note: "10-day" },
    { label: "Molded ZPOH", value: "66.5", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "65.9", note: "Target 125" },
    { label: "10-day actual", value: "2,653", note: "All / day · 44% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "6.6", note: "119,090 yd late" },
    { label: "10-day output", value: "3,304", note: "10-day avg" },
    { label: "Yards scheduled", value: "201,157", note: "Total 218,519" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "24" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "2", note: "11 missing ship date" },
    { label: "Past due %", value: "15%", note: "2 of 13 dated" },
  ],
  cycleZip: [
    { label: "Order → start", value: "71.7 d", note: "Rolling 3 mo" },
    { label: "Start → complete", value: "17.7 d", note: "Rolling 3 mo" },
    { label: "Start → ship", value: "24.0 d", note: "Rolling 3 mo" },
    { label: "Complete → ship", value: "11.9 d", note: "Rolling 3 mo · On-time ship 68.7%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "70.8 d", note: "Rolling 3 mo" },
    { label: "Due → ship", value: "-27.0 d", note: "Rolling 3 mo · Early vs due" },
    { label: "Yards at risk", value: "14,715", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "Rolling 3 mo · 13 of 18 by due date" },
  ],
  movers: {
    better: "Laminate backlog 6.9 to 6.6 wk; crossdock past due 21% to 15%; crossdock open 27 to 24.",
    worse: "Metal past due 100 to 1,078 (SO15085 978 past due); open complaints 7 to 8. Production to 12/17: ZPOH 66.3, 10-day 2,653/day.",
    notes: "BC gap: 5 BC orders (3,913) on schedule tabs not in Order Zip Data. New duplicate SO15296 = S-ORD113947 (TSI PO 090926-CH; NS 200 vs BC 25). Possible: SO15197/98 vs S-ORD112938/9; S-ORD110001 vs SO15258. Laminate BC 0 + NS 218,519 yd. Crossdock BC 0 + NS 24.",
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