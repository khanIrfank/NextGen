import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronDown } from "lucide-react";
import { classNames } from "../../../utils/helpers";

export const MenuItem = ({ item, currentTab, handleHeaderMenu, isSubItem = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasSubmenu = item.submenu && item.submenu.length > 0;

  const handleClick = (e) => {
    if (hasSubmenu) {
      e.preventDefault(); // Prevent navigation for items with submenu
      setIsExpanded(!isExpanded);
      handleHeaderMenu(item.submenu, item.name);
    } else {
      handleHeaderMenu(item.submenu || [], item.name);
    }
  };

  const isActive = currentTab === item.name;

  return (
    <li key={item.name}>
      {hasSubmenu ? (
        // Item with submenu - button to toggle expansion
        <>
          <button
            onClick={handleClick}
            className={classNames(
              isActive
                ? "bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30 font-semibold shadow-sm"
                : "text-[var(--color-ink)] hover:bg-purple-500/15 hover:text-[#00f2fe]",
              "w-full text-left group flex items-center justify-between rounded-md px-2 py-2 text-base font-medium leading-6 transition-all"
            )}
          >
            <div className="flex items-center">
              {!isSubItem && item.icon && (
                <item.icon aria-hidden="true" className="w-6 h-6 mr-3 shrink-0" />
              )}
              {isSubItem && (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[var(--color-navy-light)] bg-[var(--color-abyss)] text-[0.625rem] font-medium text-[var(--color-muted)] group-hover:text-[#00f2fe] mr-3">
                  {item.initial}
                </span>
              )}
              <span>{item.name}</span>
            </div>
            {/* Chevron icon for submenu toggle */}
            <div className="mr-2">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          </button>

          {/* Render submenu items when expanded */}
          {isExpanded && (
            <ul className="mt-1 ml-8 space-y-1">
              {item.submenu.map((subItem) => (
                <li key={subItem.name}>
                  <Link
                    to={subItem.to}
                    onClick={() => handleHeaderMenu([], subItem.name)}
                    className="text-[var(--color-muted)] hover:bg-purple-500/15 hover:text-[#00f2fe] group flex gap-x-3 rounded-md p-2 text-base leading-6 transition-colors"
                  >
                    <span className="truncate">{subItem.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        // Item without submenu - direct link
        <Link
          to={item.to}
          onClick={handleClick}
          className={classNames(
            isActive
              ? "bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30 font-semibold shadow-sm"
              : "text-[var(--color-ink)] hover:bg-purple-500/15 hover:text-[#00f2fe]",
            "group flex items-center rounded-md p-3 text-base font-medium leading-6 transition-all"
          )}
        >
          {!isSubItem && item.icon && (
            <item.icon aria-hidden="true" className="w-6 h-6 mr-3 shrink-0" />
          )}
          {isSubItem && (
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[var(--color-navy-light)] bg-[var(--color-abyss)] text-[0.625rem] font-medium text-[var(--color-muted)] group-hover:text-[#00f2fe] mr-3">
              {item.initial}
            </span>
          )}
          {item.name}
        </Link>
      )}
    </li>
  );
};
