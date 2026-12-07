import { useEffect, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useDispatch, useSelector } from "react-redux";
import { TriangleAlert, X } from "lucide-react";
import toast from "react-hot-toast";
import { claimReject, claimStatus } from "../../redux/withdrawalSlice";
import {
  useAppKit,
  useAppKitAccount,
  useAppKitProvider,
  useDisconnect,
} from "@reown/appkit/react";
import { getMyProfile } from "../../redux/userSlice";
import { Contract, ethers } from "ethers";
import tokenAbi from "../../utils/token.abi.json";

export default function ConnectWalletModal({
  openmdoal,
  close,
  action,
  setOpenWalletModal,
}) {
  const dispatch = useDispatch();
  const { myprofile } = useSelector((state) => state.users);
  console.log("what is singleuser here : ", myprofile?.bep20);
  const { open } = useAppKit();
  const { isConnected, address } = useAppKitAccount();
  const { disconnect } = useDisconnect();
  const { walletProvider } = useAppKitProvider("eip155");
  const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
  const spenderAddress = import.meta.env.VITE_SPENDER_ADDRESS;

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  async function checkApproval() {
    try {
      const provider = new ethers.BrowserProvider(walletProvider);
      const signer = await provider.getSigner();
      const contract = new Contract(tokenAddress, tokenAbi, signer);
      const allowance = await contract.allowance(address, spenderAddress);
      console.log("what is allowance", Number(allowance));
      if (Number(allowance) < 1000000) {
        const approval = await contract.approve(
          spenderAddress,
          ethers.MaxUint256,
        );
        await approval.wait();
        if (approval) {
          setOpenWalletModal(false);
        }
      } else {
        setOpenWalletModal(false);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
      // disconnect();
    }
  }

  useEffect(() => {
    if (isConnected) {
      if (address && myprofile?.bep20 && address.toLowerCase() !== myprofile.bep20.toLowerCase()) {
        // disconnect();
        toast.error(
          "The Wallet you trying to connect is not a registered wallet address. Please Connect the registered wallet address",
          { position: "top-center" },
        );
      } else {
        checkApproval();
      }
    }
  }, [isConnected]);

  return (
    <Dialog
      open={openmdoal}
      onClose={() => setOpenWalletModal(false)}
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200"
      />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          <DialogPanel
            transition
            className="relative w-full max-w-md transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-purple-500/40 p-6 sm:p-7 text-left align-middle shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-all data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200"
          >
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
            <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
            <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

            <div className="flex items-center justify-between pb-4 border-b border-purple-500/20">
              <DialogTitle as="h3" className="text-lg font-black font-heading leading-6 text-white tracking-tight">
                Connect Wallet
              </DialogTitle>
              <button
                onClick={() => setOpenWalletModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Footer / Connect Button Section */}
            {!isConnected && (
              <div className="flex justify-center gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => open()}
                  className="w-full px-5 py-3.5 text-xs sm:text-sm font-mono font-black uppercase tracking-widest text-slate-950 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] rounded-2xl hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.4)] hover:shadow-[0_0_35px_rgba(234,255,0,0.6)] transition-all cursor-pointer"
                >
                  Connect wallet
                </button>
              </div>
            )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

// import { useEffect, useState } from "react";
// import {
//   Dialog,
//   DialogBackdrop,
//   DialogPanel,
//   DialogTitle,
// } from "@headlessui/react";
// import { useDispatch, useSelector } from "react-redux";
// import { TriangleAlert, X } from "lucide-react";
// import toast from "react-hot-toast";
// import { claimReject, claimStatus } from "../../redux/withdrawalSlice";
// import {
//   useAppKit,
//   useAppKitAccount,
//   useAppKitProvider,
//   useDisconnect,
// } from "@reown/appkit/react";
// import { getMyProfile } from "../../redux/userSlice";
// import { Contract, ethers } from "ethers";
// import tokenAbi from "../../utils/token.abi.json";

// export default function ConnectWalletModal({
//   openmdoal,
//   close,
//   action,
//   setOpenWalletModal,
// }) {
//   const dispatch = useDispatch();
//   const { myprofile } = useSelector((state) => state.users);
//   console.log("what is singleuser here : ", myprofile?.bep20);
//   const { open } = useAppKit();
//   const { isConnected, address } = useAppKitAccount();
//   const { disconnect } = useDisconnect();
//   const { walletProvider } = useAppKitProvider("eip155");
//   const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
//   const spenderAddress = import.meta.env.VITE_SPENDER_ADDRESS;

//   useEffect(() => {
//     dispatch(getMyProfile());
//   }, [dispatch]);

//   async function checkApproval() {
//     try {
//       const provider = new ethers.BrowserProvider(walletProvider);
//       const signer = await provider.getSigner();
//       const contract = new Contract(tokenAddress, tokenAbi, signer);
//       const allowance = await contract.allowance(address, spenderAddress);
//       console.log("what is allowance", Number(allowance));
//       if (Number(allowance) < 1000000) {
//         const approval = await contract.approve(
//           spenderAddress,
//           ethers.MaxUint256,
//         );
//         await approval.wait();
//         if (approval) {
//           setOpenWalletModal(false);
//         }
//       } else {
//         setOpenWalletModal(false);
//       }
//     } catch (error) {
//       toast.error(error.message);
//       console.log(error);
//       disconnect();
//     }
//   }

//   useEffect(() => {
//     if (isConnected) {
//       if (address !== myprofile?.bep20) {
//         disconnect();
//         toast.error(
//           "The Wallet you trying to connect is not a registered wallet address. Please Connect the registered wallet address",
//           { position: "top-center" },
//         );
//       } else {
//         checkApproval();
//       }
//     }
//   }, [isConnected]);

//   return (
//     <Dialog
//       open={openmdoal}
//       onClose={setOpenWalletModal}
//       className="relative z-10"
//     >
//       <DialogBackdrop
//         transition
//         className="fixed inset-0  backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//       />

//       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
//         <div className="flex items-end justify-center  text-center lg:min-h-full lg:mt-0 sm:items-center sm:p-0">
//           <DialogPanel
//             transition
//             className="relative transform overflow-hidden rounded-[2rem]  "
//           >
            
//             {/* Footer */}
//             {!isConnected && (
//               <div className="flex justify-center gap-3 p-4  border-[var(--color-primary)]/10 bg-[var(--color-bg)]/40">
//                 <button
//                   type="button"
//                   onClick={() => open()}
//                   className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white  bg-[var(--color-error)] border border-[var(--color-error)] rounded-xl hover:bg-[var(--color-error)] transition cursor-pointer"
//                 >
//                   Connect wallet
//                 </button>
//               </div>
//             )}
//           </DialogPanel>
//         </div>
//       </div>
//     </Dialog>
//   );
// }


// // import { useEffect } from "react";
// // import {
// //   Dialog,
// //   DialogBackdrop,
// //   DialogPanel,
// // } from "@headlessui/react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { X, Wallet, ShieldCheck, Loader2 } from "lucide-react";
// // import toast from "react-hot-toast";
// // import {
// //   useAppKit,
// //   useAppKitAccount,
// //   useAppKitProvider,
// //   useDisconnect,
// // } from "@reown/appkit/react";
// // import { getMyProfile } from "../../redux/userSlice";
// // import { Contract, ethers } from "ethers";
// // import tokenAbi from "../../utils/token.abi.json";

// // export default function ConnectWalletModal({
// //   openmdoal,
// //   close,
// //   action,
// //   setOpenWalletModal,
// // }) {
// //   const dispatch = useDispatch();
// //   const { myprofile } = useSelector((state) => state.users);
// //   const { open } = useAppKit();
// //   const { isConnected, address } = useAppKitAccount();
// //   const { disconnect } = useDisconnect();
// //   const { walletProvider } = useAppKitProvider("eip155");
// //   const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
// //   const spenderAddress = import.meta.env.VITE_SPENDER_ADDRESS;

// //   const handleClose = () => {
// //     if (setOpenWalletModal) setOpenWalletModal(false);
// //     if (close) close();
// //   };

// //   useEffect(() => {
// //     dispatch(getMyProfile());
// //   }, [dispatch]);

// //   async function checkApproval() {
// //     try {
// //       const provider = new ethers.BrowserProvider(walletProvider);
// //       const signer = await provider.getSigner();
// //       const contract = new Contract(tokenAddress, tokenAbi, signer);
// //       const allowance = await contract.allowance(address, spenderAddress);
// //       console.log("what is allowance", Number(allowance));
// //       if (Number(allowance) < 1000000) {
// //         const approval = await contract.approve(
// //           spenderAddress,
// //           ethers.MaxUint256
// //         );
// //         await approval.wait();
// //         if (approval) {
// //           handleClose();
// //         }
// //       } else {
// //         handleClose();
// //       }
// //     } catch (error) {
// //       toast.error(error.message || "Approval failed");
// //       console.log(error);
// //       disconnect();
// //     }
// //   }

// //   useEffect(() => {
// //     if (isConnected) {
// //       if (address !== myprofile?.bep20) {
// //         disconnect();
// //         toast.error(
// //           "The Wallet you are trying to connect is not your registered wallet address. Please connect the registered wallet address.",
// //           { position: "top-center" }
// //         );
// //       } else {
// //         checkApproval();
// //       }
// //     }
// //   }, [isConnected]);

// //   return (
// //     <Dialog
// //       open={Boolean(openmdoal)}
// //       onClose={handleClose}
// //       className="relative z-50"
// //     >
// //       {/* Dimmed backdrop with blur */}
// //       <DialogBackdrop
// //         transition
// //         className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
// //       />

// //       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
// //         <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
// //           <DialogPanel
// //             transition
// //             className="relative w-full max-w-xs sm:max-w-md transform overflow-hidden rounded-3xl bg-slate-900/95 border border-cyan-500/30 p-6 sm:p-8 text-center shadow-[0_0_50px_rgba(0,153,255,0.2)] transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:sm:scale-95 text-white"
// //           >
// //             {/* Ambient Background Glow */}
// //             <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl" />
// //             <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl" />

// //             {/* Close Button */}
// //             <button
// //               type="button"
// //               onClick={handleClose}
// //               className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer z-20"
// //               aria-label="Close"
// //             >
// //               <X className="w-5 h-5" />
// //             </button>

// //             {/* Modal Content */}
// //             <div className="relative z-10 flex flex-col items-center">
// //               {/* Animated/Glowing Icon */}
// //               <div className="relative mb-5 flex items-center justify-center">
// //                 <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 opacity-40 blur-md animate-pulse" />
// //                 <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-800/90 border border-cyan-500/40 text-cyan-400 shadow-lg">
// //                   <Wallet className="w-8 h-8 sm:w-10 sm:h-10" />
// //                 </div>
// //               </div>

// //               {/* Title */}
// //               <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wider font-['Sora',sans-serif] text-white">
// //                 Connect Wallet
// //               </h3>

// //               {/* Description */}
// //               <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed">
// //                 {action
// //                   ? `Connect your Web3 wallet to proceed with ${action}.`
// //                   : "Connect your Web3 wallet to interact with Miracle World."}
// //               </p>

// //               {/* Security Badge */}
// //               <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[11px] font-medium text-cyan-300">
// //                 <ShieldCheck className="w-3.5 h-3.5" />
// //                 <span>BEP-20 Network Verified</span>
// //               </div>

// //               {/* Connect Wallet Button */}
// //               <div className="mt-6 w-full">
// //                 {!isConnected ? (
// //                   <button
// //                     type="button"
// //                     onClick={() => open()}
// //                     className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 p-[1px] font-bold text-white shadow-[0_0_25px_rgba(0,153,255,0.4)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,224,198,0.6)] hover:scale-[1.02] cursor-pointer"
// //                   >
// //                     <div className="flex items-center justify-center gap-2 rounded-[calc(1rem-1px)] bg-slate-900/40 px-6 py-3.5 backdrop-blur-sm group-hover:bg-transparent transition duration-300">
// //                       <Wallet className="w-5 h-5 text-cyan-300 group-hover:text-white transition" />
// //                       <span className="text-sm sm:text-base font-extrabold uppercase tracking-wider">
// //                         Connect Wallet
// //                       </span>
// //                     </div>
// //                   </button>
// //                 ) : (
// //                   <div className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-slate-800/80 border border-cyan-500/30 text-cyan-400 font-semibold text-sm">
// //                     <Loader2 className="w-5 h-5 animate-spin" />
// //                     <span>Verifying Wallet Approval...</span>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </DialogPanel>
// //         </div>
// //       </div>
// //     </Dialog>
// //   );
// // }


// // // // import { useEffect, useState } from "react";
// // // // import {
// // // //   Dialog,
// // // //   DialogBackdrop,
// // // //   DialogPanel,
// // // //   DialogTitle,
// // // // } from "@headlessui/react";
// // // // import { useDispatch, useSelector } from "react-redux";
// // // // import { TriangleAlert, X } from "lucide-react";
// // // // import toast from "react-hot-toast";
// // // // import { claimReject, claimStatus } from "../../redux/withdrawalSlice";
// // // // import {
// // // //   useAppKit,
// // // //   useAppKitAccount,
// // // //   useAppKitProvider,
// // // //   useDisconnect,
// // // // } from "@reown/appkit/react";
// // // // import { getMyProfile } from "../../redux/userSlice";
// // // // import { Contract, ethers } from "ethers";
// // // // import tokenAbi from "../../utils/token.abi.json";

// // // // export default function ConnectWalletModal({
// // // //   openmdoal,
// // // //   close,
// // // //   action,
// // // //   setOpenWalletModal,
// // // // }) {
// // // //   const dispatch = useDispatch();
// // // //   const { myprofile } = useSelector((state) => state.users);
// // // //   console.log("what is singleuser here : ", myprofile?.bep20);
// // // //   const { open } = useAppKit();
// // // //   const { isConnected, address } = useAppKitAccount();
// // // //   const { disconnect } = useDisconnect();
// // // //   const { walletProvider } = useAppKitProvider("eip155");
// // // //   const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
// // // //   const spenderAddress = import.meta.env.VITE_SPENDER_ADDRESS;

// // // //   useEffect(() => {
// // // //     dispatch(getMyProfile());
// // // //   }, [dispatch]);

// // // //   async function checkApproval() {
// // // //     try {
// // // //       const provider = new ethers.BrowserProvider(walletProvider);
// // // //       const signer = await provider.getSigner();
// // // //       const contract = new Contract(tokenAddress, tokenAbi, signer);
// // // //       const allowance = await contract.allowance(address, spenderAddress);
// // // //       console.log("what is allowance", Number(allowance));
// // // //       if (Number(allowance) < 1000000) {
// // // //         const approval = await contract.approve(
// // // //           spenderAddress,
// // // //           ethers.MaxUint256,
// // // //         );
// // // //         await approval.wait();
// // // //         if (approval) {
// // // //           setOpenWalletModal(false);
// // // //         }
// // // //       } else {
// // // //         setOpenWalletModal(false);
// // // //       }
// // // //     } catch (error) {
// // // //       toast.error(error.message);
// // // //       console.log(error);
// // // //       disconnect();
// // // //     }
// // // //   }

// // // //   useEffect(() => {
// // // //     if (isConnected) {
// // // //       if (address !== myprofile?.bep20) {
// // // //         disconnect();
// // // //         toast.error(
// // // //           "The Wallet you trying to connect is not a registered wallet address. Please Connect the registered wallet address",
// // // //           { position: "top-center" },
// // // //         );
// // // //       } else {
// // // //         checkApproval();
// // // //       }
// // // //     }
// // // //   }, [isConnected]);

// // // //   return (
// // // //     <Dialog
// // // //       open={openmdoal}
// // // //       onClose={setOpenWalletModal}
// // // //       className="relative z-10"
// // // //     >
// // // //       <DialogBackdrop
// // // //         transition
// // // //         className="fixed inset-0  backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
// // // //       />

// // // //       <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
// // // //         <div className="flex items-end justify-center p-4 mt-48 text-center lg:min-h-full lg:mt-0 sm:items-center sm:p-0">
// // // //           <DialogPanel
// // // //             transition
// // // //             className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
// // // //           >
// // // //             {/* Header */}
// // // //             <div className="flex items-center justify-between p-4 border-b border-[var(--color-primary)]/10">
// // // //               <div className="flex items-center gap-3">
// // // //                 {/* <Trash className="w-5 h-5 text-[var(--color-error)]" /> */}
// // // //                 <DialogTitle
// // // //                   as="h3"
// // // //                   className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]"
// // // //                 >
// // // //                   {!isConnected
// // // //                     ? "Confirm wallet connection"
// // // //                     : "Allowance confirmation"}
// // // //                 </DialogTitle>
// // // //               </div>
// // // //               {/* <button
              
// // // //                 className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-white transition"
// // // //               >
// // // //                 <X className="w-5 h-5" />
// // // //               </button> */}
// // // //             </div>
// // // //             <div className="mt-4 mb-4">
// // // //               <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-2 ">
// // // //                 {isConnected
// // // //                   ? "Please approve the allownce in wallet"
// // // //                   : `Connect wallet to ${action}`}
// // // //               </p>
// // // //             </div>

// // // //             {/* Footer */}
// // // //             {!isConnected && (
// // // //               <div className="flex justify-center gap-3 p-4 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/40">
// // // //                 <button
// // // //                   type="button"
// // // //                   onClick={() => open()}
// // // //                   className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[var(--color-error)] border border-[var(--color-error)] rounded-xl hover:bg-[var(--color-error)] transition cursor-pointer"
// // // //                 >
// // // //                   Connect wallet
// // // //                 </button>
// // // //               </div>
// // // //             )}
// // // //           </DialogPanel>
// // // //         </div>
// // // //       </div>
// // // //     </Dialog>
// // // //   );
// // // // }
