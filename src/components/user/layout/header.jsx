export default function Header () {

  return(
        <>
        <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-50 overflow-visible"
        style={{
          background: "var(--user-bg-deep-2)",
          borderBottom: "1px solid rgba(42, 109, 217, 0.2)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.6)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div className="w-full h-[68px] flex items-center justify-between overflow-visible bg-black">
          <div className="flex-shrink-0 flex items-center" style={{ paddingLeft: "40px" }}>
            <Link to="/" className="flex items-center">
              <img
                src="/favicon.jpg"
                alt="NextGen"
                className="h-14 w-auto"
                style={{
                  filter: "drop-shadow(1px 1px 0px rgba(255,255,255,0.8)) drop-shadow(-1px -1px 0px rgba(255,255,255,0.8)) drop-shadow(1px -1px 0px rgba(255,255,255,0.8)) drop-shadow(-1px 1px 0px rgba(255,255,255,0.8)) brightness(1.1)"
                }}
              />
            </Link>
          </div>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden lg:flex items-center justify-center gap-0 flex-1 overflow-visible">
            {userMenus.map((menu, index) => {
              const isActive = activeDropdown === index;
              const hasSub = menu.submenu?.length > 0;
              const IconComponent = menu.icon;

              return (
                <div key={menu.name} className="relative">
                  {hasSub ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveDropdown(isActive ? null : index);
                        }}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-md text-[13.5px] font-extrabold transition-all duration-150 whitespace-nowrap"
                        style={{
                          color: isActive ? "var(--user-champagne-gold)" : "var(--user-brushed-silver)",
                          background: "transparent",
                          letterSpacing: "0.01em",
                          fontWeight: "800"
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "var(--user-champagne-gold)"; }}
                        onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = "var(--user-brushed-silver)"; }}
                      >
                        {/* ✅ Icon added */}
                        {IconComponent && (
                          <IconComponent
                            className="w-3.5 h-3.5 flex-shrink-0"
                            style={{ color: isActive ? "var(--user-champagne-gold)" : "var(--user-cobalt)" }}
                          />
                        )}
                        {menu.name}
                        <ChevronDown
                          className="w-3 h-3 transition-transform duration-200"
                          style={{
                            transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                            color: isActive ? "var(--user-champagne-gold)" : "var(--user-cobalt)",
                          }}
                        />
                      </button>

                      {isActive && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute top-full left-0 mt-1 rounded-lg"
                          style={{
                            background: "var(--user-bg-deep-2)",
                            border: "1px solid rgba(42, 109, 217, 0.25)",
                            boxShadow: "0 8px 30px rgba(0,0,0,0.8)",
                            minWidth: "200px",
                            width: "max-content",
                            zIndex: 99999,
                          }}
                        >
                          <div className="py-1">
                            {menu.submenu.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <Link
                                  key={sub.name}
                                  to={sub.to}
                                  className="flex items-center gap-2.5 px-4 py-2.5 text-[13.5px] font-extrabold sm:text-sm transition-all duration-100 whitespace-nowrap"
                                  style={{ color: "var(--user-brushed-silver)", fontWeight: "800" }}
                                  onClick={() => setActiveDropdown(null)}
                                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--user-champagne-gold)"; e.currentTarget.style.background = "rgba(42, 109, 217, 0.1)"; }}
                                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--user-brushed-silver)"; e.currentTarget.style.background = "transparent"; }}
                                >
                                  {/* ✅ Submenu icon */}
                                  {SubIcon && (
                                    <SubIcon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--user-cobalt)" }} />
                                  )}
                                  {sub.name}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={menu.to}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-md text-[13.5px] font-extrabold transition-all duration-150 whitespace-nowrap"
                      style={{ color: "var(--user-brushed-silver)", letterSpacing: "0.01em", fontWeight: "800" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "var(--user-champagne-gold)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "var(--user-brushed-silver)"; }}
                    >
                      {/* ✅ Icon added */}
                      {IconComponent && (
                        <IconComponent
                          className="w-3.5 h-3.5 flex-shrink-0"
                          style={{ color: "var(--user-cobalt)" }}
                        />
                      )}
                      {menu.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* RIGHT — Profile + Hamburger */}
          <div className="flex items-center justify-end flex-shrink-0" style={{ paddingLeft: "16px", paddingRight: "40px" }}>
            {/* Desktop Profile */}
            <Menu as="div" className="relative hidden lg:inline-block">
              <Menu.Button
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200"
                style={{
                  border: "1.5px solid var(--user-cobalt)",
                  background: "var(--user-bg-deep-2)",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--user-champagne-gold)"; e.currentTarget.style.background = "var(--user-deep-sapphire)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--user-cobalt)"; e.currentTarget.style.background = "var(--user-bg-deep-2)"; }}
              >
                <User className="w-5 h-5" style={{ color: "var(--user-champagne-gold)" }} />
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition duration-100 ease-out"
                enterFrom="transform scale-95 opacity-0"
                enterTo="transform scale-100 opacity-100"
                leave="transition duration-75 ease-in"
                leaveFrom="transform scale-100 opacity-100"
                leaveTo="transform scale-95 opacity-0"
              >
                <Menu.Items
                  className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl overflow-hidden focus:outline-none z-50"
                  style={{
                    background: "var(--user-bg-deep-2)",
                    border: "1px solid rgba(42, 109, 217, 0.3)",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.85)",
                  }}
                >
                  <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(42, 109, 217, 0.15)" }}>
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--user-champagne-gold)" }}>
                      {singleuser?.fullname}
                    </p>
                    <p className="text-xs truncate" style={{ color: "var(--user-brushed-silver)", opacity: 0.7 }}>
                      {singleuser?.email}
                    </p>
                  </div>
                  <Menu.Item>
                    {() => (
                      <Link
                        to={`/user/profile/${auth?.id}`}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors"
                        style={{ color: "var(--user-brushed-silver)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "var(--user-champagne-gold)"; e.currentTarget.style.background = "rgba(42, 109, 217, 0.1)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "var(--user-brushed-silver)"; e.currentTarget.style.background = "transparent"; }}
                      >
                        <User className="w-4 h-4" /> Profile
                      </Link>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {() => (
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors"
                        style={{ color: "#e57373" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(229,115,115,0.08)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>

            {/* Mobile Hamburger */}
            <button
              onClick={(e) => { e.stopPropagation(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full transition-all"
              style={{
                border: "1px solid rgba(42, 109, 217, 0.3)",
                background: "var(--user-bg-deep-2)",
                color: "var(--user-brushed-silver)",
                marginRight: "20px",
              }}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="lg:hidden max-h-[80vh] overflow-y-auto"
            style={{ background: "var(--user-bg-deep-2)", borderTop: "1px solid rgba(42, 109, 217, 0.2)" }}
          >
            <div className="px-4 py-2">
              {userMenus.map((menu, index) => {
                const isActive = activeDropdown === index;
                const IconComponent = menu.icon;
                return (
                  <div key={menu.name} style={{ borderBottom: "1px solid rgba(42, 109, 217, 0.15)" }}>
                    {menu.submenu?.length > 0 ? (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); setActiveDropdown(isActive ? null : index); }}
                          className="w-full flex items-center justify-between py-3.5 text-sm font-medium transition-colors"
                          style={{ color: isActive ? "var(--user-champagne-gold)" : "var(--user-brushed-silver)" }}
                        >
                          {/* ✅ Mobile icon */}
                          <span className="flex items-center gap-2.5">
                            {IconComponent && (
                              <IconComponent className="w-4 h-4 flex-shrink-0" style={{ color: isActive ? "var(--user-champagne-gold)" : "var(--user-cobalt)" }} />
                            )}
                            {menu.name}
                          </span>
                          <ChevronDown
                            className="w-4 h-4 transition-transform duration-200"
                            style={{ transform: isActive ? "rotate(180deg)" : "rotate(0deg)", color: isActive ? "var(--user-champagne-gold)" : "var(--user-cobalt)" }}
                          />
                        </button>
                        {isActive && (
                          <div
                            className="flex flex-col mb-1"
                            style={{ background: "rgba(42, 109, 217, 0.05)", borderRadius: "8px", marginBottom: "6px" }}
                          >
                            {menu.submenu.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <Link
                                  key={sub.name}
                                  to={sub.to}
                                  className="flex items-center gap-2 px-4 py-3 text-sm transition-colors"
                                  style={{ color: "var(--user-brushed-silver)", borderBottom: "1px solid rgba(42, 109, 217, 0.1)" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--user-champagne-gold)")}
                                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--user-brushed-silver)")}
                                  onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}
                                >
                                  {/* ✅ Mobile submenu icon */}
                                  {SubIcon && (
                                    <SubIcon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--user-cobalt)" }} />
                                  )}
                                  {sub.name}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={menu.to}
                        className="flex items-center gap-2.5 py-3.5 text-sm font-medium transition-colors"
                        style={{ color: "var(--user-brushed-silver)" }}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {/* ✅ Mobile simple link icon */}
                        {IconComponent && (
                          <IconComponent className="w-4 h-4 flex-shrink-0" style={{ color: "var(--user-cobalt)" }} />
                        )}
                        {menu.name}
                      </Link>
                    )}
                  </div>
                );
              })}

              {/* Mobile profile section */}
              <div className="py-3 mt-1">
                <div className="mb-3 pb-3" style={{ borderBottom: "1px solid rgba(42, 109, 217, 0.15)" }}>
                  <p className="text-sm font-semibold" style={{ color: "var(--user-champagne-gold)" }}>{singleuser?.fullname}</p>
                  <p className="text-xs" style={{ color: "var(--user-brushed-silver)", opacity: 0.7 }}>{singleuser?.email}</p>
                </div>
                <Link
                  to={`/user/profile/${auth?.id}`}
                  className="flex items-center gap-2 py-2 text-sm"
                  style={{ color: "var(--user-brushed-silver)" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="w-4 h-4" style={{ color: "var(--user-cobalt)" }} /> Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 py-2 text-sm w-full"
                  style={{ color: "#e57373" }}
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

        </>
    );

}