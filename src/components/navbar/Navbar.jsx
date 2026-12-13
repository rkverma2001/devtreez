import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { INDIA_CTA, indiaNavItems, isIndiaPath, navItems, PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";
import ThemeToggle from "../theme/ThemeToggle";
import CurrencySelector from "../currency/CurrencySelector";

const linkClass = (isActive) =>
  `relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-gray-300 hover:text-white"}`;

/** Desktop disclosure menu: click or Enter/Space opens, Escape closes and returns focus. */
function DropdownMenu({ item }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const wrapper = useRef(null);
  const button = useRef(null);
  const menuId = useId();
  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
  const wide = item.children.length > 2;

  // Close when the route changes (adjusting state during render, as React recommends).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !wrapper.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative" onBlur={(e) => !wrapper.current?.contains(e.relatedTarget) && setOpen(false)}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={`${linkClass(active)} gap-1 cursor-pointer`}
      >
        {item.label}
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className={`absolute left-1/2 top-full mt-3 -translate-x-1/2 rounded-3xl border border-white/10 bg-ink p-4 shadow-2xl ${
          wide ? "w-[min(52rem,92vw)]" : "w-[min(30rem,92vw)]"
        }`}
      >
        <div className={`grid gap-x-6 gap-y-4 ${wide ? "grid-cols-3" : "grid-cols-1"}`}>
          {item.children.map((group) => (
            <div key={group.label}>
              {item.children.length > 1 && <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">{group.label}</p>}
              <ul className={!wide && group.items.length > 6 ? "grid grid-cols-2 gap-x-2" : ""}>
                {group.items.map((child) => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      className={({ isActive }) =>
                        `flex min-h-10 items-center rounded-xl px-3 py-2 text-sm transition-colors hover:bg-white/5 ${isActive ? "text-brand font-semibold" : "text-gray-200"}`
                      }
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link to={item.to} className="mt-3 flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-brand hover:bg-white/5">
          All {item.label.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/** Switch between Devtreez Global and Devtreez India. */
function MarketSwitch({ india, className = "inline-flex" }) {
  const base = "inline-flex min-h-9 items-center rounded-full px-3 text-xs font-semibold transition-colors";
  // `className` must include the display utility (e.g. "inline-flex" or "hidden xl:inline-flex").
  return (
    <nav aria-label="Market" className={`rounded-full border border-white/15 p-0.5 ${className}`}>
      <Link
        to="/"
        aria-current={!india ? "page" : undefined}
        onClick={() => track("market_switch", { market: "global" })}
        className={`${base} ${!india ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
      >
        Global
      </Link>
      <Link
        to="/india"
        aria-current={india ? "page" : undefined}
        onClick={() => track("market_switch", { market: "india" })}
        className={`${base} ${india ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
      >
        India
      </Link>
    </nav>
  );
}

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef(null);
  const india = isIndiaPath(pathname);
  const items = india ? indiaNavItems : navItems;
  const cta = india ? INDIA_CTA : PRIMARY_CTA;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileMenu(false);
  }

  useEffect(() => {
    if (!mobileMenu) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileMenu(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileMenu]);

  const ctaClick = (location) => () => track(india ? "book_review_click" : "book_consultation_click", { location });

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto">
        <nav
          aria-label="Main"
          className={`backdrop-blur-xl border rounded-full pl-4 pr-2 sm:pl-5 lg:pl-6 flex items-center justify-between gap-3 transition-all duration-500 ${
            scrolled ? "h-16 bg-ink/90 border-white/10 shadow-lg shadow-black/10" : "h-[4.5rem] bg-ink/50 border-white/10"
          }`}
        >
          <Link to={india ? "/india" : "/"} className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label={india ? "Devtreez India home" : "Devtreez home"}>
            <img src="/images/devtreez-logo.webp" alt="" width="40" height="40" className="w-9 h-9 object-contain" />
            <span className="font-display text-2xl font-bold" aria-hidden="true">
              <span className="text-white">dev</span>
              <span className="text-brand">treez</span>
            </span>
            {india && <span className="hidden sm:inline rounded-full border border-brand/40 px-2 py-0.5 text-[11px] font-semibold text-brand">India</span>}
          </Link>

          <ul className="hidden xl:flex items-center gap-5">
            {items.map((item) => (
              <li key={item.to}>
                {item.children ? (
                  <DropdownMenu item={item} />
                ) : (
                  <NavLink to={item.to} end={item.to === "/india"} className={({ isActive }) => linkClass(isActive)}>
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span aria-hidden="true" className={`absolute bottom-1 left-0 h-[2px] bg-brand transition-all duration-300 ${isActive ? "w-full" : "w-0"}`} />
                      </>
                    )}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <MarketSwitch india={india} className="hidden xl:inline-flex" />
            {!india && <CurrencySelector location="header" className="hidden sm:inline-flex" />}
            <ThemeToggle />
            <Link
              to={cta.to}
              onClick={ctaClick("nav")}
              className="hidden xl:inline-flex min-h-11 shrink-0 items-center gap-2 bg-brand hover:bg-volt text-on-brand text-sm font-semibold px-5 rounded-full transition-colors"
            >
              {india ? "Free review" : cta.label}
            </Link>
            <button
              ref={toggle}
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              className="xl:hidden flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 cursor-pointer"
              aria-label={mobileMenu ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenu}
              aria-controls="mobile-menu"
            >
              {mobileMenu ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden mt-3 bg-ink border border-white/10 rounded-3xl p-4 sm:p-6 max-h-[calc(100svh-6.5rem)] overflow-y-auto shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/5">
                <MarketSwitch india={india} />
                {!india && <CurrencySelector location="mobile_menu" />}
              </div>
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.to} className="border-b border-white/5 last:border-0">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={openGroup === item.label}
                          aria-controls={`mobile-${item.label}`}
                          onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                          className="flex w-full min-h-12 items-center justify-between text-lg text-gray-200 cursor-pointer"
                        >
                          {item.label}
                          <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${openGroup === item.label ? "rotate-180" : ""}`} />
                        </button>
                        <ul id={`mobile-${item.label}`} hidden={openGroup !== item.label} className="pb-3 pl-3">
                          {[{ label: `All ${item.label.toLowerCase()}`, to: item.to }, ...item.children.flatMap((g) => g.items)].map((child) => (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                end
                                className={({ isActive }) => `flex min-h-11 items-center text-base ${isActive ? "text-brand font-semibold" : "text-gray-300 hover:text-brand"}`}
                              >
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.to === "/india"}
                        className={({ isActive }) => `flex min-h-12 items-center text-lg transition-colors ${isActive ? "text-brand font-semibold" : "text-gray-200 hover:text-brand"}`}
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                to={cta.to}
                onClick={ctaClick("mobile_nav")}
                className="mt-5 flex min-h-12 items-center justify-center text-center w-full bg-brand text-on-brand font-semibold px-4 py-3 rounded-full"
              >
                {cta.label}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
