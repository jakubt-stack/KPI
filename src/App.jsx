import React from 'react'

const data = {
  asOf: '2026-12-01',
  safety: [
    { label: "TRIR", value: "6.1", note: "1 recordable" },
    { label: "Recordables", value: "1", note: "5 Nov finger injury" },
    { label: "Near misses", value: "3", note: "Not in TRIR" },
    { label: "HiPo", value: "0", note: "YTD" },
  ],
  quality: [
    { label: "Open complaints", value: "7", note: "2 closed, none new" },
    { label: "Oldest open", value: "122 d", sub: "AVG TTC 18.9 d" },
    { label: "Scrap past week", value: "1.71%", note: "288 of 16,877 · YTD 2,652 · last log 25 Nov" },
    { label: "Avg daily audits", value: "12.2", note: "452 total · 2 failed" },
  ],
  delivery: [
    { label: "Full ERP weeks", value: "4.8", note: "144,959 zippers on order" },
    { label: "Molded backlog", value: "0.0 wk", note: "200 units" },
    { label: "Coil backlog", value: "0.8 wk", note: "9,100 units" },
    { label: "Metal backlog", value: "0.0 wk", note: "0 units" },
  ],
  output: [
    { label: "Overall ZPOH", value: "77.6", note: "10-day" },
    { label: "Molded ZPOH", value: "66.5", note: "Target 90" },
    { label: "Metal/Coil ZPOH", value: "92.4", note: "Target 125" },
    { label: "10-day actual", value: "5,126", note: "All / day · 84% of 6,075 · target 7,725" },
  ],
  laminate: [
    { label: "Backlog weeks", value: "8.0", note: "143,104 yd late" },
    { label: "10-day output", value: "3,379", note: "10-day avg" },
    { label: "Yards scheduled", value: "209,713", note: "Total 237,813" },
    { label: "Day capacity", value: "3,600", note: "Yards" },
  ],
  raw: [
    { label: "Open orders", value: "52" },
    { label: "Avg fulfillment", value: "27.0 d", note: "Order to ship · carried from 11/12 (not re-read)" },
    { label: "Past due orders", value: "2" },
    { label: "Past due %", value: "10%", note: "2 of 21" },
  ],
  cycleZip: [
    { label: "Order → start", value: "78.0 d" },
    { label: "Start → complete", value: "15.4 d" },
    { label: "Start → ship", value: "21.6 d" },
    { label: "Complete → ship", value: "10.0 d", note: "On-time ship 65.5%" },
  ],
  cycleLam: [
    { label: "Order → ship", value: "73.2 d" },
    { label: "Due → ship", value: "-24.6 d", note: "Early vs due" },
    { label: "Yards at risk", value: "26,280", note: "Over lead time" },
    { label: "On-time ship %", value: "72.2%", note: "13 of 18 by due date" },
  ],
  movers: {
    better: "Zippers on order 147,323 to 144,959 (4.8 wk). Past due 9,770 to 9,300. Laminate on order 247,841 to 237,813 yd. On-time ship 65.5% (169 of 258). Open complaints 9 to 7.",
    worse: "Laminate past due 116,824 to 143,104 yd, backlog 8.0 wk. Crossdock open 48 to 52. ZPOH 78.1 to 77.6, 10-day 5,126/day. Oldest complaint 122 d. Production to 11/30: ZPOH 77.6, 10-day 5,126/day.",
    notes: "BC+NS fresh 12/1 5:46 AM. 144,959 = BC 58,715 + NS 86,244. New duplicates: none. Possible (not merged): SO15119 vs S-ORD113329, SO15118 vs S-ORD114189. Totals block ends week 11/23. Raw qty includes flagged cross-dock zipper/laminate lines (Kaiser SO14988 36,000); counted once in zipper/laminate totals; Raw outstanding 146,985 to 203,412 from new Transhield orders. Scrap/safety carried. Laminate BC 0 + NS 237,813 yd. Crossdock BC 7 + NS 45. Laminate BC 0 + NS 237,813 yd. Crossdock BC 7 + NS 45.",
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