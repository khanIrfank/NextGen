// import { useState } from "react";

// // ─── MW Token Brand Tokens ───────────────────────────────────────────────────
// const T = {
//   bg0:       "#060d1a",   // page bg
//   bg1:       "#0a1029",   // header / hero
//   bg2:       "#0f172a",   // cards
//   bg3:       "#111827",   // alt rows
//   border:    "#1e293b",   // default border
//   borderAcc: "#1e3a5f",   // accent border
//   cyan:      "#22d3ee",   // primary accent
//   cyanDark:  "#06b6d4",   // cyan hover
//   violet:    "#a855f7",   // secondary accent
//   violetDk:  "#7c3aed",   // violet deep
//   blue:      "#3b82f6",   // info / number
//   pink:      "#ec4899",   // premium
//   txtW:      "#f8fafc",   // headings
//   txtOff:    "#e2e8f0",   // sub-headings
//   txtBody:   "#94a3b8",   // body
//   txtMuted:  "#64748b",   // captions
//   txtDim:    "#475569",   // footnotes
// };

// // ─── Data ────────────────────────────────────────────────────────────────────
// const sections = [
//   {
//     id: 1, title: "Introduction",
//     content: `Miracle World is a blockchain-enabled SaaS ecosystem, and the MW Token is its associated BEP-20 utility digital asset, developed and operated by Miracle Innovations Ltd. This Privacy Policy explains what personal information we collect, why we collect it, how we use it, and the rights available to you under applicable data protection laws.

// By accessing or using the Site, submitting information through our forms, downloading the whitepaper, or otherwise interacting with our Services, you acknowledge that you have read and understood this Policy.`,
//   },
//   {
//     id: 2, title: "Definitions",
//     table: {
//       headers: ["Term", "Meaning"],
//       rows: [
//         ["Personal Information / Personal Data","Any information that identifies, relates to, or could reasonably be linked with a particular individual."],
//         ["Processing","Any operation performed on personal data, including collection, storage, use, disclosure, or deletion."],
//         ["Data Subject / User / You","An identified or identifiable natural person who visits the Site or uses the Services."],
//         ["Controller","The entity that determines the purposes and means of processing — Miracle Innovations Ltd."],
//         ["Service Provider / Processor","A third party engaged by us to process personal data strictly per our instructions."],
//         ["Miracle World","The blockchain-enabled SaaS ecosystem and project brand under which the Site and MW Token operate."],
//         ["MW Token","The BEP-20 utility digital asset issued on the Binance Smart Chain in connection with the Miracle World ecosystem."],
//       ],
//     },
//   },
//   {
//     id: 3, title: "Scope of This Policy",
//     content: `This Policy applies to personal information collected through your browsing activity on the Site, contact and newsletter forms, the whitepaper download flow, any wallet address you voluntarily submit, and correspondence you initiate via email or linked social channels.

// This Policy does NOT apply to: information provided to third-party exchanges (e.g. WEEX) when purchasing MW Token; information collected by CoinMarketCap, X (Twitter), Telegram, or Discord; or public blockchain data. Transactions on the Binance Smart Chain are public, permanent, and outside our control once broadcast.`,
//   },
//   {
//     id: 4, title: "Information We Collect",
//     subsections: [
//       {
//         title: "4.1 — Information You Provide Directly",
//         table: {
//           headers: ["Category","Examples","Collected When","Why It's Needed"],
//           rows: [
//             ["Contact information","Full name, email, message content","You submit the contact form","To reply to your inquiry"],
//             ["Subscription information","Email address, optionally name","You sign up for newsletter","To deliver updates you requested"],
//             ["Whitepaper access","Email address","You request the whitepaper","To deliver the document and follow up"],
//             ["Blockchain identifiers","Public wallet address","You provide it in a form or email","To assist with a wallet-related inquiry"],
//             ["Correspondence","Any information in messages you send","You email or message us","To understand and respond to you"],
//           ],
//         },
//       },
//       {
//         title: "4.2 — Information Collected Automatically",
//         content: "Device and connection data (IP address, browser type, OS), usage data (pages viewed, navigation paths), approximate location derived from IP (city/region-level only), and server log data. This is typically collected in aggregate or pseudonymized form and is not used to identify you personally.",
//       },
//       {
//         title: "4.3 — Information from Third Parties",
//         content: "We do not purchase personal data from data brokers. If you arrive from a third-party platform (X, Telegram, etc.), that platform may share limited referral data (such as the referring URL) with our analytics tools. We do not receive your account credentials or private messages from those platforms.",
//       },
//       {
//         title: "4.4 — Sensitive Information",
//         content: "We do not intentionally collect sensitive personal information such as government IDs, financial account credentials, biometric data, health information, or precise geolocation. Please do not submit such information through our Site.",
//       },
//     ],
//   },
//   {
//     id: 5, title: "How We Use Your Information",
//     bullets: [
//       "Responding to inquiries submitted via the contact form.",
//       "Sending newsletters, project updates, and the whitepaper where you have consented.",
//       "Operating and maintaining the Site's technical functionality.",
//       "Analytics and improvement — understanding how visitors interact with the Site.",
//       "Security and fraud prevention — detecting unauthorized access or abuse.",
//       "Legal compliance — complying with applicable laws, subpoenas, or governmental requests.",
//       "Business communications — notifying you of material changes to this Policy or the Services.",
//     ],
//     footnote: "We do not use your information for automated profiling with significant effects, and we do not sell your personal information.",
//   },
//   {
//     id: 6, title: "Legal Basis for Processing (GDPR)",
//     bullets: [
//       "Consent (Art. 6(1)(a)) — for newsletter subscriptions and marketing. You may withdraw consent at any time.",
//       "Legitimate interests (Art. 6(1)(f)) — for analytics, security monitoring, and Service improvement.",
//       "Performance of a request (Art. 6(1)(b)) — for responding to inquiries you submit.",
//       "Legal obligation (Art. 6(1)(c)) — where we must retain or disclose information to comply with law.",
//     ],
//   },
//   {
//     id: 7, title: "How We Disclose and Share Information",
//     bullets: [
//       "Service providers and processors: vendors for hosting, email delivery, and analytics, bound by data processing agreements.",
//       "Legal and regulatory disclosures: where required by law, court order, or to protect rights and safety.",
//       "Corporate transactions: in a merger or acquisition, subject to confidentiality protections.",
//       "With your consent: for any other purpose disclosed to you at collection.",
//     ],
//     footnote: "We do not sell personal information, and do not share it with exchanges or wallet providers unless you independently interact with those services.",
//   },
//   {
//     id: 8, title: "Cookies and Tracking Technologies",
//     content: "Cookies are small text files placed on your device. We may also use web beacons, pixels, and local storage.",
//     table: {
//       headers: ["Category","Purpose","Example"],
//       rows: [
//         ["Strictly necessary","Required for core Site functionality (security, load balancing)","Session identifiers"],
//         ["Functional","Remember your preferences and settings","Language preference"],
//         ["Analytics/performance","Understand Site usage and improve performance","Page-view and traffic analytics"],
//       ],
//     },
//     footnote: "You can control or disable cookies through your browser settings. Disabling certain cookies may impact Site functionality.",
//   },
//   {
//     id: 9, title: "Data Retention",
//     bullets: [
//       "Contact form submissions: retained to address your inquiry, then for a limited record-keeping period.",
//       "Newsletter subscriptions: retained until you unsubscribe or request deletion.",
//       "Analytics data: retained in aggregated or pseudonymized form per our analytics provider's standard settings.",
//     ],
//     footnote: "When no longer necessary, we securely delete, anonymize, or aggregate personal information.",
//   },
//   {
//     id: 10, title: "Data Security",
//     content: "We implement administrative, technical, and organizational safeguards including encryption in transit (TLS/HTTPS), access controls, and vendor security assessments. However, no electronic transmission or storage is completely secure, and any transmission is at your own risk.",
//   },
//   {
//     id: 11, title: "International Data Transfers",
//     content: "NextGen Innovations and its service providers may process data in countries other than your residence. For transfers from the EEA, UK, or Switzerland to countries without adequate protection, we use European Commission Standard Contractual Clauses or another recognized transfer mechanism.",
//   },
//   {
//     id: 12, title: "Your Privacy Rights (GDPR — EEA / UK / Switzerland)",
//     table: {
//       headers: ["Right","Description"],
//       rows: [
//         ["Right of access","Request confirmation of whether we process your data, and obtain a copy."],
//         ["Right to rectification","Request correction of inaccurate or incomplete data."],
//         ["Right to erasure","Request deletion of your data, subject to certain legal exceptions."],
//         ["Right to restrict processing","Request that we limit how we use your data in certain circumstances."],
//         ["Right to data portability","Request your data in a structured, machine-readable format."],
//         ["Right to object","Object to processing based on legitimate interests, including direct marketing."],
//         ["Right to withdraw consent","Withdraw consent at any time, without affecting prior lawful processing."],
//         ["Right to lodge a complaint","File a complaint with your local supervisory authority."],
//       ],
//     },
//     footnote: "We will respond to verified requests within one month as required by GDPR.",
//   },
//   {
//     id: 13, title: "Your Privacy Rights (CCPA/CPRA — California)",
//     bullets: [
//       "Right to know: categories and specific pieces of personal information we have collected.",
//       "Right to delete: request deletion of personal information we've collected from you.",
//       "Right to correct: request correction of inaccurate personal information.",
//       "Right to opt out of sale or sharing: we do not sell or share personal information.",
//       "Right to limit use of sensitive personal information: we do not knowingly collect sensitive data.",
//       "Right to non-discrimination: we will not discriminate against you for exercising these rights.",
//     ],
//   },
//   {
//     id: 14, title: "Other Jurisdictions",
//     content: "We recognize evolving global data protection frameworks including UK GDPR, Brazil's LGPD, Canada's PIPEDA, and Asia-Pacific privacy regimes. If you reside in a jurisdiction not explicitly addressed above, we will endeavor to honor comparable rights. Please contact us for jurisdiction-specific inquiries.",
//   },
//   {
//     id: 15, title: "Third-Party Links and Services",
//     table: {
//       headers: ["Platform","Purpose","Privacy Policy Applies"],
//       rows: [
//         ["Cryptocurrency exchanges (e.g. WEEX)","Where you purchase MW Token; handles KYC and payments","The exchange's own policy"],
//         ["CoinMarketCap","Displays live market data for MW Token","CoinMarketCap's own policy"],
//         ["X (Twitter), Telegram, Discord","Social/community channels for project updates","The respective platform's own policy"],
//       ],
//     },
//     footnote: "Once you leave mwtoken.io, this Privacy Policy no longer applies. We are not responsible for third-party privacy practices.",
//   },
//   {
//     id: 16, title: "Children's Privacy",
//     content: "The Site is intended for individuals 18 years of age or older. We do not knowingly collect personal information from children under 18. If you believe we may have collected information from a minor, please contact us immediately.",
//   },
//   {
//     id: 17, title: "No Financial, Investment, or Legal Advice",
//     content: "Nothing in this Privacy Policy or on the Site constitutes financial, investment, legal, or tax advice. MW Token is a utility-driven digital asset and does not represent equity, ownership, governance rights, or a financial entitlement in Miracle Innovations Ltd. Consult independent professional advisors before engaging with any digital asset.",
//   },
//   {
//     id: 18, title: "Automated Decision-Making",
//     content: "We do not use your personal information to make decisions based solely on automated processing that would produce legal effects or similarly significantly affect you.",
//   },
//   {
//     id: 19, title: "Changes to This Privacy Policy",
//     content: "We may revise this Policy periodically to reflect changes in our data practices, technology, or legal requirements. When we make material changes, we will update the 'Last Updated' date and, where appropriate, provide additional notice on the Site. Your continued use of the Site after changes constitutes acceptance of the revised Policy.",
//   },
//   {
//     id: 20, title: "How to Contact Us",
//     content: `For questions, concerns, or to exercise any of your rights:

