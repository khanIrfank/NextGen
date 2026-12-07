import { Link } from "react-router-dom";
import { classNames } from "../../../utils/helpers";

export const SubMenu = ({ headerMenu, currentSubTab, setCurrentSubTab }) => {
  return (
    <div className="flex items-center w-full">
      <div className="pl-6 sm:block">
        <div className="">
          <nav aria-label="Tabs" className="flex w-full gap-x-5">
            {headerMenu.map((tab) => (
              <Link
                key={tab.name}
                to={tab.to}
                onClick={() => setCurrentSubTab(tab.name)}
                aria-current={tab.current ? "page" : undefined}
                className={classNames(
                  tab.name === currentSubTab
                    ? "border-[var(--color-primary)] text-[#00f2fe] font-semibold"
                    : "border-transparent text-[var(--color-muted)] hover:border-[var(--color-navy-light)] hover:text-[var(--color-ink)]",
                  "border-b-2 px-1 py-4 text-center gap-3 lg:text-lg text-[10px] transition-all"
                )}
              >
                {tab.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};
