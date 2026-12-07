import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'

import { Eye, X } from 'lucide-react';  

export default function BalanceDetail({detail,detail2,isClose}) {
  const [open, setOpen] = useState(true)

  return (
    <Dialog open={open} onClose={()=>isClose()} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
        <div className="flex lg:min-h-full md:mt-28 mt-0 items-end justify-center p-4 text-center sm:items-center sm:p-0 w-full">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-2xl bg-navy border border-border-subtle px-6 pb-6 pt-6 text-left shadow-2xl transition-all backdrop-blur-xl data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-96 w-full data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div className="absolute right-0 top-0 pr-4 pt-4">
              <button
                type="button"
                onClick={isClose}
                className="rounded-xl p-1 bg-abyss border border-border-subtle text-muted hover:text-ink focus:outline-none transition-colors"
              >
                <span className="sr-only">Close</span>
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="sm:flex sm:items-start">
              <div className="mx-auto flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary sm:mx-0">
                <Eye aria-hidden="true" className="h-5 w-5" />
              </div>
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                <DialogTitle as="h3" className="text-base font-bold leading-6 text-ink">
                  Balance Details
                </DialogTitle>
                <div className="mt-4 space-y-2.5">
                  <div className="text-xs text-muted flex justify-between items-center p-2 rounded-xl bg-abyss border border-border-subtle">
                    <span>Total Amount:</span>
                    <span className="font-bold font-mono text-ink">${detail2}</span>
                  </div>
                  <div className="text-xs text-muted flex justify-between items-center p-2 rounded-xl bg-abyss border border-border-subtle">
                    <span>Balance:</span>
                    <span className="font-bold font-mono text-primary">${detail}</span>
                  </div>
                  <div className="text-xs text-muted flex justify-between items-center p-2 rounded-xl bg-abyss border border-border-subtle">
                    <span>Earnings:</span>
                    <span className="font-bold font-mono text-accent">${detail2 - detail}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                onClick={isClose}
                className="inline-flex w-full justify-center rounded-xl bg-primary hover:bg-primary-light px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all sm:w-auto"
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