// Miracle Innovations Ltd.
// Attn: Privacy Inquiries
// Website: https://mwtoken.io

// We will respond within a timeframe consistent with applicable law.`,
//   },
//   {
//     id: 21, title: "Complaints and Regulatory Authorities",
//     content: "If you are in the EEA, UK, or Switzerland and believe we have not adequately addressed your concerns, you have the right to lodge a complaint with your local data protection supervisory authority. California residents may also contact the California Attorney General's office or the California Privacy Protection Agency.",
//   },
// ];

// // ─── Sub-components ──────────────────────────────────────────────────────────

// function TableComponent({ headers, rows }) {
//   return (
//     <div style={{ overflowX: "auto", marginTop: "1rem" }}>
//       <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", lineHeight: "1.6" }}>
//         <thead>
//           <tr>
//             {headers.map((h, i) => (
//               <th key={i} style={{
//                 textAlign: "left",
//                 padding: "0.65rem 1rem",
//                 background: T.bg2,
//                 color: T.cyan,
//                 fontWeight: 600,
//                 fontSize: "0.78rem",
//                 letterSpacing: "0.03em",
//                 borderBottom: `1px solid ${T.cyan}44`,
//                 whiteSpace: "nowrap",
//               }}>{h}</th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, ri) => (
//             <tr key={ri} style={{ background: ri % 2 === 0 ? T.bg2 : T.bg3 }}>
//               {row.map((cell, ci) => (
//                 <td key={ci} style={{
//                   padding: "0.65rem 1rem",
//                   color: ci === 0 ? T.txtOff : T.txtBody,
//                   fontWeight: ci === 0 ? 500 : 400,
//                   borderBottom: `1px solid ${T.border}`,
//                   verticalAlign: "top",
//                 }}>{cell}</td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// function Section({ section }) {
//   return (
//     <div id={`section-${section.id}`} style={{ marginBottom: "2.75rem", scrollMarginTop: "1.5rem" }}>
//       {/* Section heading */}
//       <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
//         <span style={{
//           display: "inline-flex", alignItems: "center", justifyContent: "center",
//           width: "2rem", height: "2rem", borderRadius: "50%", flexShrink: 0,
//           background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
//           color: "#fff", fontSize: "0.72rem", fontWeight: 700,
//           boxShadow: `0 0 12px ${T.cyan}55`,
//         }}>{section.id}</span>
//         <h2 style={{
//           fontSize: "1.1rem", fontWeight: 700, color: T.txtW, margin: 0,
//           borderBottom: `1px solid ${T.border}`, paddingBottom: "0.5rem", flex: 1,
//         }}>{section.title}</h2>
//       </div>

//       {section.content && (
//         <p style={{ color: T.txtBody, lineHeight: "1.8", whiteSpace: "pre-line", marginBottom: "0.75rem" }}>
//           {section.content}
//         </p>
//       )}

//       {section.table && <TableComponent {...section.table} />}

