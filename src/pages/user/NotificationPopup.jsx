import { useSelector, useDispatch } from "react-redux";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { IoNotifications } from "react-icons/io5";
import { getAllNotifications } from "../redux/notificationSlice";
import { useEffect, useState } from "react";

export default function NotificationPopup() {
  const [open, setOpen] = useState(true)
  const dispatch = useDispatch();
  const { notifications } = useSelector( (state) => state.notifications );
  const [latestRow, setLatestRow] = useState(null);
  
  useEffect(() => {
    dispatch(getAllNotifications());
  }, [dispatch]);


  useEffect(() => {
    if (notifications?.length > 0) {
      const latest = notifications
        .filter(notification => notification.type === "notification")
        .reduce((prev, current) =>
          new Date(prev.created_at) > new Date(current.created_at) ? prev : current,
          {}
        );
  
      setLatestRow(latest && latest.created_at ? latest : null);
    }
  }, [notifications]);
  
  return (
    <>
    {latestRow ? (
      <>
      <Dialog open={open} onClose={()=>{}} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-2xl bg-navy border border-border-subtle px-6 pb-6 pt-6 text-left shadow-2xl transition-all backdrop-blur-xl data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div className="sm:flex sm:items-start">
              <div className="mx-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 sm:mx-0">
                <IoNotifications aria-hidden="true" className="h-6 w-6 text-primary" />
              </div>
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                <DialogTitle as="h3" className="text-base font-bold text-ink">
                {latestRow?.title}
                </DialogTitle>
                <div className="mt-2">
                  <p className="text-sm text-muted">
                   {latestRow?.message}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                data-autofocus
                onClick={()=>setOpen(false)}
                className="mt-3 inline-flex w-full justify-center rounded-xl bg-primary hover:bg-primary-light px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)] shadow-md transition-all sm:mt-0 sm:w-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog></>
    ) : (
      null
    )}
   </>
  )
}

