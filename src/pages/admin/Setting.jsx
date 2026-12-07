// import { useState, useEffect } from "react";
// import { Description, Field, Label, Switch } from "@headlessui/react";
// import {
//   getSettings,
//   clearErrors,
//   clearMessage,
//   updateSettings,
// } from "../../redux/settingsSlice";
// import { useDispatch, useSelector } from "react-redux";
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// export default function Setting() {
//   const dispatch = useDispatch();
//   const { settings, loading, error, message } = useSelector(
//     (state) => state.settings
//   );

//   // Initialize states based on settings from backend
//   const [level, setLevel] = useState(false);
//   const [direct, setDirect] = useState(false);
//   const [reward, setReward] = useState(false);
//   const [register, setRegister] = useState(false);
//   const [login, setLogin] = useState(false);
//   const [withdrawal, setWithdrawal] = useState(false);
//   const [deposite, setDeposite] = useState(false);
//   const [roi, setRoi] = useState(false);
//   const [support, setSupport] = useState(false);
//   const [topup, setTopup] = useState(false);

//   useEffect(() => {
//     dispatch(getSettings());
//   }, [dispatch]);

//   useEffect(() => {
//     if (settings) {
//       setLevel(settings.setlevel === 1);
//       setDirect(settings.setdirect === 1);
//       setReward(settings.setreward === 1);
//       setRegister(settings.setregister === 1);
//       setLogin(settings.setlogin === 1);
//       setWithdrawal(settings.setwithdrawal === 1);
//       setDeposite(settings.setdeposite === 1);
//       setRoi(settings.setroi === 1);
//       setSupport(settings.setsupport === 1);
//       setTopup(settings.settopup === 1);
//     }
//   }, [settings]);

//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         dispatch(clearErrors());
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//     if (message) {
//       const messageInterval = setInterval(() => {
//         dispatch(clearMessage());
//       }, 3000);
//       return () => clearInterval(messageInterval);
//     }
//   }, [dispatch, error, message]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const values = {
//       level,
//       direct,
//       reward,
//       register,
//       login,
//       withdrawal,
//       deposite,
//       roi,
//       support,
//       topup,
//     };
//     dispatch(updateSettings(values));
//   };

//   return (
//        <div className="admin-dark p-4">
//       <div className="admin-table-bg rounded-md shadow-sm ">
//           <div className="overflow-hidden  rounded-md ">
//             <div className=" lg:divide-x lg:divide-y-0 ">
//               {message && <SuccessAlert message={message} />}
//               {error && <ErrorAlert error={error} />}
//               <form
//                 className=" lg:col-span-9"
//                 onSubmit={handleSubmit}
//               >
//                 <div className=" ">
//                   <div className="">
//                     <div className="p-4 border-b border-[var(--color-ink)]">
//                       <h2 className="text-xl  font-medium leading-6 ">
//                         App settings
//                       </h2>
//                       <p className=" text-base ">
//                        Yoy can turn on and off some settings here
//                       </p>
//                     </div>
//                     <ul role="list" className="p-4 ">
//                       <div className="grid lg:grid-cols-2 grid-cols-1  gap-4">
//                         <div className=" p-4 space-y-4 rounded-md border border-[var(--color-ink)]">
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col ">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Level Income
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off level income for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={level}
//                               onChange={setLevel}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Direct Income
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off direct income for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={direct}
//                               onChange={setDirect}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Reward
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off rewards for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={reward}
//                               onChange={setReward}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow New Registration
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off new registrations for
//                                 new users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={register}
//                               onChange={setRegister}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Login
//                               </Label>
//                               <Description className="text-base">
//                                 You can turn on and off login for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={login}
//                               onChange={setLogin}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                         </div>
//                         <div className="  p-4 space-y-4 rounded-md border border-[var(--color-ink)]">
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Withdrawal
//                               </Label>
//                               <Description className="text-sm ">
//                                 You can turn on and off withdrawals for users.
//                               </Description>
//                             </div>
//                             <Switch
 
 
//                               checked={withdrawal}
//                               onChange={setWithdrawal}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Deposite
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off deposites for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={deposite}
//                               onChange={setDeposite}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between  "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow ROI
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off ROI for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={roi}
//                               onChange={setRoi}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Support
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off support for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={support}
//                               onChange={setSupport}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                           <Field
//                             as="li"
//                             className="flex items-center justify-between "
//                           >
//                             <div className="flex flex-col">
//                               <Label
//                                 as="p"
//                                 passive
//                                 className="text-base font-medium leading-6 "
//                               >
//                                 Allow Topup
//                               </Label>
//                               <Description className="text-base ">
//                                 You can turn on and off topup for users.
//                               </Description>
//                             </div>
//                             <Switch
//                               checked={topup}
//                               onChange={setTopup}
//                               className="group relative ml-4 inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[var(--color-ink)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 data-[checked]:bg-[var(--color-accent-light)]"
//                             >
//                               <span
//                                 aria-hidden="true"
//                                 className="inline-block h-5 w-5 transform rounded-full bg-[var(--color-ink)] shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
//                               />
//                             </Switch>
//                           </Field>
//                         </div>
//                       </div>
//                     </ul>
 
