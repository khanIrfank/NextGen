import { useSelector, useDispatch } from "react-redux";
import { getBanner } from "../../redux/notificationSlice";
import { useEffect, useState } from "react";

export default function Popup() {
  const [open, setOpen] = useState(true);
  const dispatch = useDispatch();
  const [previewImage, setPreviewImage] = useState(null);
  const { banner } = useSelector((state) => state.notifications);
  useEffect(() => {
    dispatch(getBanner());
  }, [dispatch]);

  useEffect(() => {
    if (banner) {
      setPreviewImage(`/uploads/banner/${banner}`);
    }
  }, [banner]);

  const handleClosePreview = () => {
    setPreviewImage(null);
  };
  return (
    <>
      {previewImage && (
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
  <div className="relative flex max-h-[90vh] max-w-full flex-col items-center justify-center overflow-visible">
    
    {/* Prominent Floating Close Button */}
    <button
      onClick={handleClosePreview}
      className="absolute -top-3 -right-3 sm:top-3 sm:right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b041c]/95 text-lg font-bold text-[#00f2fe] border border-[#00f2fe]/45 shadow-[0_0_20px_rgba(0,242,254,0.35)] transition hover:bg-[#00f2fe] hover:text-slate-950 hover:scale-110 active:scale-95 cursor-pointer"
      aria-label="Close preview"
    >
      ✕
    </button>

    {/* Image Container */}
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-500/40 p-2 sm:p-3 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-[#eaff00]" />
      <img
        src={previewImage}
        alt="Preview"
        className="max-h-[50vh] sm:max-w-5xl max-h-4xl object-contain rounded-2xl"
      />
    </div>

  </div>
</div>
        {/* <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
  <div className="relative max-h-[90vh] max-w-full overflow-hidden rounded-lg shadow-lg sm:max-w-2xl lg:max-w-5xl">
    <img
      src={previewImage}
      alt="Preview"
      className="max-h-[80vh] w-full object-contain sm:max-h-[85vh] lg:max-h-[90vh]"
    />
    <button
      onClick={handleClosePreview}
      className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-xl font-bold text-white transition hover:bg-black/90 sm:top-3 sm:right-3 sm:h-10 sm:w-10"
      aria-label="Close preview"
    >
      ×
    </button>
  </div>
</div> */}
        </>
      )}
    </>
  );
}



// import { useSelector, useDispatch } from "react-redux";
// import { getBanner } from "../../redux/notificationSlice";
// import { useEffect, useState } from "react";

// export default function Popup() {
//   const [open, setOpen] = useState(true);
//   const dispatch = useDispatch();
//   const [previewImage, setPreviewImage] = useState(null);
//   const { banner } = useSelector((state) => state.notifications);
//   useEffect(() => {
//     dispatch(getBanner());
//   }, [dispatch]);

//   useEffect(() => {
//     if (banner) {
//       setPreviewImage(`/uploads/banner/${banner}`);
//     }
//   }, [banner]);

//   const handleClosePreview = () => {
//     setPreviewImage(null);
//   };
//   return (
//     <>
//       {previewImage && (
//         <>
//           {/* <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
//             <div className="relative">
//               <img
//                 src={previewImage}
//                 alt="Preview"
//                 className="max-w-full max-h-screen object-contain"
//               />
//               <button
//                 onClick={handleClosePreview}
//                 className="absolute top-2 right-2 text-white text-xl bg-black p-2 rounded-full"
//               >
//                 ×
//               </button>
//             </div>
//           </div> */}
//           <div className="  fixed inset-0  flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
//             <div className="relative">
//               <img
//                 src={previewImage}
//                 alt="Preview"
//                 className="max-w-5xl max-h-4xl    object-contain rounded-lg shadow-lg"
//               />
//               <button
//                 onClick={handleClosePreview}
//                 className="absolute top-2 right-2 text-white text-xl bg-black/70 hover:bg-black/90 p-2 rounded-full transition"
//               >
//                 ×
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }
