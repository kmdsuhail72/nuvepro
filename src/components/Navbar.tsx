import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { NAV_DROPDOWNS } from "../data/nuveproData";
import { navigateTo, type NuveproPage } from "../lib/router";

const ORDERED_NAV_LABELS = ["Products", "Solutions", "Resources", "We Cater To"] as const;
const NAV_ITEMS = ORDERED_NAV_LABELS.map((label) => NAV_DROPDOWNS.find((g) => g.label === label)!).filter(Boolean);

function NuveproLogoSvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 15.5V8.5L15.5 15.5V8.5"
        stroke="#88DDFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function defaultActiveTab(page: NuveproPage): string {
  if (page === "edtech" || page === "its") return "We Cater To";
  if (page === "solutions" || page.startsWith("solution-")) return "Solutions";
  return "Products";
}

export function Navbar({ activePage = "home" }: { activePage?: NuveproPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [activeNav, setActiveNav] = useState<string>(() => defaultActiveTab(activePage));
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [flipDropdown, setFlipDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    setActiveNav(defaultActiveTab(activePage));
  }, [activePage]);

  const navRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);
  const lastYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const menuItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const clearHoverTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  // Scroll behavior: requestAnimationFrame-throttled passive listener with 10px tolerance
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const y = window.scrollY;
        const delta = y - lastYRef.current;

        setAnimating(true);
        if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
        animTimerRef.current = window.setTimeout(() => setAnimating(false), 320);

        setScrolled(y > 80);

        if (Math.abs(delta) >= 10) {
          if (delta > 0 && y > 300 && !mobileOpen && !openDropdown) {
            setHidden(true);
          } else if (delta < 0 || y <= 300) {
            setHidden(false);
          }
          lastYRef.current = y;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
    };
  }, [mobileOpen, openDropdown]);

  // Click outside closes desktop dropdown
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openDropdown]);

  // Body scroll lock, Escape key & focus trap for mobile overlay
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const overlay = overlayRef.current;
    const focusables = overlay?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  function openMenuWithEdgeCheck(label: string, triggerEl: HTMLElement | null) {
    if (triggerEl) {
      const rect = triggerEl.getBoundingClientRect();
      setFlipDropdown(rect.left + 260 > window.innerWidth - 16);
    }
    menuItemRefs.current = [];
    setOpenDropdown(label);
  }

  function handleTriggerEnter(label: string, e: React.MouseEvent<HTMLLIElement>) {
    clearHoverTimers();
    const triggerEl = e.currentTarget;
    openTimerRef.current = window.setTimeout(() => {
      openMenuWithEdgeCheck(label, triggerEl);
    }, 150);
  }

  function handleTriggerLeave() {
    clearHoverTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  }

  function handleTriggerKeyDown(label: string, e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (openDropdown === label) {
        setOpenDropdown(null);
      } else {
        openMenuWithEdgeCheck(label, e.currentTarget.parentElement);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (openDropdown !== label) {
        openMenuWithEdgeCheck(label, e.currentTarget.parentElement);
        window.requestAnimationFrame(() => menuItemRefs.current[0]?.focus());
      } else {
        menuItemRefs.current[0]?.focus();
      }
    } else if (e.key === "Escape") {
      setOpenDropdown(null);
    }
  }

  function handleMenuItemKeyDown(index: number, total: number, e: React.KeyboardEvent<HTMLAnchorElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      menuItemRefs.current[(index + 1) % total]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      menuItemRefs.current[(index - 1 + total) % total]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      menuItemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      menuItemRefs.current[total - 1]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpenDropdown(null);
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav className="navbar-wrapper" aria-label="Primary">
        <div
          ref={navRef}
          className={`navbar${scrolled ? " scrolled" : ""}${hidden ? " hidden-nav" : ""}${animating ? " animating" : ""}`}
        >
          {/* Logo Zone (Left) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              navigateTo("/");
            }}
            className="nav-logo"
            aria-label="Nuvepro home"
          >
            <NuveproLogoSvg />
            <span className="font-display text-[17px] font-medium leading-none tracking-[-0.015em] text-[#F8FAFC]">
              nuvepro
            </span>
          </a>

          {/* Center Navigation Links */}
          <div className="nav-links-wrap">
            <ul className="nav-links">
              {NAV_ITEMS.map((group) => {
                const isOpen = openDropdown === group.label;
                const isActive = activeNav === group.label;
                return (
                  <li
                    key={group.label}
                    className="relative flex items-center"
                    onMouseEnter={(e) => handleTriggerEnter(group.label, e)}
                    onMouseLeave={handleTriggerLeave}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        setActiveNav(group.label);
                        if (isOpen) setOpenDropdown(null);
                        else openMenuWithEdgeCheck(group.label, e.currentTarget.parentElement);
                      }}
                      onKeyDown={(e) => handleTriggerKeyDown(group.label, e)}
                      className={`nav-link${isActive ? " active" : ""}`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`h-[11px] w-[11px] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={`${group.label} submenu`}
                        className={`nav-dropdown ${flipDropdown ? "right-0" : "left-0"}`}
                      >
                        {group.items.map((item, idx) => (
                          <a
                            key={item.label}
                            ref={(el) => {
                              menuItemRefs.current[idx] = el;
                            }}
                            role="menuitem"
                            href={item.href}
                            style={{ animationDelay: `${idx * 60}ms` }}
                            onClick={(e) => {
                              setActiveNav(group.label);
                              setOpenDropdown(null);
                              if (!item.external) {
                                e.preventDefault();
                                navigateTo(item.href);
                              }
                            }}
                            onKeyDown={(e) => handleMenuItemKeyDown(idx, group.items.length, e)}
                            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                            className="nav-dropdown-item"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Action Cluster */}
          <div className="nav-actions">
            <a
              href="https://s5.nuvepro.com/contact-us/"
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              <span>Launch Your AI Pilot</span>
              <ArrowRight className="nav-cta-arrow h-4 w-4" aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="nav-bar-line nav-bar-1" />
              <span className="nav-bar-line nav-bar-2" />
              <span className="nav-bar-line nav-bar-3" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay (<768px) */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="mobile-overlay md:hidden"
        >
          <div className="flex-1">
            {NAV_ITEMS.map((group, idx) => {
              const expanded = mobileAccordion === group.label;
              return (
                <div
                  key={group.label}
                  className="mobile-menu-item"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileAccordion(expanded ? null : group.label)}
                    className="flex w-full items-center justify-between py-5 text-left font-['Inter'] text-[20px] font-medium text-[#F8FAFC]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#94A3B8] transition-transform duration-200 ${
                        expanded ? "rotate-180 text-[#88DDFF]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      expanded ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-1 pl-2">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onClick={(e) => {
                                setMobileOpen(false);
                                if (!item.external) {
                                  e.preventDefault();
                                  navigateTo(item.href);
                                }
                              }}
                              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                              className="block rounded-lg px-3 py-2.5 font-['Inter'] text-sm text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]"
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="https://s5.nuvepro.com/contact-us/"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#88DDFF]/50 bg-white/[0.04] font-['Inter'] text-base font-medium text-[#F8FAFC] transition hover:bg-[#88DDFF]/10"
          >
            <span>Launch Your AI Pilot</span>
            <ArrowRight className="h-4 w-4 text-[#88DDFF]" aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  );
}