//                   </div>
//                 </div>

//                 <div className="p-4 border-t border-[var(--color-ink)]">
//                   <div className="flex justify-end gap-4 px-4 sm:px-6">
//                     <button
//                       type="submit"
//                       className="inline-flex justify-center px-6 py-2 text-base font-semibold text-[var(--color-ink)] rounded-md shadow-sm bg-sky-700 hover:bg-sky-600 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-700"
//                     >
//                       Save
//                     </button>
//                     <button
//                       type="button"
//                       className="inline-flex justify-center px-6 py-2 text-base font-semibold text-[var(--color-ink)] bg-[var(--color-error-text)] rounded-md shadow-sm hover:bg-[var(--color-error-text)]  "
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//     </div>
//   );
// }















import { useState, useEffect } from "react";
import { Description, Field, Label, Switch } from "@headlessui/react";
import {
  getSettings,
  clearErrors,
  clearMessage,
  updateSettings,
} from "../../redux/settingsSlice";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import { 
  Settings, 
  RefreshCw, 
  Save, 
  X, 
  TrendingUp, 
  Users, 
  Award, 
  UserPlus, 
  LogIn, 
  Wallet, 
  DollarSign, 
  TrendingDown, 
  Headphones, 
  ArrowUpCircle,
  Shield,
  CheckCircle,
  Zap
} from "lucide-react";