//       {section.bullets && (
//         <ul style={{ margin: "0.5rem 0 0", paddingLeft: 0, listStyle: "none" }}>
//           {section.bullets.map((b, i) => (
//             <li key={i} style={{
//               display: "flex", gap: "0.6rem", alignItems: "flex-start",
//               color: T.txtBody, lineHeight: "1.75", marginBottom: "0.5rem",
//             }}>
//               <span style={{
//                 marginTop: "0.45rem", width: "6px", height: "6px", borderRadius: "50%",
//                 background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
//                 flexShrink: 0,
//               }} />
//               {b}
//             </li>
//           ))}
//         </ul>
//       )}

//       {section.footnote && (
//         <p style={{
//           marginTop: "1rem",
//           color: T.txtMuted,
//           fontSize: "0.825rem",
//           fontStyle: "italic",
//           lineHeight: "1.65",
//           borderLeft: `2px solid ${T.cyan}`,
//           paddingLeft: "0.85rem",
//           background: `${T.cyan}08`,
//           borderRadius: "0 0.4rem 0.4rem 0",
//           padding: "0.6rem 0.85rem",
//         }}>{section.footnote}</p>
//       )}

//       {section.subsections && section.subsections.map((sub, i) => (
//         <div key={i} style={{
//           marginTop: "1.5rem",
//           paddingLeft: "1rem",
//           borderLeft: `1px solid ${T.border}`,
//         }}>
//           <h3 style={{
//             fontSize: "0.875rem", fontWeight: 600, color: T.cyan,
//             marginBottom: "0.6rem", letterSpacing: "0.01em",
//           }}>{sub.title}</h3>
//           {sub.content && (
//             <p style={{ color: T.txtBody, lineHeight: "1.75", margin: 0 }}>{sub.content}</p>
//           )}
//           {sub.table && <TableComponent {...sub.table} />}
//         </div>
//       ))}
//     </div>
//   );
// }

// function PlainLanguageSummary() {
//   const points = [
//     { icon: "🏢", label: "Who we are",        text: "Miracle World is operated by Miracle Innovations Ltd." },
//     { icon: "📋", label: "What we collect",    text: "Your name and email if you contact us, subscribe, or download the whitepaper — plus standard technical data automatically." },
//     { icon: "🚫", label: "What we don't",      text: "No ID documents, no KYC on the Site, no sensitive financial or health data." },
//     { icon: "🎯", label: "Why we collect",     text: "To answer questions, send updates you've requested, keep the Site secure, and understand how it's used." },
//     { icon: "💰", label: "Do we sell data?",   text: "No. We never sell your personal information or share it with exchanges or wallet providers." },
//     { icon: "⚙️", label: "Your control",       text: "Unsubscribe anytime, request your data, ask for corrections or deletion, and object to certain uses." },
//     { icon: "🔗", label: "Third parties",      text: "Links to WEEX, CoinMarketCap, X, Telegram, and Discord take you off our Site under their own privacy rules." },
//     { icon: "⛓️", label: "Blockchain data",    text: "Once a transaction is on the Binance Smart Chain, it's public and permanent — no one can delete or alter it." },
//   ];

//   return (
//     <div style={{
//       background: `linear-gradient(135deg, ${T.bg2} 0%, #0d1b35 100%)`,
//       border: `1px solid ${T.cyan}33`,
//       borderRadius: "1rem",
//       padding: "1.75rem",
//       marginBottom: "2.5rem",
//       position: "relative",
//       overflow: "hidden",
//     }}>
//       {/* Glow accent */}
//       <div style={{
//         position: "absolute", top: "-40px", right: "-40px",
//         width: "200px", height: "200px", borderRadius: "50%",
//         background: `${T.violet}18`, pointerEvents: "none",
//       }} />

//       {/* Header row */}
//       <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.6rem", flexWrap: "wrap" }}>
//         <div style={{
//           display: "flex", alignItems: "center", gap: "0.5rem",
//         }}>
//           <span style={{
//             width: "6px", height: "6px", borderRadius: "50%",
//             background: T.cyan, display: "inline-block",
//             boxShadow: `0 0 8px ${T.cyan}`,
//           }} />
//           <h2 style={{ fontSize: "1rem", fontWeight: 700, color: T.cyan, margin: 0 }}>
//             Plain-Language Summary
//           </h2>
//         </div>
//         <span style={{
//           marginLeft: "auto",
//           fontSize: "0.65rem",
//           background: `${T.cyan}15`,
//           color: T.cyan,
//           padding: "0.2rem 0.65rem",
//           borderRadius: "999px",
//           fontWeight: 600,
//           border: `1px solid ${T.cyan}30`,
//           letterSpacing: "0.04em",
//         }}>FOR CONVENIENCE ONLY</span>
//       </div>
//       <p style={{ color: T.txtDim, fontSize: "0.78rem", marginBottom: "1.25rem", fontStyle: "italic" }}>
//         This summary does not replace the full Policy below, which governs in the event of any inconsistency.
//       </p>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "0.75rem" }}>
//         {points.map((p, i) => (
//           <div key={i} style={{
//             background: T.bg0,
//             borderRadius: "0.6rem",
//             padding: "0.9rem 1rem",
//             border: `1px solid ${T.border}`,
//             transition: "border-color 0.2s",
//           }}>
//             <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.3rem", alignItems: "center" }}>
//               <span style={{ fontSize: "0.95rem" }}>{p.icon}</span>
//               <span style={{
//                 background: `linear-gradient(90deg, ${T.cyan}, ${T.violet})`,
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 fontWeight: 700, fontSize: "0.78rem",
//               }}>{p.label}</span>
//             </div>
//             <p style={{ color: T.txtBody, fontSize: "0.8rem", lineHeight: "1.55", margin: 0 }}>{p.text}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Main Component ──────────────────────────────────────────────────────────
// export default function PrivacyPolicy() {
//   const [activeSection, setActiveSection] = useState(null);
//   const [tocOpen, setTocOpen] = useState(false);
//   const TOC = sections.map((s) => ({ id: s.id, title: s.title }));

//   const scrollTo = (id) => {
//     const el = document.getElementById(`section-${id}`);
//     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//     setActiveSection(id);
//     setTocOpen(false);
//   };

//   return (
//     <div style={{ minHeight: "100vh", background: T.bg0, color: T.txtOff, fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>

//       {/* ── Header ── */}
//       <header style={{
//         background: `linear-gradient(180deg, ${T.bg1} 0%, ${T.bg0} 100%)`,
//         borderBottom: `1px solid ${T.border}`,
//         padding: "3rem 1.5rem 2.25rem",
//         textAlign: "center",
//         position: "relative",
//         overflow: "hidden",
//       }}>
//         {/* Decorative glows */}
//         <div style={{
//           position: "absolute", top: "-60px", left: "50%", transform: "translateX(-50%)",
//           width: "500px", height: "250px", borderRadius: "50%",
//           background: `radial-gradient(ellipse, ${T.cyan}18 0%, transparent 70%)`,
//           pointerEvents: "none",
//         }} />
//         <div style={{
//           position: "absolute", top: "20px", right: "10%",
//           width: "200px", height: "200px", borderRadius: "50%",
//           background: `radial-gradient(ellipse, ${T.violet}12 0%, transparent 70%)`,
//           pointerEvents: "none",
//         }} />

//         <div style={{ maxWidth: "680px", margin: "0 auto", position: "relative" }}>
//           {/* Badge */}
//           <div style={{
//             display: "inline-flex", alignItems: "center", gap: "0.5rem",
//             background: `${T.cyan}12`,
//             border: `1px solid ${T.cyan}35`,
//             borderRadius: "999px",
//             padding: "0.3rem 1rem",
//             fontSize: "0.72rem",
//             color: T.cyan,
//             fontWeight: 600,
//             marginBottom: "1.25rem",
//             letterSpacing: "0.03em",
//           }}>
//             <span style={{
//               width: "5px", height: "5px", borderRadius: "50%",
//               background: T.cyan, boxShadow: `0 0 6px ${T.cyan}`,
//               display: "inline-block",
//             }} />
//             NextGen Innovations Ltd. — mwtoken.io
//           </div>

