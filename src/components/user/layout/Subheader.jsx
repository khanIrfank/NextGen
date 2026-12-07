export default  Subheader = () => {
    return(
        <>
                <header
          className="px-4 sm:px-8 flex items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, var(--user-bg-deep-1) 0%, var(--user-bg-deep-2) 50%, var(--user-bg-deep-1) 100%)",
            borderBottom: "1px solid rgba(42, 109, 217, 0.2)",
            minHeight: "56px",
          }}
        >
          {/* Greeting */}
          <div className="flex items-center gap-2 py-3">
            <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-user-cobalt to-user-deep-sapphire opacity-80" />
            <p className="text-sm font-medium whitespace-nowrap" style={{ color: "var(--user-brushed-silver)" }}>
              {greeting()},
              <span className="ml-2 font-extrabold text-base tracking-wide" style={{ color: "var(--user-champagne-gold)", textShadow: "0 0 12px rgba(196,166,132,0.3)" }}>
                {singleuser?.fullname}
              </span>
            </p>
          </div>

          {/* Desktop Wallet Cards */}
          <div className="hidden lg:flex items-center gap-3 py-3">
            <BoosterTimer
              activationDate={singleuser?.activation_date}
              days={7}
            />
            {/* <WalletCard label="Token Price" value={`${tokenPrice ?? "—"} ${tokenSymbol}`} teal /> */}
            <WalletCard label="Token Price" value={`${tokenPrice ?? "0"}`} teal />
            <WalletCard label="Live Wallet" value={`${fmt(singleuser?.business)}`} gold />
            <WalletCard label="Roi Wallet" value={`${fmt(singleuser?.non_working)}`} teal />
            <WalletCard label="Income Wallet" value={`${fmt(singleuser?.working)}`} gold />
          </div>

          {/* Mobile Wallet + Profile */}
          <div className="flex lg:hidden gap-2 items-center py-3">
            <div ref={walletRef} className="relative z-[999]">
              <button
                type="button"
                onClick={() => setWalletOpen((p) => !p)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  border: "1px solid rgba(42, 109, 217, 0.3)",
                  background: "rgba(42, 109, 217, 0.06)",
                  color: "var(--user-cobalt)",
                }}
              >
                <Wallet className="w-4 h-4" />
                Wallet
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform"
                  style={{ transform: walletOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>

              {walletOpen && (
                <div
                  className="fixed left-3 right-3 rounded-2xl overflow-hidden z-[999]"
                  style={{
                    top: "110px",
                    background: "var(--user-bg-deep-2)",
                    border: "1px solid rgba(42, 109, 217, 0.3)",
                    boxShadow: "0 16px 52px rgba(0,0,0,0.9)",
                  }}
                >
                  <div className="flex flex-col items-center justify-around py-4 px-2">
                    <div className="leading-tight mb-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-user-brushed-silver">
                        Booster Timer
                      </p>
                    </div>
                    <BoosterTimer
                      activationDate={singleuser?.activation_date}
                      days={7} />
                  </div>
                  <div style={{ height: "2px", background: "linear-gradient(90deg, var(--user-champagne-gold), var(--user-cobalt))" }} />
                  {[
                    { label: "Token Price", value: `${tokenPrice ?? "0"} `, gold: false },
                    { label: "Live Wallet", value: `${fmt(singleuser?.business)}`, gold: true },
                    { label: "Roi Wallet", value: `${fmt(singleuser?.non_working)}`, gold: false },
                    { label: "Income Wallet", value: `${fmt(singleuser?.working)}`, gold: true },
                  ].map((item, i, arr) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-center px-4 py-3"
                      style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(42, 109, 217, 0.15)" : "none" }}
                    >
                      <span className="text-sm" style={{ color: "var(--user-brushed-silver)" }}>{item.label}</span>
                      <span className="text-sm font-extrabold" style={{ color: item.gold ? "var(--user-champagne-gold)" : "var(--user-cobalt)" }}>
                        {item.value} <span style={{ fontSize: "12px" }}>mw</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Profile */}
            <Menu as="div" className="relative inline-block">
              <Menu.Button
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all"
                style={{ border: "1px solid rgba(42, 109, 217, 0.3)", background: "var(--user-bg-deep-2)" }}
              >
                <User className="w-4 h-4" style={{ color: "var(--user-brushed-silver)" }} />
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
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--user-champagne-gold)" }}>{singleuser?.fullname}</p>
                    <p className="text-xs truncate" style={{ color: "var(--user-brushed-silver)", opacity: 0.7 }}>{singleuser?.email}</p>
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
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm"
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
          </div>
        </header>

        </>
    );
}