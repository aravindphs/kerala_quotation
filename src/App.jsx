import React, { createContext, useContext, useState, useEffect } from "react";
import * as I from "./images";

/* N SQUARE ENERGIES - Kerala On-Grid Solar Quotation Builder
   Every text, number, table row, list item and photo caption is editable in place.
   Edits are saved in the browser (localStorage). Use "Print / Save PDF" for A4 output. */

const KEY = "nse-kerala-ongrid-quote-v1";
const num = (s) => parseInt(String(s).replace(/\D/g, "") || "0", 10);
const fmt = (n) => n.toLocaleString("en-IN");

const DEF = {
  company: "N SQUARE ENERGIES",
  tagline: "Rooftop Solar | Net Metering | KSEB Approved Installations",
  address: "Add office address, Kerala",
  phone: "+91 00000 00000",
  email: "info@nsquareenergies.com",
  gst: "GST No: ______________",
  date: new Date().toLocaleDateString("en-GB"),
  refNo: "NSE/KL/ON/2026/0001",
  title: "SOLAR PROPOSAL",
  capacity: "3 kW On-Grid Solar Power Plant",
  validity: "This offer is valid for 15 days from the date of quotation.",
  letter:
    "Thank you for your interest in solar. With reference to our discussion, we are pleased to submit our proposal for the design, supply, installation and commissioning of a grid-tied rooftop solar power plant with KSEB net metering. Our team handles the complete process, from site survey to the day your plant starts generating.",
  whyTitle: "Why go solar with N Square Energies",
  why: [
    ["Slash your KSEB bill", "Generate your own power in the daytime and export the surplus to the grid through net metering."],
    ["Subsidy supported", "Eligible homes can claim the MNRE / PM Surya Ghar subsidy, which reduces your net investment."],
    ["Tier-1 bifacial panels", "High efficiency TOPCon bifacial modules that also harvest light reflected from the roof."],
    ["Quick payback", "Typical home systems recover the investment in a few years and keep earning for 25+ years."],
  ],
  flowTitle: "How your plant works",
  flow: ["Sunlight falls on solar panels", "DC power flows to the inverter", "Inverter converts it to AC for your home", "Surplus exported to KSEB grid"],
  bomTitle: "List of Materials",
  bom: [
    { d: "Solar Panels", q: "6 nos", s: "Bifacial TOPCon 600Wp (Mono PERC / N-type)", b: "Premier Energies" },
    { d: "On-Grid Inverter", q: "1 no", s: "3 kW, 1 Phase, with Wi-Fi monitoring", b: "Growatt" },
    { d: "DCDB", q: "1 no", s: "DC SPD 40kA 600V, DC MCB 25A/32A, DC fuse 25A", b: "Havells / V-Guard or equivalent" },
    { d: "ACDB", q: "1 no", s: "1 Phase, MCB 270V 25A, AC SPD 40kA 270V", b: "Havells / V-Guard or equivalent" },
    { d: "DC & AC Cable", q: "20 m each", s: "4 sq mm tinned copper", b: "Polycab or equivalent" },
    { d: "Lightning Arrester", q: "1 no", s: "SS 304 grade, multi-spike", b: "Reputed make" },
    { d: "Earthing", q: "Type 3", s: "Chemical earthing, 14 mm copper bonded rod, 10 SWG copper wire", b: "Reputed make" },
    { d: "Energy Meter Box", q: "1 no", s: "Single phase meter box", b: "Reputed make" },
    { d: "Solar Generation Meter", q: "1 no", s: "Single phase, 4 pin (KSEB approved)", b: "L&T / Genus / HPL" },
    { d: "AC Isolator", q: "1 no", s: "2DP, 40A, 270V", b: "Havells / V-Guard or equivalent" },
    { d: "Roof Structure", q: "1 set", s: "Hot-dip GI, designed for 160 km/h wind", b: "Apollo / JSW or equivalent" },
    { d: "Accessories", q: "As required", s: "UPVC conduits, cable ties, SS 304 fasteners, MC4 connectors", b: "Reputed make" },
  ],
  scope: [
    "Site survey, system design and layout",
    "Supply of all equipment as per list of materials",
    "Installation and mounting of solar panels on the roof",
    "Installation and commissioning of inverter, DCDB, ACDB and earthing",
    "All associated cabling and electrical work",
    "Commissioning and successful trial run of the plant",
  ],
  offerTitle: "Commercial Offer",
  offer: [
    { d: "Supply, installation and commissioning of 3 kW grid-tied solar PV system on flat roof structure", a: "200000" },
    { d: "KSEB registration fees and feasibility report", a: "4540" },
    { d: "Additional structure work", a: "0" },
  ],
  subsidyLabel: "Less: MNRE / PM Surya Ghar subsidy (credited to your account by the government)",
  subsidy: "78000",
  netLabel: "Actual cost after subsidy",
  netNote: "Net meter: to be purchased by the consumer if not available with KSEB. Refundable portion of KSEB fees as per KSEB rules.",
  payTitle: "Payment Terms",
  pay: ["50% advance against purchase order", "45% on delivery of materials / equipment", "5% after installation and commissioning", "Delivery within 30 days of PO and advance; commissioning within 30 days of delivery"],
  warrTitle: "Warranty",
  warr: ["Solar panels: manufacturer performance warranty, up to 30 years (as per module datasheet)", "Inverter: as per manufacturer warranty from the date of commissioning", "Installation workmanship warranty: edit as required"],
  clientTitle: "Client Scope",
  client: ["Shadow-free, south-facing area for panels (approx. 80 sq ft per kW)", "Internet connectivity for remote monitoring", "Government approvals and liaison as per KSEB norms (we assist)", "Suitable indoor space for inverter mounting", "Any additional material beyond the list of materials is chargeable"],
  worksTitle: "Our Installations",
  worksSub: "A look at recent rooftop projects delivered by our team.",
  works: [
    { i: "panelsSky", c: "Bifacial array on elevated structure" },
    { i: "panelsRoof", c: "Premium 600Wp TOPCon modules, clean layout" },
    { i: "structure", c: "Raised GI structure leaving usable terrace space" },
    { i: "rearArray", c: "Bifacial rear side with tidy cable routing" },
    { i: "growattBoard", c: "Inverter with DC and AC distribution boxes" },
    { i: "polycabBoard", c: "Neat inverter and protection board installation" },
    { i: "inverterGrowatt", c: "Growatt inverter with Wi-Fi monitoring" },
    { i: "panelLabel", c: "Genuine BIS / TUV certified modules" },
    { i: "underStructure", c: "Secure mounting and cable management" },
    { i: "junctionBox", c: "IP68 junction box, sealed terminations" },
    { i: "cableSeal", c: "Weather-sealed cable entries" },
  ],
  thanks: "Thank you for choosing clean energy. We look forward to powering your home.",
};