//           <h1 style={{
//             fontSize: "clamp(1.8rem, 5vw, 2.75rem)",
//             fontWeight: 800,
//             color: T.txtW,
//             margin: "0 0 0.5rem",
//             lineHeight: 1.15,
//             letterSpacing: "-0.02em",
//           }}>
//             Privacy{" "}
//             <span style={{
//               background: `linear-gradient(90deg, ${T.cyan}, ${T.violet})`,
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}>Policy</span>
//           </h1>

//           <p style={{ color: T.txtMuted, fontSize: "0.85rem", marginTop: "0.75rem" }}>
//             Effective Date:{" "}
//             <strong style={{ color: T.txtBody }}>September 3, 2026</strong>
//             &nbsp;&nbsp;·&nbsp;&nbsp;
//             Last Updated:{" "}
//             <strong style={{ color: T.txtBody }}>September 3, 2026</strong>
//           </p>

//           {/* Quick-action chips */}
//           <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.25rem" }}>
//             {[
//               { label: "Your GDPR Rights", sec: 12 },
//               { label: "Your CCPA Rights", sec: 13 },
//               { label: "Contact Us", sec: 20 },
//             ].map((chip) => (
//               <button key={chip.sec} onClick={() => scrollTo(chip.sec)} style={{
//                 background: `${T.violet}15`,
//                 border: `1px solid ${T.violet}40`,
//                 color: T.violet,
//                 borderRadius: "999px",
//                 padding: "0.3rem 0.9rem",
//                 fontSize: "0.75rem",
//                 fontWeight: 600,
//                 cursor: "pointer",
//                 transition: "background 0.15s",
//               }}>{chip.label}</button>
//             ))}
//           </div>
//         </div>
//       </header>

//       {/* ── Body ── */}
//       <div style={{ maxWidth: "960px", margin: "0 auto", padding: "2rem 1.25rem 4rem", display: "flex", gap: "2rem" }}>

//         {/* Sidebar TOC — desktop */}
//         <aside className="pp-toc-sidebar" style={{ width: "220px", flexShrink: 0, display: "none" }}>
//           <div style={{ position: "sticky", top: "1.5rem" }}>
//             <p style={{
//               color: T.txtDim, fontSize: "0.65rem", fontWeight: 700,
//               letterSpacing: "0.1em", marginBottom: "0.75rem",
//               textTransform: "uppercase",
//             }}>Contents</p>
//             <nav>
//               {TOC.map((item) => (
//                 <button key={item.id} onClick={() => scrollTo(item.id)} style={{
//                   display: "flex", alignItems: "flex-start", gap: "0.4rem",
//                   width: "100%", textAlign: "left",
//                   background: activeSection === item.id ? `${T.cyan}10` : "transparent",
//                   border: "none",
//                   borderLeft: `2px solid ${activeSection === item.id ? T.cyan : T.border}`,
//                   color: activeSection === item.id ? T.cyan : T.txtMuted,
//                   padding: "0.4rem 0.65rem",
//                   fontSize: "0.75rem",
//                   cursor: "pointer",
//                   lineHeight: "1.4",
//                   marginBottom: "0.05rem",
//                   transition: "all 0.15s",
//                 }}>
//                   <span style={{ color: activeSection === item.id ? T.cyan : T.blue, fontWeight: 700, flexShrink: 0 }}>
//                     {item.id}.
//                   </span>
//                   {item.title}
//                 </button>
//               ))}
//             </nav>
//           </div>
//         </aside>

//         {/* Main content */}
//         <main style={{ flex: 1, minWidth: 0 }}>

//           {/* Mobile TOC */}
//           <div style={{ marginBottom: "1.5rem" }}>
//             <button onClick={() => setTocOpen(!tocOpen)} style={{
//               background: T.bg2,
//               border: `1px solid ${T.border}`,
//               color: T.txtBody,
//               padding: "0.55rem 1rem",
//               borderRadius: "0.5rem",
//               cursor: "pointer",
//               fontSize: "0.825rem",
//               fontWeight: 600,
//               display: "flex",
//               alignItems: "center",
//               gap: "0.5rem",
//               width: "100%",
//             }}>
//               <span style={{ color: T.cyan }}>{tocOpen ? "▲" : "▼"}</span>
//               Table of Contents
//               <span style={{
//                 marginLeft: "auto", fontSize: "0.65rem",
//                 background: `${T.cyan}15`, color: T.cyan,
//                 padding: "0.15rem 0.5rem", borderRadius: "999px",
//               }}>21 sections</span>
//             </button>
//             {tocOpen && (
//               <div style={{
//                 marginTop: "0.4rem",
//                 background: T.bg2,
//                 border: `1px solid ${T.border}`,
//                 borderRadius: "0.6rem",
//                 padding: "0.5rem",
//                 maxHeight: "320px",
//                 overflowY: "auto",
//               }}>
//                 {TOC.map((item) => (
//                   <button key={item.id} onClick={() => scrollTo(item.id)} style={{
//                     display: "flex", gap: "0.5rem", alignItems: "flex-start",
//                     width: "100%", textAlign: "left",
//                     background: "transparent", border: "none",
//                     color: T.txtBody, padding: "0.4rem 0.6rem",
//                     fontSize: "0.8rem", cursor: "pointer", lineHeight: "1.4",
//                     borderRadius: "0.35rem",
//                   }}>
//                     <span style={{ color: T.cyan, fontWeight: 700, flexShrink: 0 }}>{item.id}.</span>
//                     {item.title}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Summary card */}
//           <PlainLanguageSummary />

//           {/* Divider */}
//           <div style={{
//             display: "flex", alignItems: "center", gap: "0.75rem",
//             marginBottom: "2rem",
//           }}>
//             <div style={{ flex: 1, height: "1px", background: T.border }} />
//             <span style={{
//               fontSize: "0.7rem", color: T.txtDim, fontWeight: 600,
//               letterSpacing: "0.06em", textTransform: "uppercase",
//             }}>Full Policy</span>
//             <div style={{ flex: 1, height: "1px", background: T.border }} />
//           </div>

//           {/* Sections */}
//           {sections.map((s) => <Section key={s.id} section={s} />)}

//           {/* Footer */}
//           <div style={{
//             marginTop: "2rem",
//             padding: "1.5rem",
//             background: T.bg2,
//             borderRadius: "1rem",
//             border: `1px solid ${T.border}`,
//             display: "flex",
//             flexWrap: "wrap",
//             alignItems: "center",
//             gap: "0.75rem",
//             justifyContent: "space-between",
//           }}>
//             <div>
//               <div style={{
//                 fontSize: "0.85rem", fontWeight: 700, color: T.txtW, marginBottom: "0.2rem",
//                 display: "flex", alignItems: "center", gap: "0.5rem",
//               }}>
//                 <span style={{
//                   width: "5px", height: "5px", borderRadius: "50%",
//                   background: T.cyan, boxShadow: `0 0 6px ${T.cyan}`,
//                   display: "inline-block",
//                 }} />
//                 NextGen Innovations Ltd.
//               </div>
//               <p style={{ color: T.txtDim, fontSize: "0.75rem", margin: 0 }}>
//                 © 2026 · All rights reserved
//               </p>
//             </div>
//             <a
//               href="https://mwtoken.io"
//               style={{
//                 display: "inline-flex", alignItems: "center", gap: "0.4rem",
//                 background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
//                 color: "#fff", fontSize: "0.78rem", fontWeight: 700,
//                 padding: "0.45rem 1rem", borderRadius: "999px",
//                 textDecoration: "none",
//                 boxShadow: `0 0 16px ${T.cyan}40`,
//               }}
//             >
//               mwtoken.io ↗
//             </a>
//           </div>
//         </main>
//       </div>

