// import { HiOutlineDocumentDownload } from "react-icons/hi";
// import SectionHeading from "../../components/common/SectionHeading";
// import Reveal from "../../components/common/Reveal";
// import FolderCard from "../../components/common/FolderCard";
// import Button from "../../components/common/Button";
// import BackgroundFX from "../../components/common/BackgroundFX";

// const details = [
//   { label: "Token Name", value: "Miracle World" },
//   { label: "Ticker", value: "MW" },
//   { label: "Blockchain", value: "Binance Smart Chain (BEP-20)" },
//   { label: "Total Supply", value: "27,000,000 MW" },
//   { label: "Token Type", value: "Pure Utility Token" },
// ];

// const notList = [
//   "Does not represent ownership or equity",
//   "Does not provide governance rights",
//   "Does not offer financial entitlement",
//   "Pure utility digital asset for transactions",
// ];

// export default function TokenEcosystem() {
//   return (
//     <section id="token" className="relative py-28 bg-dual-grid overflow-hidden">
//       <BackgroundFX variant="dense" />
//       <div className="max-w-8xl mx-auto px-6 md:px-10 relative z-10">
//         <SectionHeading
//           eyebrow="MW Utility Token"
//           title="Where SaaS Meets"
//           highlight="Structured Web3 Utility"
//           description="MW is a purpose-built utility token embedded in the Miracle ecosystem — designed to reward loyal usage and strengthen sustainability, not speculation."
//         />

//         <div className="grid lg:grid-cols-5 gap-6">
//           <Reveal direction="left" className="lg:col-span-3">
//             <FolderCard 
//               bgImage="/images/philosophy.webp" 
//               className="h-full"
//             >
//               <h3 className="font-heading text-xl font-semibold mb-6">MW Token Overview</h3>
//               <div className="grid sm:grid-cols-2 gap-5 flex-1">
//                 {details.map((d) => (
//                   <div key={d.label} className="border-b border-border-subtle pb-3">
//                     <p className="text-xs uppercase tracking-wider text-muted mb-1">{d.label}</p>
//                     <p className="font-semibold text-ink">{d.value}</p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-8 flex flex-wrap gap-4 relative z-10">
//                 <Button as="a" href="#" variant="primary">
//                   <HiOutlineDocumentDownload /> Download Whitepaper
//                 </Button>
//                 <Button as="a" href="#" variant="outline">
//                   View on CoinMarketCap
//                 </Button>
//               </div>
//             </FolderCard>
//           </Reveal>

//           <Reveal direction="right" className="lg:col-span-2">
//             <FolderCard 
//               bgImage="/images/mission.webp" 
//               className="h-full"
//             >
//               <h3 className="font-heading text-xl font-semibold mb-4">
//                 Functional, Not Financial
//               </h3>
//               <ul className="space-y-3 flex-1">
//                 {notList.map((n) => (
//                   <li key={n} className="flex items-start gap-3 text-sm text-ink/85">
//                     <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-br from-primary to-accent shrink-0" />
//                     {n}
//                   </li>
//                 ))}
//               </ul>
//               <div className="mt-6 pt-4 border-t border-border-subtle relative z-10">
//                 <p className="text-3xl font-bold text-gradient font-heading">25%</p>
//                 <p className="text-muted text-sm mt-1">Instant subscription discount when paying with MW</p>
//               </div>
//             </FolderCard>
//           </Reveal>
//         </div>
//       </div>
//     </section>
//   );
// }




import { HiOutlineDocumentDownload } from "react-icons/hi";
import SectionHeading from "../../components/common/SectionHeading";
import Reveal from "../../components/common/Reveal";
import FolderCard from "../../components/common/FolderCard";
import Button from "../../components/common/Button";
import BackgroundFX from "../../components/common/BackgroundFX";

const details = [
  { label: "Token Name", value: "NextGen" },
  { label: "Ticker", value: "MW" },
  { label: "Blockchain", value: "Binance Smart Chain (BEP-20)" },
  { label: "Total Supply", value: "27,000,000 MW" },
  { label: "Token Type", value: "Utility Token" },
];

const notList = [
  "Does not represent ownership or equity",
  "Does not provide governance rights",
  "Does not offer financial entitlement",
  "Built purely for in-ecosystem utility",
];

export default function TokenEcosystem() {
  return (
    <section id="token" className="relative py-28 bg-dual-grid overflow-hidden">
      <BackgroundFX variant="dense" />
      <div className="max-w-8xl mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading
          eyebrow="MW Utility Token"
          title="Where SaaS Meets"
          highlight="Structured Web3 Utility"
          description="MW is a purpose-built utility token designed exclusively for functional use within the NextGen ecosystem, with future enterprise-level expansion — built for real usage, not speculation."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          <Reveal direction="left" className="lg:col-span-3">
            <FolderCard 
              bgImage="/images/philosophy.webp" 
              className="h-full"
            >
              <h3 className="font-heading text-xl font-semibold mb-6">MW Token Overview</h3>
              <div className="grid sm:grid-cols-2 gap-5 flex-1">
                {details.map((d) => (
                  <div key={d.label} className="border-b border-border-subtle pb-3">
                    <p className="text-xs uppercase tracking-wider text-muted mb-1">{d.label}</p>
                    <p className="font-semibold text-ink">{d.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4 relative z-10">
                <Button as="a" href="#" variant="primary">
                  <HiOutlineDocumentDownload /> Download Whitepaper
                </Button>
                <Button as="a" href="#" variant="outline">
                  View Token Details
                </Button>
              </div>
            </FolderCard>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-2">
            <FolderCard 
              bgImage="/images/mission.webp" 
              className="h-full"
            >
              <h3 className="font-heading text-xl font-semibold mb-4">
                Functional, Not Financial
              </h3>
              <ul className="space-y-3 flex-1">
                {notList.map((n) => (
                  <li key={n} className="flex items-start gap-3 text-sm text-ink/85">
                    <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-br from-primary to-accent shrink-0" />
                    {n}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-border-subtle relative z-10">
                <p className="text-3xl font-bold text-gradient font-heading">25%</p>
                <p className="text-muted text-sm mt-1">Instant subscription discount when paying with MW</p>
              </div>
            </FolderCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}