const Ctx = createContext();
const blur = (f) => (e) => f(e.currentTarget.innerText);

function Ed({ k, as: T = "span", n, ...p }) {
  const { d, set } = useContext(Ctx);
  return <T {...p} className={"ed " + (p.className || "")} contentEditable suppressContentEditableWarning onBlur={blur((v) => set(k, n ? String(num(v)) : v))}>{n ? fmt(num(d[k])) : d[k]}</T>;
}
function Cell({ list, i, f, n, ...p }) {
  const { d, cell } = useContext(Ctx);
  const v = d[list][i][f];
  return <span {...p} className="ed" contentEditable suppressContentEditableWarning onBlur={blur((t) => cell(list, i, f, n ? String(num(t)) : t))}>{n ? fmt(num(v)) : v}</span>;
}
function Items({ k }) {
  const { d, item, addItem, delItem } = useContext(Ctx);
  return (
    <ul className="ticks">
      {d[k].map((t, i) => (
        <li key={i}>
          <span className="ed" contentEditable suppressContentEditableWarning onBlur={blur((v) => item(k, i, v))}>{t}</span>
          <button className="x noprint" onClick={() => delItem(k, i)}>x</button>
        </li>
      ))}
      <button className="add noprint" onClick={() => addItem(k)}>+ Add line</button>
    </ul>
  );
}
function Head({ children }) { return <h2 className="h2"><i />{children}</h2>; }
function Foot() {
  return (
    <div className="foot">
      <div><Ed k="company" /> | <Ed k="address" /></div>
      <div><Ed k="phone" /> | <Ed k="email" /> | <Ed k="gst" /></div>
    </div>
  );
}

