// import { useEffect, useState } from "react";

// export default function BoosterTimer({ activationDate, days }) {
//   const [timeRemaining, setTimeRemaining] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     if (!activationDate) return;

//     const startDate = new Date(activationDate).getTime();
//     const duration = days * 24 * 60 * 60 * 1000; // days → ms
//     const endDate = startDate + duration;

//     const updateTime = () => {
//       const now = new Date().getTime();
//       const diff = endDate - now;

//       if (diff <= 0) {
//         setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
//         return;
//       }

//       setTimeRemaining({
//         days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((diff % (1000 * 60)) / 1000),
//       });
//     };

//     const interval = setInterval(updateTime, 1000);
//     updateTime(); // run immediately
//     return () => clearInterval(interval);
//   }, [activationDate, days]);

//   return (
//     <div className="inline-flex items-right space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-[var(--color-ink)] rounded-md shadow-md px-3 py-5 text-xs font-semibold">
//       {[
//         { value: timeRemaining.days, label: "D" },
//         { value: timeRemaining.hours, label: "H" },
//         { value: timeRemaining.minutes, label: "M" },
//         { value: timeRemaining.seconds, label: "S" },
//       ].map((item, i) => (
//         <div key={i} className="flex items-center space-x-1">
//           <span>{item.value}</span>
//           <span className="uppercase">{item.label}</span>
//         </div>
//       ))}
//     </div>
//   );
// }
// import { useEffect, useState } from "react";

// export default function BoosterTimer({ activationDate, days }) {
//   const [timeRemaining, setTimeRemaining] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     if (!activationDate) return;

//     const startDate = new Date(activationDate).getTime();
//     const duration = days * 24 * 60 * 60 * 1000; // convert days to milliseconds
//     const endDate = startDate + duration;

//     const updateTime = () => {
//       const now = new Date().getTime();
//       const diff = endDate - now;

//       if (diff <= 0) {
//         setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
//         return;
//       }

//       setTimeRemaining({
//         days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((diff % (1000 * 60)) / 1000),
//       });
//     };

//     const interval = setInterval(updateTime, 1000);
//     updateTime(); // initial run
//     return () => clearInterval(interval);
//   }, [activationDate, days]);

//   return (
//     <div className="inline-flex items-right space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-[var(--color-ink)] rounded-md shadow-md px-3 py-5 text-xs font-semibold">
//       {[
//         { value: timeRemaining.days, label: "D" },
//         { value: timeRemaining.hours, label: "H" },
//         { value: timeRemaining.minutes, label: "M" },
//         { value: timeRemaining.seconds, label: "S" },
//       ].map((item, i) => (
//         <div key={i} className="flex items-center space-x-1">
//           <span>{item.value}</span>
//           <span className="uppercase">{item.label}</span>
//         </div>
//       ))}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";

// export default function BoosterTimer({ activationDate, days }) {
//   const [timeRemaining, setTimeRemaining] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });
//   const [expired, setExpired] = useState(false);

//   useEffect(() => {
//     if (!activationDate) return;

//     const startDate = new Date(activationDate).getTime();
//     const duration = days * 24 * 60 * 60 * 1000; // days → ms
//     const endDate = startDate + duration;

//     const updateTime = () => {
//       const now = new Date().getTime();
//       const diff = endDate - now;

//       if (diff <= 0) {
//         setExpired(true);
//         setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
//         return;
//       }

//       setExpired(false);
//       setTimeRemaining({
//         days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((diff % (1000 * 60)) / 1000),
//       });
//     };

//     const interval = setInterval(updateTime, 1000);
//     updateTime(); // run immediately
//     return () => clearInterval(interval);
//   }, [activationDate, days]);

//   if (expired) {
//     return (
//       <div className="px-3 py-2 bg-gradient-to-r from-red-600 to-red-700 text-[var(--color-ink)] rounded-lg shadow-md text-xs font-semibold border border-[var(--color-error)]">
//         ⚡ Expired
//       </div>
//     );
//   }

//   return (
//     <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-gray-900 to-gray-800 
//       rounded-lg px-2 py-2 shadow-md border border-[#00f5c3]/30 
//       transition-all duration-300 hover:shadow-lg hover:border-[#00f5c3]">
//       {[
//         { value: timeRemaining.days, label: "D" },
//         { value: timeRemaining.hours, label: "H" },
//         { value: timeRemaining.minutes, label: "M" },
//         { value: timeRemaining.seconds, label: "S" },
//       ].map((item, i) => (
//         <div key={i} className="flex flex-col items-center min-w-[32px]">
//           <span className="text-lg font-bold text-[#00f5c3] leading-tight">
//             {String(item.value).padStart(2, '0')}
//           </span>
//           <span className="text-[8px] uppercase text-[var(--color-muted)] font-medium tracking-wider">
//             {item.label}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }































import { useEffect, useState } from "react";
import { Clock, AlertCircle } from "lucide-react";

export default function BoosterTimer({ activationDate, days }) {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!activationDate) return;

    const startDate = new Date(activationDate).getTime();
    const duration = days * 24 * 60 * 60 * 1000;
    const endDate = startDate + duration;

    const updateTime = () => {
      const now = new Date().getTime();
      const diff = endDate - now;

      if (diff <= 0) {
        setExpired(true);
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setExpired(false);
      setTimeRemaining({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    const interval = setInterval(updateTime, 1000);
    updateTime();
    return () => clearInterval(interval);
  }, [activationDate, days]);

  if (expired) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-error)] rounded-xl border border-[var(--color-error)]">
        <AlertCircle className="w-5 h-5 text-[var(--color-error)]" />
        <span className="text-base font-semibold text-[var(--color-error)]">Expired</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 bg-[var(--color-ink)] backdrop-blur-md rounded-xl border border-[var(--color-primary)]">
      <Clock className="w-5 h-5 text-[var(--color-primary)]" />
      <div className="flex items-center gap-2">
        <div className="text-center min-w-[50px]">
          <div className="text-2xl font-bold text-[var(--color-ink)]">{String(timeRemaining.days).padStart(2, '0')}</div>
          <div className="text-[9px] text-[var(--color-muted)] uppercase">Days</div>
        </div>
        <span className="text-xl font-bold text-[var(--color-primary)]">:</span>
        <div className="text-center min-w-[50px]">
          <div className="text-2xl font-bold text-[var(--color-ink)]">{String(timeRemaining.hours).padStart(2, '0')}</div>
          <div className="text-[9px] text-[var(--color-muted)] uppercase">Hrs</div>
        </div>
        <span className="text-xl font-bold text-[var(--color-primary)]">:</span>
        <div className="text-center min-w-[50px]">
          <div className="text-2xl font-bold text-[var(--color-ink)]">{String(timeRemaining.minutes).padStart(2, '0')}</div>
          <div className="text-[9px] text-[var(--color-muted)] uppercase">Mins</div>
        </div>
        <span className="text-xl font-bold text-[var(--color-primary)]">:</span>
        <div className="text-center min-w-[50px]">
          <div className="text-2xl font-bold text-[var(--color-ink)]">{String(timeRemaining.seconds).padStart(2, '0')}</div>
          <div className="text-[9px] text-[var(--color-muted)] uppercase">Secs</div>
        </div>
      </div>
    </div>
  );
}