export default function Setting() {
  const dispatch = useDispatch();
  const { settings, loading, error, message } = useSelector(
    (state) => state.settings
  );
  const [refreshing, setRefreshing] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  // Initialize states based on settings from backend
  const [level, setLevel] = useState(false);
  const [direct, setDirect] = useState(false);
  const [reward, setReward] = useState(false);
  const [register, setRegister] = useState(false);
  const [login, setLogin] = useState(false);
  const [withdrawal, setWithdrawal] = useState(false);
  const [deposite, setDeposite] = useState(false);
  const [roi, setRoi] = useState(false);
  const [support, setSupport] = useState(false);
  const [topup, setTopup] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, [dispatch]);

  const fetchSettings = async () => {
    setRefreshing(true);
    await dispatch(getSettings());
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (settings) {
      setLevel(settings.setlevel === 1);
      setDirect(settings.setdirect === 1);
      setReward(settings.setreward === 1);
      setRegister(settings.setregister === 1);
      setLogin(settings.setlogin === 1);
      setWithdrawal(settings.setwithdrawal === 1);
      setDeposite(settings.setdeposite === 1);
      setRoi(settings.setroi === 1);
      setSupport(settings.setsupport === 1);
      setTopup(settings.settopup === 1);
    }
  }, [settings]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = {
      level,
      direct,
      reward,
      register,
      login,
      withdrawal,
      deposite,
      roi,
      support,
      topup,
    };
    dispatch(updateSettings(values));
  };

  const handleCancel = () => {
    if (settings) {
      setLevel(settings.setlevel === 1);
      setDirect(settings.setdirect === 1);
      setReward(settings.setreward === 1);
      setRegister(settings.setregister === 1);
      setLogin(settings.setlogin === 1);
      setWithdrawal(settings.setwithdrawal === 1);
      setDeposite(settings.setdeposite === 1);
      setRoi(settings.setroi === 1);
      setSupport(settings.setsupport === 1);
      setTopup(settings.settopup === 1);
    }
  };

  const settingsGroups = [
    {
      title: "Income Settings",
      icon: TrendingUp,
      color: "blue",
      items: [
        // { id: "level", label: "Allow Level Income", description: "You can turn on and off level income for users.", state: level, setState: setLevel, icon: TrendingUp },
        { id: "direct", label: "Allow Direct Income", description: "You can turn on and off direct income for users.", state: direct, setState: setDirect, icon: Users },
        { id: "reward", label: "Allow Reward", description: "You can turn on and off rewards for users.", state: reward, setState: setReward, icon: Award },
      ]
    },
    {
      title: "Access Settings",
      icon: Shield,
      color: "purple",
      items: [
        { id: "register", label: "Allow New Registration", description: "You can turn on and off new registrations for new users.", state: register, setState: setRegister, icon: UserPlus },
        { id: "login", label: "Allow Login", description: "You can turn on and off login for users.", state: login, setState: setLogin, icon: LogIn },
        { id: "support", label: "Allow Support", description: "You can turn on and off support for users.", state: support, setState: setSupport, icon: Headphones },
      ]
    },
    {
      title: "Financial Settings",
      icon: Wallet,
      color: "emerald",
      items: [
        { id: "withdrawal", label: "Allow Withdrawal", description: "You can turn on and off withdrawals for users.", state: withdrawal, setState: setWithdrawal, icon: TrendingDown },
        { id: "deposite", label: "Allow Deposite", description: "You can turn on and off deposites for users.", state: deposite, setState: setDeposite, icon: DollarSign },
        { id: "roi", label: "Allow ROI", description: "You can turn on and off ROI for users.", state: roi, setState: setRoi, icon: TrendingUp },
        { id: "topup", label: "Allow Topup", description: "You can turn on and off topup for users.", state: topup, setState: setTopup, icon: ArrowUpCircle },
      ]
    }
  ];

  const colorSchemes = {
    blue: { gradient: "from-blue-600 to-indigo-600", bg: "bg-[var(--color-primary)]", text: "text-[var(--color-primary)]", iconBg: "bg-[var(--color-primary)]", border: "border-[var(--color-primary)]", switchBg: "data-[checked]:bg-[var(--color-primary)]" },
    purple: { gradient: "from-purple-600 to-pink-600", bg: "bg-[var(--color-primary)]", text: "text-[var(--color-primary)]", iconBg: "bg-[var(--color-primary)]", border: "border-[var(--color-primary)]", switchBg: "data-[checked]:bg-[var(--color-primary)]" },
    emerald: { gradient: "from-emerald-600 to-teal-600", bg: "bg-[var(--color-success)]", text: "text-[var(--color-success)]", iconBg: "bg-[var(--color-success)]", border: "border-[var(--color-success)]", switchBg: "data-[checked]:bg-[var(--color-success)]" },
  };

  const allItems = settingsGroups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupTitle: group.title,
      groupColor: group.color,
    }))
  );
  const visibleItems =
    activeCategory === "all"
      ? allItems
      : allItems.filter((item) => item.groupTitle === activeCategory);
  const enabledCount = allItems.filter((item) => item.state).length;
  const enabledPercent = allItems.length > 0 ? Math.round((enabledCount / allItems.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Top Cyber Control Console Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                  <Settings className="w-6 h-6" />
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    System Settings
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Configuration
                  </span>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                  Configure and manage application settings • All settings are synced with the server
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Active Modules Telemetry Meter */}
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/30 px-4 py-2.5 min-w-[180px] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Active Modules</span>
                  <span className="font-extrabold text-[#eaff00]">{enabledCount}/{allItems.length}</span>
                </div>
                <div className="h-1.5 rounded-full bg-purple-950/60 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] transition-all duration-300"
                    style={{ width: `${enabledPercent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={fetchSettings}
                disabled={refreshing}
                className="group flex items-center gap-2 px-4 py-2.5 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] font-semibold transition-all text-xs disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span>{refreshing ? 'Syncing...' : 'Sync Settings'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Settings Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Category Filter + Save/Cancel Command Bar */}
          <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-lg">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-gradient-to-r from-purple-600/30 to-[#00f2fe]/20 border-[#00f2fe]/70 text-[#00f2fe]"
                    : "bg-[#05010d] border-purple-500/25 text-slate-400 hover:text-white"
                }`}
              >
                All Modules ({allItems.length})
              </button>
              {settingsGroups.map((group) => {
                const GroupIcon = group.icon;
                const isActive = activeCategory === group.title;
                return (
                  <button
                    key={group.title}
                    type="button"
                    onClick={() => setActiveCategory(group.title)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-purple-600/30 to-[#00f2fe]/20 border-[#00f2fe]/70 text-[#00f2fe]"
                        : "bg-[#05010d] border-purple-500/25 text-slate-400 hover:text-white"
                    }`}
                  >
                    <GroupIcon className="w-3.5 h-3.5" />
                    <span>{group.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCancel}
                className="group flex items-center gap-1.5 px-4 py-2 bg-[#05010d] border border-purple-500/30 text-slate-300 hover:text-white font-semibold rounded-xl transition-all text-xs cursor-pointer"
              >
                <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="group flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white font-bold rounded-xl transition-all hover:opacity-90 text-xs cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                Save Changes
              </button>
            </div>
          </div>

          {/* 3x3 Cyber Switch Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
            {visibleItems.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Field
                  key={item.id}
                  className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 border transition-all duration-300 shadow-lg ${
                    item.state
                      ? "bg-gradient-to-br from-[#12072b] via-[#0b041c] to-[#05010d] border-[#00f2fe]/55"
                      : "bg-gradient-to-br from-[#0c041d] via-[#080314] to-[#05010d] border-purple-500/30 hover:border-purple-500/55"
                  }`}
                >
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] transition-opacity ${
                      item.state
                        ? "bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] opacity-100"
                        : "bg-gradient-to-r from-purple-500/40 to-transparent opacity-50"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                          item.state
                            ? "bg-[#00f2fe]/15 border-[#00f2fe]/50 text-[#00f2fe]"
                            : "bg-[#05010d] border-purple-500/30 text-slate-400"
                        }`}
                      >
                        <ItemIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300/80 block">
                          {item.groupTitle}
                        </span>
                        <Label as="p" className="text-sm font-extrabold text-white truncate">
                          {item.label}
                        </Label>
                      </div>
                    </div>

                    <Switch
                      checked={item.state}
                      onChange={item.setState}
                      className="group relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border border-purple-500/40 bg-[#05010d] transition-colors duration-200 ease-in-out focus:outline-none data-[checked]:bg-gradient-to-r data-[checked]:from-purple-600 data-[checked]:to-[#00f2fe]"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-5"
                      />
                    </Switch>
                  </div>

                  <Description className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </Description>

                  <div className="pt-2.5 border-t border-purple-500/20 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-400 uppercase">{item.id}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-bold ${
                        item.state ? "text-emerald-400" : "text-slate-500"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.state ? "bg-emerald-400 animate-pulse" : "bg-slate-600"
                        }`}
                      />
                      {item.state ? "ENABLED" : "DISABLED"}
                    </span>
                  </div>
                </Field>
              );
            })}
          </div>
        </form>
      </div>
    </div>
  );
}