function Hero() {
  return (
    <svg viewBox="0 0 640 300" className="hero" role="img" aria-label="Solar rooftop illustration">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe8ff" /><stop offset="1" stopColor="#eafaf1" /></linearGradient>
        <linearGradient id="pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b3a6b" /><stop offset="1" stopColor="#0d1f3d" /></linearGradient>
      </defs>
      <rect width="640" height="300" fill="url(#sky)" />
      <g stroke="#ffb400" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={540 + 44 * Math.cos(a)} y1={60 + 44 * Math.sin(a)} x2={540 + 64 * Math.cos(a)} y2={60 + 64 * Math.sin(a)} />; })}
      </g>
      <circle cx="540" cy="60" r="34" fill="#ffc933" />
      <path d="M0 250 Q160 215 320 245 T640 238 V300 H0Z" fill="#7fd6a0" />
      <rect x="90" y="150" width="260" height="110" fill="#fff" stroke="#d7dde3" />
      <polygon points="70,152 220,78 370,152" fill="#e11d3f" />
      <g transform="translate(150,98) skewX(-28)">
        {[0, 1, 2].map((c) => [0, 1].map((r) => <rect key={c + "" + r} x={c * 44} y={r * 26} width="40" height="22" fill="url(#pv)" stroke="#fff" strokeWidth="1.5" />))}
      </g>
      <rect x="130" y="190" width="40" height="70" fill="#0b8f4d" /><rect x="230" y="180" width="70" height="46" fill="#bfe8ff" stroke="#d7dde3" />
      <g stroke="#456" strokeWidth="4"><line x1="470" y1="120" x2="470" y2="260" /><line x1="445" y1="140" x2="495" y2="140" /><line x1="452" y1="160" x2="488" y2="160" /></g>
      <path d="M350 200 C400 200 420 140 470 140" fill="none" stroke="#00b85c" strokeWidth="4" strokeDasharray="8 6" />
      <polygon points="458,134 470,140 458,146" fill="#00b85c" />
      <text x="320" y="285" textAnchor="middle" fontSize="14" fill="#0b6b3a" fontWeight="700">Generate. Save. Export to the grid.</text>
    </svg>
  );
}
const icons = [
  <path d="M7 3h10l-2 7h5L9 21l2-8H6z" fill="#fff" />,
  <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" fill="none" stroke="#fff" strokeWidth="2" />,
  <g fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="5" width="18" height="12" /><path d="M3 11h18M9 5v12M15 5v12M8 21h8" /></g>,
  <g fill="none" stroke="#fff" strokeWidth="2"><path d="M4 18l5-6 4 3 7-9" /><path d="M15 6h5v5" /></g>,
];

