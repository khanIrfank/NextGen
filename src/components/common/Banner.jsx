import { XMarkIcon } from '@heroicons/react/20/solid'

export default function Banner() {
  return (
        <div className="relative flex items-center gap-x-6 bg-gradient-to-r from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 border-b border-purple-500/30 px-6 py-2.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-[#00f2fe]/50 after:to-transparent sm:px-3.5 sm:before:flex-1">
          <p className="text-sm/6 text-zinc-200 font-mono">
            <a href="#">
                <strong className="font-semibold text-[#eaff00]">Disclaimer:</strong>
                <svg viewBox="0 0 2 2" aria-hidden="true" className="mx-2 inline size-0.5 fill-current text-[#00f2fe]">
                  <circle r={1} cx={1} cy={1} />
                </svg>
                Trading involves risk. This content is for educational purposes only and does not constitute financial advice.&nbsp;<span aria-hidden="true" className="text-[#00f2fe]">&rarr;</span>
            </a>
          </p>
          <div className="flex flex-1 justify-end">
              <button type="button" className="-m-3 p-3 text-zinc-400 hover:text-[#00f2fe] transition-colors focus-visible:-outline-offset-4 cursor-pointer">
                <span className="sr-only">Dismiss</span>
                <XMarkIcon aria-hidden="true" className="size-5" />
              </button>
          </div>
        </div>
        )
}