//       <style>{`
//         @media (min-width: 768px) {
//           .pp-toc-sidebar { display: block !important; }
//         }
//         @media (max-width: 767px) {
//           .pp-toc-sidebar { display: none !important; }
//         }
//       `}</style>
//     </div>
//   );
// }



import { useState, useEffect, useRef } from "react";

// ─── MW Token Brand Tokens — Light Theme ─────────────────────────────────────
const T = {
  bg0:       "#f8fafc",   // page bg (near white)
  bg1:       "#ffffff",   // header bg
  bg2:       "#f1f5f9",   // cards / panels
  bg3:       "#e8eef5",   // alt rows
  border:    "#e2e8f0",   // default border
  borderAcc: "#bae6fd",   // accent border
  cyan:      "#0891b2",   // primary accent (darker for light bg contrast)
  cyanLight: "#22d3ee",   // cyan light (decorative)
  violet:    "#7c3aed",   // secondary accent (darker for light bg)
  violetLt:  "#a855f7",   // violet light (decorative)
  blue:      "#2563eb",   // info / number
  pink:      "#db2777",   // premium
  txtW:      "#0f172a",   // headings (dark on light)
  txtOff:    "#1e293b",   // sub-headings
  txtBody:   "#475569",   // body
  txtMuted:  "#64748b",   // captions
  txtDim:    "#94a3b8",   // footnotes / dim
};

