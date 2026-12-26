"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  LayoutDashboard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IconBadge, SbgIconName } from "@/components/icon-badge";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [canApplyTeams, setCanApplyTeams] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      setUserLoggedIn(!!token);

      if (token && storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          setIsAdmin(parsed?.role === "admin" || parsed?.role === "owner");

          // Check recruitment availability & eligibility (1st or 2nd year)
          const isEligibleYear = parsed?.year === 1 || parsed?.year === 2;
          if (isEligibleYear) {
            fetch(`${process.env.NEXT_PUBLIC_API_URL}/team-applications/me`, {
              headers: { Authorization: `Bearer ${token}` },
            })
              .then((res) => (res.ok ? res.json() : null))
              .then((data) => {
                if (data && data.teamRecruitmentOpen) {
                  const verifiedYear =
                    typeof data.memberYear === "number" ? data.memberYear : parsed?.year;
                  setCanApplyTeams(verifiedYear === 1 || verifiedYear === 2);
                } else {
                  setCanApplyTeams(false);
                }
              })
              .catch(() => setCanApplyTeams(false));
          } else {
            setCanApplyTeams(false);
          }
        } catch {
          setIsAdmin(false);
          setCanApplyTeams(false);
        }
      } else {
        setIsAdmin(false);
        setCanApplyTeams(false);
      }
    };

    checkAuth();

    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Automatically close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Automatically close mobile menu if window resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/"; // Full refresh to homepage
  };

  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const NAV_ITEMS: { href: string; label: string; iconName: SbgIconName }[] = [
    { href: "/", label: "Home", iconName: "single-bracket-smile" },
    { href: "/about-us", label: "About Us", iconName: "double-bracket-smile" },
    { href: "/team", label: "Team", iconName: "teams" },
    { href: "/events", label: "Events", iconName: "clock" },
    { href: "/resources", label: "Resources", iconName: "wrench" },
    { href: "/contact-us", label: "Contact", iconName: "speaker" },
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex justify-between items-center h-16 sm:h-[68px] px-3.5 sm:px-5 lg:px-4 xl:px-6 rounded-2xl border transition-all duration-300 ease-in-out backdrop-blur-2xl backdrop-saturate-150 bg-[#0c1220]/90 border-white/[0.12] shadow-lg shadow-black/40">
          {/* Logo with increased size and two-line brand label */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 select-none py-1 group shrink-0">
            <Image
              src="/aws-sbg-icon.svg"
              alt="AWS Student Builder Group icon"
              width={48}
              height={48}
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0 transition-transform group-hover:scale-105"
              priority
            />
            <div className="flex flex-col text-left font-sans min-w-0">
              <span className="text-[13.5px] xs:text-[14.5px] sm:text-[15.5px] font-bold tracking-tight leading-tight whitespace-nowrap transition-colors duration-300 text-white">
                AWS Student Builder Group
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-wide leading-tight mt-0.5 whitespace-nowrap transition-colors duration-300 text-[#E0AAFF]">
                University of Kelaniya
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Flat Builder Center Pill Highlights */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const isHovered = hoveredNav === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.href)}
                  className={`relative px-2.5 py-1.5 xl:px-3 text-[13px] xl:text-[14px] font-semibold transition-colors duration-200 z-10 select-none rounded-xl whitespace-nowrap ${
                    isActive || isHovered
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {/* Active Solid Flat Purple Badge (AWS Builder Center language) */}
                  {isActive && (
                    <motion.div
                      layoutId="navActivePill"
                      className="absolute inset-0 rounded-xl bg-[#AD5CFF] -z-10"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}

                  {/* Hover Flat Pill for Inactive Links */}
                  {!isActive && isHovered && (
                    <motion.div
                      layoutId="navHoverPill"
                      className="absolute inset-0 rounded-xl -z-10 bg-white/[0.08] border border-white/[0.12]"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}

                  <span>{item.label}</span>
                </Link>
              );
            })}

            {userLoggedIn && (
              <Link
                href="/dashboard"
                onMouseEnter={() => setHoveredNav("/dashboard")}
                className={`relative px-3 py-1.5 text-[13.5px] xl:text-[14px] font-semibold transition-colors duration-200 z-10 select-none rounded-xl whitespace-nowrap ${
                  pathname === "/dashboard" || hoveredNav === "/dashboard"
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {pathname === "/dashboard" && (
                  <motion.div
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-xl bg-[#AD5CFF] -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                {pathname !== "/dashboard" && hoveredNav === "/dashboard" && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-xl -z-10 bg-white/[0.08] border border-white/[0.12]"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span>Dashboard</span>
              </Link>
            )}

            {userLoggedIn && canApplyTeams && (
              <Link
                href="/operations-teams"
                onMouseEnter={() => setHoveredNav("/operations-teams")}
                className={`relative px-3 py-1.5 text-[13.5px] xl:text-[14px] font-semibold transition-colors duration-200 z-10 select-none rounded-xl whitespace-nowrap ${
                  pathname === "/operations-teams" || hoveredNav === "/operations-teams"
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {pathname === "/operations-teams" && (
                  <motion.div
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-xl bg-[#AD5CFF] -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                {pathname !== "/operations-teams" && hoveredNav === "/operations-teams" && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-xl -z-10 bg-white/[0.08] border border-white/[0.12]"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span>Operations Teams</span>
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/admin"
                onMouseEnter={() => setHoveredNav("/admin")}
                className={`relative px-3 py-1.5 text-[13.5px] xl:text-[14px] font-semibold transition-colors duration-200 z-10 select-none rounded-xl whitespace-nowrap ${
                  pathname === "/admin" || hoveredNav === "/admin"
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {pathname === "/admin" && (
                  <motion.div
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-xl bg-[#AD5CFF] -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                {pathname !== "/admin" && hoveredNav === "/admin" && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-xl -z-10 bg-white/[0.08] border border-white/[0.12]"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span>Admin</span>
              </Link>
            )}
          </nav>

          {/* Desktop Actions - Flat simplicity, no neon glow */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            {userLoggedIn ? (
              <Button
                onClick={handleLogout}
                variant="outline"
                className="rounded-xl transition-all duration-200 px-3.5 py-1.5 xl:px-5 xl:py-2 text-xs xl:text-sm text-white border-slate-700 hover:bg-slate-800"
              >
                Logout
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  className="bg-[#AD5CFF] hover:bg-[#9d4eed] text-white font-bold border border-transparent transition-all duration-200 px-3.5 py-1.5 xl:px-5 xl:py-2 rounded-xl text-xs xl:text-sm"
                >
                  <Link href="/join-us">Join Us</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl transition-all duration-200 px-3.5 py-1.5 xl:px-5 xl:py-2 text-xs xl:text-sm text-slate-200 hover:text-white border-slate-700/80 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-500"
                >
                  <Link href="/login">Login</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden transition-all duration-300 p-1.5 rounded-lg text-slate-200 hover:text-[#AD5CFF] hover:bg-slate-800/60"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence mode="wait">
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-nav-dropdown"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden mt-2.5 rounded-2xl border p-5 shadow-2xl backdrop-blur-2xl transition-colors duration-300 bg-[#0c1220]/95 border-white/[0.1] text-white"
            >
              <nav className="flex flex-col items-center space-y-2">
                {userLoggedIn && (
                  <MobileNavLink
                    href="/dashboard"
                    isActive={pathname === "/dashboard"}
                    iconName="wrench"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </MobileNavLink>
                )}
                {userLoggedIn && canApplyTeams && (
                  <MobileNavLink
                    href="/operations-teams"
                    isActive={pathname === "/operations-teams"}
                    iconName="teams"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Operations Teams
                  </MobileNavLink>
                )}
                {isAdmin && (
                  <MobileNavLink
                    href="/admin"
                    isActive={pathname === "/admin"}
                    iconName="key"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Admin
                  </MobileNavLink>
                )}
                {NAV_ITEMS.map((item) => (
                  <MobileNavLink
                    key={item.href}
                    href={item.href}
                    isActive={pathname === item.href}
                    iconName={item.iconName}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </MobileNavLink>
                ))}

                <div className="w-full pt-3 mt-2 border-t flex flex-col gap-2.5 items-center transition-colors duration-300 border-slate-700/50">
                  {userLoggedIn ? (
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full max-w-xs rounded-xl transition-all duration-200 text-white border-slate-700 hover:bg-slate-800"
                    >
                      Logout
                    </Button>
                  ) : (
                    <>
                      <Button
                        asChild
                        className="bg-[#AD5CFF] hover:bg-[#9d4eed] text-white font-bold w-full max-w-xs rounded-xl border border-transparent transition-all duration-200 py-2.5"
                      >
                        <Link
                          href="/join-us"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Join Us
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full max-w-xs rounded-xl transition-all duration-200 text-slate-200 hover:text-white border-slate-700 bg-slate-900/60 hover:bg-slate-800"
                      >
                        <Link
                          href="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="inline-flex items-center justify-center gap-2"
                        >
                          <IconBadge name="key" variant="secondary" size="xs" />
                          <span>Login</span>
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function MobileNavLink({
  href,
  children,
  iconName,
  isActive = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & { 
  iconName?: SbgIconName;
  isActive?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative w-full flex items-center gap-3 py-2 px-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
        isActive
          ? "bg-white/[0.08] text-white border border-white/[0.12]"
          : "text-slate-200 hover:text-white hover:bg-white/5 border border-transparent"
      }`}
      {...props}
    >
      {iconName && (
        <IconBadge
          name={iconName}
          variant={isActive ? "primary" : "secondary"}
          size="md"
        />
      )}
      <span>{children}</span>
    </Link>
  );
}
