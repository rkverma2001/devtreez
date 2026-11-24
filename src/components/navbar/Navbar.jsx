import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { navItems, PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";
import ThemeToggle from "../theme/ThemeToggle";

const linkClass = (isActive) =>
  `relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-gray-300 hover:text-white"}`;

/** Desktop "Solutions" disclosure menu: click or Enter/Space opens, Escape closes and returns focus. */
function SolutionsMenu({ item }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const wrapper = useRef(null);
  const button = useRef(null);
  const menuId = useId();
  const active = pathname.startsWith(item.to);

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
    <div
      ref={wrapper}
      className="relative"
      onBlur={(e) => !wrapper.current?.contains(e.relatedTarget) && setOpen(false)}
    >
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
        className="absolute left-1/2 top-full mt-3 w-[min(44rem,90vw)] -translate-x-1/2 rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-2xl backdrop-blur-xl"
      >
        <ul className="grid grid-cols-2 gap-1">
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 transition-colors hover:bg-white/5 ${isActive ? "bg-brand/10" : ""}`
                }
              >
                <span className="block text-sm font-semibold text-white">{child.label}</span>
                <span className="mt-1 block text-xs text-gray-400 leading-relaxed">{child.text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to={item.to} className="mt-2 flex min-h-11 items-center gap-2 rounded-2xl px-4 text-sm font-semibold text-brand hover:bg-white/5">
          All solutions <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef(null);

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

  const ctaClick = (location) => () => track("book_review_click", { location });

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto">
        <nav
          aria-label="Main"
          className={`backdrop-blur-xl border rounded-full pl-4 pr-2 sm:pl-5 lg:pl-7 flex items-center justify-between gap-4 transition-all duration-500 ${
            scrolled ? "h-16 bg-ink/85 border-white/10 shadow-lg shadow-black/10" : "h-[4.5rem] bg-ink/40 border-white/10"
          }`}
        >
          <Link to="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Devtreez home">
            <img src="/images/devtreez-logo.webp" alt="" width="40" height="40" className="w-9 h-9 sm:w-10 sm:h-10 object-contain" />
            <span className="font-display text-2xl font-bold" aria-hidden="true">
              <span className="text-white">dev</span>
              <span className="text-brand">treez</span>
            </span>
          </Link>

          <ul className="hidden xl:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.to}>
                {item.children ? (
                  <SolutionsMenu item={item} />
                ) : (
                  <NavLink to={item.to} className={({ isActive }) => linkClass(isActive)}>
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-1 left-0 h-[2px] bg-brand transition-all duration-300 ${isActive ? "w-full" : "w-0"}`}
                        />
                      </>
                    )}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <Link
              to={PRIMARY_CTA.to}
              onClick={ctaClick("nav")}
              className="hidden xl:inline-flex min-h-11 shrink-0 items-center gap-2 bg-brand hover:bg-volt text-on-brand text-sm font-semibold px-5 rounded-full transition-colors"
            >
              {PRIMARY_CTA.label}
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
              className="xl:hidden mt-3 backdrop-blur-xl bg-ink/95 border border-white/10 rounded-3xl p-4 sm:p-6 max-h-[calc(100svh-6.5rem)] overflow-y-auto"
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.to} className="border-b border-white/5 last:border-0">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={solutionsOpen}
                          aria-controls="mobile-solutions"
                          onClick={() => setSolutionsOpen((o) => !o)}
                          className="flex w-full min-h-12 items-center justify-between text-lg text-gray-200 cursor-pointer"
                        >
                          {item.label}
                          <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${solutionsOpen ? "rotate-180" : ""}`} />
                        </button>
                        <ul id="mobile-solutions" hidden={!solutionsOpen} className="pb-3 pl-3">
                          {[{ label: "All solutions", to: item.to }, ...item.children].map((child) => (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                end
                                className={({ isActive }) =>
                                  `flex min-h-11 items-center text-base ${isActive ? "text-brand font-semibold" : "text-gray-300 hover:text-brand"}`
                                }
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
                        className={({ isActive }) =>
                          `flex min-h-12 items-center text-lg transition-colors ${isActive ? "text-brand font-semibold" : "text-gray-200 hover:text-brand"}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                to={PRIMARY_CTA.to}
                onClick={ctaClick("mobile_nav")}
                className="mt-5 flex min-h-12 items-center justify-center text-center w-full bg-brand text-on-brand font-semibold px-4 py-3 rounded-full"
              >
                {PRIMARY_CTA.label}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