function Flow() {
  const { d, item } = useContext(Ctx);
  return (
    <div className="flow">
      {d.flow.map((t, i) => (
        <React.Fragment key={i}>
          <div className="step"><b>{i + 1}</b><span className="ed" contentEditable suppressContentEditableWarning onBlur={blur((v) => item("flow", i, v))}>{t}</span></div>
          {i < d.flow.length - 1 && <div className="arrow">&rarr;</div>}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function App() {
  const [d, setD] = useState(() => { try { return { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return DEF; } });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }, [d]);
  const up = (fn) => setD((p) => fn(structuredClone(p)));
  const api = {
    d,
    set: (k, v) => up((p) => ((p[k] = v), p)),
    cell: (l, i, f, v) => up((p) => ((p[l][i][f] = v), p)),
    up2: (k, i, j, v) => up((p) => ((p[k][i][j] = v), p)),
    item: (k, i, v) => up((p) => ((p[k][i] = v), p)),
    addItem: (k) => up((p) => (p[k].push("New line"), p)),
    delItem: (k, i) => up((p) => (p[k].splice(i, 1), p)),
    addRow: (l, row) => up((p) => (p[l].push(row), p)),
    delRow: (l, i) => up((p) => (p[l].splice(i, 1), p)),
  };
  const gross = d.offer.reduce((s, r) => s + num(r.a), 0);
  const net = gross - num(d.subsidy);

  return (
    <Ctx.Provider value={api}>
      <style>{CSS}</style>
      <div className="bar noprint">
        <b>N Square Energies - Quotation Builder</b>
        <span>Click any text to edit. Changes save automatically.</span>
        <button onClick={() => window.print()}>Print / Save PDF</button>
        <button className="ghost" onClick={() => { if (confirm("Reset everything to defaults?")) { setD(DEF); } }}>Reset</button>
      </div>

      {/* PAGE 1 - COVER */}
      <section className="page cover">
        <img src={I.logo} alt="N Square Energies" className="logo" />
        <Ed k="title" as="h1" />
        <Ed k="capacity" as="h3" />
        <Ed k="tagline" as="p" className="tag" />
        <Hero />
        <div className="meta">
          <div>Date: <Ed k="date" /></div>
          <div>Ref: <Ed k="refNo" /></div>
        </div>
        <Foot />
      </section>

      {/* PAGE 2 - LETTER + WHY SOLAR */}
      <section className="page">
        <div className="lh"><img src={I.logo} alt="" /><div><Ed k="company" as="b" /><br /><Ed k="address" /><br /><Ed k="phone" /> | <Ed k="email" /></div></div>
        <p className="r">Date: <Ed k="date" /></p>
        <p>Dear Sir / Madam,</p>
        <Ed k="letter" as="p" />
        <p>Yours faithfully,<br /><Ed k="company" as="b" /></p>
        <Head><Ed k="whyTitle" /></Head>
        <div className="cards">
          {d.why.map((w, i) => (
            <div className="card" key={i}>
              <svg viewBox="0 0 24 24" className="ic">{icons[i % 4]}</svg>
              <span className="ed t" contentEditable suppressContentEditableWarning onBlur={blur((v) => api.up2("why", i, 0, v))}>{w[0]}</span>
              <span className="ed" contentEditable suppressContentEditableWarning onBlur={blur((v) => api.up2("why", i, 1, v))}>{w[1]}</span>
            </div>
          ))}
        </div>
        <Head><Ed k="flowTitle" /></Head>
        <Flow />
        <Foot />
      </section>

      {/* PAGE 3 - BOM */}
      <section className="page">
        <Head><Ed k="bomTitle" /></Head>
        <table>
          <thead><tr><th>#</th><th>Description</th><th>Qty</th><th>Specification</th><th>Brand</th><th className="noprint" /></tr></thead>
          <tbody>
            {d.bom.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td><Cell list="bom" i={i} f="d" /></td><td><Cell list="bom" i={i} f="q" /></td>
                <td><Cell list="bom" i={i} f="s" /></td><td><Cell list="bom" i={i} f="b" /></td>
                <td className="noprint"><button className="x" onClick={() => api.delRow("bom", i)}>x</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="add noprint" onClick={() => api.addRow("bom", { d: "New item", q: "1 no", s: "Specification", b: "Brand" })}>+ Add row</button>
        <Head>Scope of Work</Head>
        <Items k="scope" />
        <Foot />
      </section>

      {/* PAGE 4 - COMMERCIAL */}
      <section className="page">
        <Head><Ed k="offerTitle" /></Head>
        <table>
          <thead><tr><th>#</th><th>Description</th><th className="amt">Amount (Rs.)</th><th className="noprint" /></tr></thead>
          <tbody>
            {d.offer.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td><td><Cell list="offer" i={i} f="d" /></td>
                <td className="amt"><Cell list="offer" i={i} f="a" n /></td>
                <td className="noprint"><button className="x" onClick={() => api.delRow("offer", i)}>x</button></td>
              </tr>
            ))}
            <tr className="sub"><td /><td><Ed k="subsidyLabel" /></td><td className="amt">- <Ed k="subsidy" n /></td><td className="noprint" /></tr>
            <tr className="net"><td /><td><Ed k="netLabel" /> (total Rs. {fmt(gross)} less subsidy)</td><td className="amt">Rs. {fmt(net)}</td><td className="noprint" /></tr>
          </tbody>
        </table>
        <button className="add noprint" onClick={() => api.addRow("offer", { d: "New charge", a: "0" })}>+ Add row</button>
        <Ed k="netNote" as="p" className="note" />
        <div className="two">
          <div><Head><Ed k="payTitle" /></Head><Items k="pay" /></div>
          <div><Head><Ed k="warrTitle" /></Head><Items k="warr" /></div>
        </div>
        <Head><Ed k="clientTitle" /></Head>
        <Items k="client" />
        <Ed k="validity" as="p" className="note" />
        <Foot />
      </section>

      {/* PAGE 5 - OUR WORKS */}
      <section className="page">
        <Head><Ed k="worksTitle" /></Head>
        <Ed k="worksSub" as="p" />
        <div className="gal">
          {d.works.map((w, i) => (
            <figure key={i}>
              <img src={I[w.i]} alt="" />
              <figcaption><Cell list="works" i={i} f="c" /></figcaption>
              <button className="x noprint ov" onClick={() => api.delRow("works", i)}>x</button>
            </figure>
          ))}
        </div>
        <Ed k="thanks" as="p" className="thanks" />
        <Foot />
      </section>
    </Ctx.Provider>
  );
}

const CSS = `
*{box-sizing:border-box}body{margin:0;background:#e9edf0;font-family:Inter,Segoe UI,Arial,sans-serif;color:#1d2733;font-size:13px;line-height:1.5}
.bar{position:sticky;top:0;z-index:5;display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:10px 18px;background:#0b6b3a;color:#fff}
.bar span{flex:1;opacity:.85;font-size:12px}.bar button{background:#ed1b3a;color:#fff;border:0;padding:8px 14px;border-radius:6px;font-weight:600;cursor:pointer}.bar .ghost{background:transparent;border:1px solid #fff}
.page{width:210mm;min-height:297mm;margin:16px auto;background:#fff;padding:16mm 15mm 22mm;position:relative;box-shadow:0 2px 14px #0002;page-break-after:always;overflow:hidden}
.ed{outline:none;border-radius:3px}.ed:hover{background:#fff7c2}.ed:focus{background:#fff3a0;box-shadow:0 0 0 2px #0b8f4d55}
.cover{text-align:center;border-top:10px solid #0b8f4d;border-bottom:10px solid #ed1b3a}.cover .logo{height:70px;margin:8mm auto 10mm;display:block}
.cover h1{font-size:44px;letter-spacing:3px;margin:6mm 0 0;color:#0b6b3a}.cover h3{margin:2mm 0;font-weight:600;color:#ed1b3a;font-size:19px}.tag{color:#556;margin:0 0 6mm}
.hero{width:100%;border-radius:12px;border:1px solid #d7e3dc}.meta{display:flex;justify-content:space-between;margin-top:8mm;font-weight:600}
.lh{display:flex;gap:14px;align-items:center;border-bottom:3px solid #0b8f4d;padding-bottom:8px;margin-bottom:10px}.lh img{height:46px}.r{text-align:right}
.h2{display:flex;align-items:center;gap:10px;font-size:18px;color:#0b6b3a;margin:20px 0 10px;border-bottom:2px solid #e3ece7;padding-bottom:5px}.h2 i{width:8px;height:22px;background:#ed1b3a;border-radius:2px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}.card{display:flex;flex-direction:column;gap:3px;background:#f2faf5;border:1px solid #cfe8d9;border-left:5px solid #0b8f4d;border-radius:8px;padding:10px 10px 10px 54px;position:relative}
.ic{position:absolute;left:10px;top:10px;width:34px;height:34px;background:#0b8f4d;border-radius:8px;padding:6px}.t{font-weight:700;color:#0b6b3a}
.flow{display:flex;align-items:stretch;gap:6px}.step{flex:1;background:#fff;border:1px dashed #0b8f4d;border-radius:8px;padding:8px;text-align:center;display:flex;flex-direction:column;gap:4px;align-items:center}
.step b{width:24px;height:24px;border-radius:50%;background:#ed1b3a;color:#fff;display:grid;place-items:center}.arrow{align-self:center;color:#0b8f4d;font-size:20px;font-weight:700}
table{width:100%;border-collapse:collapse}th{background:#0b8f4d;color:#fff;text-align:left;padding:7px}td{padding:6px 7px;border-bottom:1px solid #e1e8e4;vertical-align:top}tr:nth-child(even) td{background:#f7fbf9}
.amt{text-align:right;white-space:nowrap}.sub td{color:#0b6b3a;font-weight:600}.net td{background:#0b8f4d!important;color:#fff;font-weight:700;font-size:15px}
.ticks{list-style:none;padding:0;margin:0}.ticks li{padding-left:20px;position:relative;margin:4px 0}.ticks li:before{content:"";position:absolute;left:2px;top:7px;width:8px;height:8px;background:#ed1b3a;border-radius:50%}
.note{font-size:12px;color:#556;margin-top:10px}.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}figure{margin:0;position:relative;border:1px solid #dbe5df;border-radius:8px;overflow:hidden;break-inside:avoid}
figure img{width:100%;height:120px;object-fit:cover;display:block}figcaption{padding:5px 7px;font-size:11.5px;background:#f2faf5}
.thanks{text-align:center;font-weight:700;color:#0b6b3a;font-size:15px;margin-top:14px}
.foot{position:absolute;left:15mm;right:15mm;bottom:8mm;border-top:2px solid #0b8f4d;padding-top:5px;font-size:10.5px;color:#445;text-align:center}
.x{background:#fde6ea;color:#ed1b3a;border:0;border-radius:4px;cursor:pointer;margin-left:6px;font-weight:700}.ov{position:absolute;top:4px;right:4px}
.add{background:#e6f6ec;color:#0b6b3a;border:1px dashed #0b8f4d;border-radius:6px;padding:4px 10px;margin:6px 0;cursor:pointer}
@media print{body{background:#fff}.noprint{display:none!important}.page{margin:0;box-shadow:none;width:auto}.ed:hover{background:none}@page{size:A4;margin:0}}
`;