// ─── Data ────────────────────────────────────────────────────────────────────
const sections = [
  {
    id: 1, title: "Introduction",
    content: `NextGen is a blockchain-enabled SaaS ecosystem, and the MW Token is its associated BEP-20 utility digital asset, developed and operated by NextGen Innovations Ltd. This Privacy Policy explains what personal information we collect, why we collect it, how we use it, and the rights available to you under applicable data protection laws.

By accessing or using the Site, submitting information through our forms, downloading the whitepaper, or otherwise interacting with our Services, you acknowledge that you have read and understood this Policy.`,
  },
  {
    id: 2, title: "Definitions",
    table: {
      headers: ["Term", "Meaning"],
      rows: [
        ["Personal Information / Personal Data","Any information that identifies, relates to, or could reasonably be linked with a particular individual."],
        ["Processing","Any operation performed on personal data, including collection, storage, use, disclosure, or deletion."],
        ["Data Subject / User / You","An identified or identifiable natural person who visits the Site or uses the Services."],
        ["Controller","The entity that determines the purposes and means of processing — NextGen Innovations Ltd."],
        ["Service Provider / Processor","A third party engaged by us to process personal data strictly per our instructions."],
        ["NextGen","The blockchain-enabled SaaS ecosystem and project brand under which the Site and MW Token operate."],
        ["MW Token","The BEP-20 utility digital asset issued on the Binance Smart Chain in connection with the NextGen ecosystem."],
      ],
    },
  },
  {
    id: 3, title: "Scope of This Policy",
    content: `This Policy applies to personal information collected through your browsing activity on the Site, contact and newsletter forms, the whitepaper download flow, any wallet address you voluntarily submit, and correspondence you initiate via email or linked social channels.

This Policy does NOT apply to: information provided to third-party exchanges (e.g. WEEX) when purchasing MW Token; information collected by CoinMarketCap, X (Twitter), Telegram, or Discord; or public blockchain data. Transactions on the Binance Smart Chain are public, permanent, and outside our control once broadcast.`,
  },
  {
    id: 4, title: "Information We Collect",
    subsections: [
      {
        title: "4.1 — Information You Provide Directly",
        table: {
          headers: ["Category","Examples","Collected When","Why It's Needed"],
          rows: [
            ["Contact information","Full name, email, message content","You submit the contact form","To reply to your inquiry"],
            ["Subscription information","Email address, optionally name","You sign up for newsletter","To deliver updates you requested"],
            ["Whitepaper access","Email address","You request the whitepaper","To deliver the document and follow up"],
            ["Blockchain identifiers","Public wallet address","You provide it in a form or email","To assist with a wallet-related inquiry"],
            ["Correspondence","Any information in messages you send","You email or message us","To understand and respond to you"],
          ],
        },
      },
      {
        title: "4.2 — Information Collected Automatically",
        content: "Device and connection data (IP address, browser type, OS), usage data (pages viewed, navigation paths), approximate location derived from IP (city/region-level only), and server log data. This is typically collected in aggregate or pseudonymized form and is not used to identify you personally.",
      },
      {
        title: "4.3 — Information from Third Parties",
        content: "We do not purchase personal data from data brokers. If you arrive from a third-party platform (X, Telegram, etc.), that platform may share limited referral data (such as the referring URL) with our analytics tools. We do not receive your account credentials or private messages from those platforms.",
      },
      {
        title: "4.4 — Sensitive Information",
        content: "We do not intentionally collect sensitive personal information such as government IDs, financial account credentials, biometric data, health information, or precise geolocation. Please do not submit such information through our Site.",
      },
    ],
  },
  {
    id: 5, title: "How We Use Your Information",
    bullets: [
      "Responding to inquiries submitted via the contact form.",
      "Sending newsletters, project updates, and the whitepaper where you have consented.",
      "Operating and maintaining the Site's technical functionality.",
      "Analytics and improvement — understanding how visitors interact with the Site.",
      "Security and fraud prevention — detecting unauthorized access or abuse.",
      "Legal compliance — complying with applicable laws, subpoenas, or governmental requests.",
      "Business communications — notifying you of material changes to this Policy or the Services.",
    ],
    footnote: "We do not use your information for automated profiling with significant effects, and we do not sell your personal information.",
  },
  {
    id: 6, title: "Legal Basis for Processing (GDPR)",
    bullets: [
      "Consent (Art. 6(1)(a)) — for newsletter subscriptions and marketing. You may withdraw consent at any time.",
      "Legitimate interests (Art. 6(1)(f)) — for analytics, security monitoring, and Service improvement.",
      "Performance of a request (Art. 6(1)(b)) — for responding to inquiries you submit.",
      "Legal obligation (Art. 6(1)(c)) — where we must retain or disclose information to comply with law.",
    ],
  },
  {
    id: 7, title: "How We Disclose and Share Information",
    bullets: [
      "Service providers and processors: vendors for hosting, email delivery, and analytics, bound by data processing agreements.",
      "Legal and regulatory disclosures: where required by law, court order, or to protect rights and safety.",
      "Corporate transactions: in a merger or acquisition, subject to confidentiality protections.",
      "With your consent: for any other purpose disclosed to you at collection.",
    ],
    footnote: "We do not sell personal information, and do not share it with exchanges or wallet providers unless you independently interact with those services.",
  },
  {
    id: 8, title: "Cookies and Tracking Technologies",
    content: "Cookies are small text files placed on your device. We may also use web beacons, pixels, and local storage.",
    table: {
      headers: ["Category","Purpose","Example"],
      rows: [
        ["Strictly necessary","Required for core Site functionality (security, load balancing)","Session identifiers"],
        ["Functional","Remember your preferences and settings","Language preference"],
        ["Analytics/performance","Understand Site usage and improve performance","Page-view and traffic analytics"],
      ],
    },
    footnote: "You can control or disable cookies through your browser settings. Disabling certain cookies may impact Site functionality.",
  },
  {
    id: 9, title: "Data Retention",
    bullets: [
      "Contact form submissions: retained to address your inquiry, then for a limited record-keeping period.",
      "Newsletter subscriptions: retained until you unsubscribe or request deletion.",
      "Analytics data: retained in aggregated or pseudonymized form per our analytics provider's standard settings.",
    ],
    footnote: "When no longer necessary, we securely delete, anonymize, or aggregate personal information.",
  },
  {
    id: 10, title: "Data Security",
    content: "We implement administrative, technical, and organizational safeguards including encryption in transit (TLS/HTTPS), access controls, and vendor security assessments. However, no electronic transmission or storage is completely secure, and any transmission is at your own risk.",
  },
  {
    id: 11, title: "International Data Transfers",
    content: "NextGen Innovations and its service providers may process data in countries other than your residence. For transfers from the EEA, UK, or Switzerland to countries without adequate protection, we use European Commission Standard Contractual Clauses or another recognized transfer mechanism.",
  },
  {
    id: 12, title: "Your Privacy Rights (GDPR — EEA / UK / Switzerland)",
    table: {
      headers: ["Right","Description"],
      rows: [
        ["Right of access","Request confirmation of whether we process your data, and obtain a copy."],
        ["Right to rectification","Request correction of inaccurate or incomplete data."],
        ["Right to erasure","Request deletion of your data, subject to certain legal exceptions."],
        ["Right to restrict processing","Request that we limit how we use your data in certain circumstances."],
        ["Right to data portability","Request your data in a structured, machine-readable format."],
        ["Right to object","Object to processing based on legitimate interests, including direct marketing."],
        ["Right to withdraw consent","Withdraw consent at any time, without affecting prior lawful processing."],
        ["Right to lodge a complaint","File a complaint with your local supervisory authority."],
      ],
    },
    footnote: "We will respond to verified requests within one month as required by GDPR.",
  },
  {
    id: 13, title: "Your Privacy Rights (CCPA/CPRA — California)",
    bullets: [
      "Right to know: categories and specific pieces of personal information we have collected.",
      "Right to delete: request deletion of personal information we've collected from you.",
      "Right to correct: request correction of inaccurate personal information.",
      "Right to opt out of sale or sharing: we do not sell or share personal information.",
      "Right to limit use of sensitive personal information: we do not knowingly collect sensitive data.",
      "Right to non-discrimination: we will not discriminate against you for exercising these rights.",
    ],
  },
  {
    id: 14, title: "Other Jurisdictions",
    content: "We recognize evolving global data protection frameworks including UK GDPR, Brazil's LGPD, Canada's PIPEDA, and Asia-Pacific privacy regimes. If you reside in a jurisdiction not explicitly addressed above, we will endeavor to honor comparable rights. Please contact us for jurisdiction-specific inquiries.",
  },
  {
    id: 15, title: "Third-Party Links and Services",
    table: {
      headers: ["Platform","Purpose","Privacy Policy Applies"],
      rows: [
        ["Cryptocurrency exchanges (e.g. WEEX)","Where you purchase MW Token; handles KYC and payments","The exchange's own policy"],
        ["CoinMarketCap","Displays live market data for MW Token","CoinMarketCap's own policy"],
        ["X (Twitter), Telegram, Discord","Social/community channels for project updates","The respective platform's own policy"],
      ],
    },
    footnote: "Once you leave mwtoken.io, this Privacy Policy no longer applies. We are not responsible for third-party privacy practices.",
  },
  {
    id: 16, title: "Children's Privacy",
    content: "The Site is intended for individuals 18 years of age or older. We do not knowingly collect personal information from children under 18. If you believe we may have collected information from a minor, please contact us immediately.",
  },
  {
    id: 17, title: "No Financial, Investment, or Legal Advice",
    content: "Nothing in this Privacy Policy or on the Site constitutes financial, investment, legal, or tax advice. MW Token is a utility-driven digital asset and does not represent equity, ownership, governance rights, or a financial entitlement in NextGen Innovations Ltd. Consult independent professional advisors before engaging with any digital asset.",
  },
  {
    id: 18, title: "Automated Decision-Making",
    content: "We do not use your personal information to make decisions based solely on automated processing that would produce legal effects or similarly significantly affect you.",
  },
  {
    id: 19, title: "Changes to This Privacy Policy",
    content: "We may revise this Policy periodically to reflect changes in our data practices, technology, or legal requirements. When we make material changes, we will update the 'Last Updated' date and, where appropriate, provide additional notice on the Site. Your continued use of the Site after changes constitutes acceptance of the revised Policy.",
  },
  {
    id: 20, title: "How to Contact Us",
    content: `For questions, concerns, or to exercise any of your rights:

NextGen Innovations Ltd.
Attn: Privacy Inquiries
Website: https://mwtoken.io

We will respond within a timeframe consistent with applicable law.`,
  },
  {
    id: 21, title: "Complaints and Regulatory Authorities",
    content: "If you are in the EEA, UK, or Switzerland and believe we have not adequately addressed your concerns, you have the right to lodge a complaint with your local data protection supervisory authority. California residents may also contact the California Attorney General's office or the California Privacy Protection Agency.",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function TableComponent({ headers, rows }) {
  return (
    <div style={{ overflowX: "auto", marginTop: "1rem" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", lineHeight: "1.6" }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{
                textAlign: "left",
                padding: "0.65rem 1rem",
                background: `linear-gradient(90deg, ${T.cyan}12, ${T.violet}10)`,
                color: T.cyan,
                fontWeight: 700,
                fontSize: "0.75rem",
                letterSpacing: "0.04em",
                borderBottom: `2px solid ${T.cyan}40`,
                borderTop: `1px solid ${T.border}`,
                whiteSpace: "nowrap",
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{
              background: ri % 2 === 0 ? "#ffffff" : T.bg2,
              transition: "background 0.15s",
            }}>
              {row.map((cell, ci) => (
                <td key={ci} style={{
                  padding: "0.65rem 1rem",
                  color: ci === 0 ? T.txtOff : T.txtBody,
                  fontWeight: ci === 0 ? 600 : 400,
                  borderBottom: `1px solid ${T.border}`,
                  verticalAlign: "top",
                }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ section, registerRef }) {
  return (
    <div
      id={`section-${section.id}`}
      ref={(el) => registerRef(section.id, el)}
      style={{
        marginBottom: "2.5rem",
        scrollMarginTop: "1.5rem",
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: `1px solid ${T.border}`,
        padding: "1.5rem 1.75rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* Section heading */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
        <span style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: "2rem", height: "2rem", borderRadius: "50%", flexShrink: 0,
          background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
          color: "#fff", fontSize: "0.72rem", fontWeight: 700,
          boxShadow: `0 2px 8px ${T.cyan}40`,
        }}>{section.id}</span>
        <h2 style={{
          fontSize: "1.05rem", fontWeight: 700, color: T.txtW, margin: 0,
          flex: 1, paddingBottom: "0.5rem",
          borderBottom: `1px solid ${T.border}`,
        }}>{section.title}</h2>
      </div>

      {section.content && (
        <p style={{ color: T.txtBody, lineHeight: "1.8", whiteSpace: "pre-line", marginBottom: "0.75rem" }}>
          {section.content}
        </p>
      )}

      {section.table && <TableComponent {...section.table} />}

      {section.bullets && (
        <ul style={{ margin: "0.5rem 0 0", paddingLeft: 0, listStyle: "none" }}>
          {section.bullets.map((b, i) => (
            <li key={i} style={{
              display: "flex", gap: "0.65rem", alignItems: "flex-start",
              color: T.txtBody, lineHeight: "1.75", marginBottom: "0.5rem",
            }}>
              <span style={{
                marginTop: "0.52rem", width: "6px", height: "6px", borderRadius: "50%",
                background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
                flexShrink: 0,
              }} />
              {b}
            </li>
          ))}
        </ul>
      )}

      {section.footnote && (
        <div style={{
          marginTop: "1rem",
          color: T.txtMuted,
          fontSize: "0.82rem",
          fontStyle: "italic",
          lineHeight: "1.65",
          borderLeft: `3px solid ${T.cyan}`,
          background: `${T.cyan}08`,
          borderRadius: "0 0.4rem 0.4rem 0",
          padding: "0.65rem 1rem",
        }}>{section.footnote}</div>
      )}

      {section.subsections && section.subsections.map((sub, i) => (
        <div key={i} style={{
          marginTop: "1.5rem",
          paddingLeft: "1rem",
          borderLeft: `2px solid ${T.cyan}30`,
        }}>
          <h3 style={{
            fontSize: "0.85rem", fontWeight: 700,
            color: T.cyan,
            marginBottom: "0.6rem", letterSpacing: "0.01em",
          }}>{sub.title}</h3>
          {sub.content && (
            <p style={{ color: T.txtBody, lineHeight: "1.75", margin: 0 }}>{sub.content}</p>
          )}
          {sub.table && <TableComponent {...sub.table} />}
        </div>
      ))}
    </div>
  );
}

function PlainLanguageSummary() {
  const points = [
    { icon: "🏢", label: "Who we are",       text: "NextGen is operated by NextGen Innovations Ltd." },
    { icon: "📋", label: "What we collect",   text: "Your name and email if you contact us, subscribe, or download the whitepaper — plus standard technical data automatically." },
    { icon: "🚫", label: "What we don't",     text: "No ID documents, no KYC on the Site, no sensitive financial or health data." },
    { icon: "🎯", label: "Why we collect",    text: "To answer questions, send updates you've requested, keep the Site secure, and understand how it's used." },
    { icon: "💰", label: "Do we sell data?",  text: "No. We never sell your personal information or share it with exchanges or wallet providers." },
    { icon: "⚙️", label: "Your control",      text: "Unsubscribe anytime, request your data, ask for corrections or deletion, and object to certain uses." },
    { icon: "🔗", label: "Third parties",     text: "Links to WEEX, CoinMarketCap, X, Telegram, and Discord take you off our Site under their own privacy rules." },
    { icon: "⛓️", label: "Blockchain data",   text: "Once a transaction is on the Binance Smart Chain, it's public and permanent — no one can delete or alter it." },
  ];

  return (
    <div style={{
      background: `linear-gradient(135deg, #f0f9ff 0%, #faf5ff 100%)`,
      border: `1px solid ${T.cyan}30`,
      borderRadius: "1rem",
      padding: "1.75rem",
      marginBottom: "2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative top-right circle */}
      <div style={{
        position: "absolute", top: "-30px", right: "-30px",
        width: "160px", height: "160px", borderRadius: "50%",
        background: `${T.violet}10`, pointerEvents: "none",
      }} />

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{
            width: "7px", height: "7px", borderRadius: "50%",
            background: T.cyan, display: "inline-block",
            boxShadow: `0 0 6px ${T.cyan}80`,
          }} />
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: T.cyan, margin: 0 }}>
            Plain-Language Summary
          </h2>
        </div>
        <span style={{
          marginLeft: "auto",
          fontSize: "0.65rem",
          background: `${T.cyan}15`,
          color: T.cyan,
          padding: "0.2rem 0.65rem",
          borderRadius: "999px",
          fontWeight: 700,
          border: `1px solid ${T.cyan}35`,
          letterSpacing: "0.04em",
        }}>FOR CONVENIENCE ONLY</span>
      </div>
      <p style={{ color: T.txtMuted, fontSize: "0.78rem", marginBottom: "1.25rem", fontStyle: "italic" }}>
        This summary does not replace the full Policy below, which governs in the event of any inconsistency.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.7rem" }}>
        {points.map((p, i) => (
          <div key={i} style={{
            background: "#ffffff",
            borderRadius: "0.6rem",
            padding: "0.9rem 1rem",
            border: `1px solid ${T.border}`,
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.3rem", alignItems: "center" }}>
              <span style={{ fontSize: "0.95rem" }}>{p.icon}</span>
              <span style={{
                background: `linear-gradient(90deg, ${T.cyan}, ${T.violet})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 700, fontSize: "0.78rem",
              }}>{p.label}</span>
            </div>
            <p style={{ color: T.txtBody, fontSize: "0.8rem", lineHeight: "1.55", margin: 0 }}>{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Reading-rail Table of Contents (desktop sidebar) ────────────────────────
// A vertical progress rail replaces the old plain numbered list: a single line
// runs the length of the nav, filled cyan→violet up to wherever the reader
// currently is, with a dot per section. Only the active title is shown in
// full weight; everything else recedes so the eye finds "where am I" at a glance.
function ReadingRail({ items, activeId, readIds, onSelect }) {
  return (
    <nav aria-label="Table of contents" style={{ position: "relative" }}>
      {/* the rail line */}
      <div style={{
        position: "absolute", left: "9px", top: "6px", bottom: "6px",
        width: "2px",
        background: T.border,
        borderRadius: "2px",
      }} />
      <div style={{
        position: "absolute", left: "9px", top: "6px",
        width: "2px",
        height: `${(Math.max(readIds.size - 1, 0) / (items.length - 1)) * 100}%`,
        background: `linear-gradient(180deg, ${T.cyan}, ${T.violet})`,
        borderRadius: "2px",
        transition: "height 0.25s ease",
      }} />

      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          const isRead = readIds.has(item.id);
          return (
            <li key={item.id} style={{ position: "relative" }}>
              <button
                onClick={() => onSelect(item.id)}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.7rem",
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "0.42rem 0.4rem 0.42rem 0",
                  borderRadius: "0.4rem",
                }}
              >
                {/* dot on the rail */}
                <span style={{
                  flexShrink: 0,
                  width: "20px", height: "20px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginTop: "0.05rem",
                }}>
                  <span style={{
                    width: isActive ? "10px" : "8px",
                    height: isActive ? "10px" : "8px",
                    borderRadius: "50%",
                    background: isActive
                      ? `linear-gradient(135deg, ${T.cyan}, ${T.violet})`
                      : isRead ? T.cyan : "#ffffff",
                    border: isActive ? "none" : `2px solid ${isRead ? T.cyan : T.border}`,
                    boxShadow: isActive ? `0 0 0 4px ${T.cyan}1c` : "none",
                    transition: "all 0.2s ease",
                  }} />
                </span>

                <span style={{
                  fontSize: isActive ? "0.82rem" : "0.79rem",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? T.txtW : isRead ? T.txtBody : T.txtDim,
                  lineHeight: "1.35",
                  paddingTop: "0.06rem",
                  transition: "color 0.2s ease",
                }}>
                  {item.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(1);
  const [readIds, setReadIds] = useState(() => new Set([1]));
  const [tocOpen, setTocOpen] = useState(false);
  const TOC = sections.map((s) => ({ id: s.id, title: s.title }));
  const sectionRefs = useRef({});

  const registerRef = (id, el) => {
    if (el) sectionRefs.current[id] = el;
  };

  // Scroll-spy: keeps the rail in sync with what's actually on screen,
  // not just the last item clicked.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = Number(entry.target.id.replace("section-", ""));
          if (entry.isIntersecting) {
            setActiveSection(id);
            setReadIds((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            });
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setTocOpen(false);
  };

  const currentIndex = TOC.findIndex((t) => t.id === activeSection) + 1;

  return (
    <div style={{
      minHeight: "100vh",
      background: T.bg0,
      color: T.txtOff,
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    }}>

      {/* ── Header ── */}
      <header style={{
        background: "#ffffff",
        borderBottom: `1px solid ${T.border}`,
        padding: "3rem 1.5rem 2.25rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Subtle gradient blob top */}
        <div style={{
          position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
          width: "600px", height: "280px", borderRadius: "50%",
          background: `radial-gradient(ellipse, ${T.cyan}14 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "0", right: "5%",
          width: "220px", height: "220px", borderRadius: "50%",
          background: `radial-gradient(ellipse, ${T.violet}08 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "680px", margin: "0 auto", position: "relative" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: `${T.cyan}10`,
            border: `1px solid ${T.cyan}35`,
            borderRadius: "999px",
            padding: "0.3rem 1rem",
            fontSize: "0.72rem",
            color: T.cyan,
            fontWeight: 700,
            marginBottom: "1.25rem",
            letterSpacing: "0.03em",
          }}>
            <span style={{
              width: "5px", height: "5px", borderRadius: "50%",
              background: T.cyan, boxShadow: `0 0 6px ${T.cyan}`,
              display: "inline-block",
            }} />
            NextGen Innovations Ltd. — mwtoken.io
          </div>

          <h1 style={{
            fontSize: "clamp(1.8rem, 5vw, 2.75rem)",
            fontWeight: 800,
            color: T.txtW,
            margin: "0 0 0.5rem",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}>
            Privacy{" "}
            <span style={{
              background: `linear-gradient(90deg, ${T.cyan}, ${T.violet})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Policy</span>
          </h1>

          <p style={{ color: T.txtMuted, fontSize: "0.85rem", marginTop: "0.75rem" }}>
            Effective Date:{" "}
            <strong style={{ color: T.txtBody }}>September 3, 2026</strong>
            &nbsp;&nbsp;·&nbsp;&nbsp;
            Last Updated:{" "}
            <strong style={{ color: T.txtBody }}>September 3, 2026</strong>
          </p>

          {/* Quick-action chips */}
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.25rem" }}>
            {[
              { label: "Your GDPR Rights", sec: 12 },
              { label: "Your CCPA Rights", sec: 13 },
              { label: "Contact Us", sec: 20 },
            ].map((chip) => (
              <button key={chip.sec} onClick={() => scrollTo(chip.sec)} style={{
                background: `${T.violet}10`,
                border: `1px solid ${T.violet}40`,
                color: T.violet,
                borderRadius: "999px",
                padding: "0.35rem 1rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s",
              }}>{chip.label}</button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div style={{ maxWidth: "980px", margin: "0 auto", padding: "2rem 1.25rem 4rem", display: "flex", gap: "2rem" }}>

        {/* Sidebar TOC — desktop */}
        <aside className="pp-toc-sidebar" style={{ width: "236px", flexShrink: 0, display: "none" }}>
          <div style={{ position: "sticky", top: "1.5rem" }}>
            <div style={{
              display: "flex", alignItems: "baseline", justifyContent: "space-between",
              marginBottom: "1rem", paddingBottom: "0.75rem",
              borderBottom: `1px solid ${T.border}`,
            }}>
              <p style={{
                color: T.txtW, fontSize: "0.78rem", fontWeight: 700,
                margin: 0, letterSpacing: "0.01em",
              }}>Contents</p>
              <span style={{
                fontSize: "0.7rem", fontWeight: 600, color: T.txtDim,
                fontVariantNumeric: "tabular-nums",
              }}>{currentIndex} / {TOC.length}</span>
            </div>
            <ReadingRail
              items={TOC}
              activeId={activeSection}
              readIds={readIds}
              onSelect={scrollTo}
            />
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, minWidth: 0 }}>

          {/* Mobile TOC */}
          <div style={{ marginBottom: "1.5rem" }}>
            <button onClick={() => setTocOpen(!tocOpen)} style={{
              background: "#ffffff",
              border: `1px solid ${T.border}`,
              color: T.txtBody,
              padding: "0.6rem 1rem",
              borderRadius: "0.6rem",
              cursor: "pointer",
              fontSize: "0.825rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              width: "100%",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <span style={{
                width: "22px", height: "22px", borderRadius: "50%",
                background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
                color: "#fff", fontSize: "0.68rem", fontWeight: 700,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>{activeSection}</span>
              <span style={{ flex: 1, textAlign: "left", color: T.txtW }}>
                {sections.find((s) => s.id === activeSection)?.title}
              </span>
              <span style={{
                fontSize: "0.65rem", color: T.txtDim, fontWeight: 700,
              }}>{currentIndex}/{TOC.length}</span>
              <span style={{
                color: T.cyan, fontSize: "0.7rem",
                transform: tocOpen ? "rotate(180deg)" : "none",
                transition: "transform 0.15s",
              }}>▾</span>
            </button>
            {tocOpen && (
              <div style={{
                marginTop: "0.5rem",
                background: "#ffffff",
                border: `1px solid ${T.border}`,
                borderRadius: "0.75rem",
                padding: "0.85rem 0.9rem",
                maxHeight: "340px",
                overflowY: "auto",
                boxShadow: "0 8px 20px rgba(15,23,42,0.08)",
              }}>
                <ReadingRail
                  items={TOC}
                  activeId={activeSection}
                  readIds={readIds}
                  onSelect={scrollTo}
                />
              </div>
            )}
          </div>

          {/* Summary */}
          <PlainLanguageSummary />

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.75rem" }}>
            <div style={{ flex: 1, height: "1px", background: T.border }} />
            <span style={{
              fontSize: "0.68rem", color: T.txtMuted, fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
            }}>Full Policy</span>
            <div style={{ flex: 1, height: "1px", background: T.border }} />
          </div>

          {/* Sections */}
          {sections.map((s) => <Section key={s.id} section={s} registerRef={registerRef} />)}

          {/* Footer card */}
          <div style={{
            marginTop: "1.5rem",
            padding: "1.5rem",
            background: "#ffffff",
            borderRadius: "1rem",
            border: `1px solid ${T.border}`,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.75rem",
            justifyContent: "space-between",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
          }}>
            <div>
              <div style={{
                fontSize: "0.875rem", fontWeight: 700, color: T.txtW,
                marginBottom: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem",
              }}>
                <span style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: T.cyan, display: "inline-block",
                }} />
                NextGen Innovations Ltd.
              </div>
              <p style={{ color: T.txtMuted, fontSize: "0.75rem", margin: 0 }}>
                © 2026 · All rights reserved
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <a href="/registration" style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                background: "#ffffff",
                border: `1px solid ${T.violet}40`,
                color: T.violet, fontSize: "0.78rem", fontWeight: 700,
                padding: "0.5rem 1.1rem", borderRadius: "999px",
                textDecoration: "none",
              }}>
                Register ↗
              </a>
              <a href="https://mwtoken.live" style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                background: `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
                color: "#fff", fontSize: "0.78rem", fontWeight: 700,
                padding: "0.5rem 1.1rem", borderRadius: "999px",
                textDecoration: "none",
                boxShadow: `0 4px 14px ${T.cyan}40`,
              }}>
                https://mwtoken.live ↗
              </a>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .pp-toc-sidebar { display: block !important; }
        }
        @media (max-width: 767px) {
          .pp-toc-sidebar { display: none !important; }
        }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  );
}