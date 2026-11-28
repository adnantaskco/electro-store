"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  Droplets,
  Fan,
  Heart,
  Info,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Refrigerator,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Tv,
  User,
  Utensils,
  Wind,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/components/CartProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWishlist } from "@/components/WishlistProvider";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface CategoryItem {
  name: string;
  tagline: string;
  href: string;
  badge?: string;
  icon: LucideIcon;
}

interface FeaturedItem {
  title: string;
  subtitle: string;
  href: string;
  tag: string;
}

interface ShowroomLocation {
  city: string;
  address: string;
  hours: string;
  href: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    name: "Air Conditioners",
    tagline: "GREE & Haiko inverter split ACs",
    href: "/products?category=air-conditioner",
    badge: "Hot",
    icon: Wind,
  },
  {
    name: "Smart TVs",
    tagline: "KONKA 4K QLED & Google TVs",
    href: "/products?category=smart-tv",
    badge: "New",
    icon: Tv,
  },
  {
    name: "Refrigerators",
    tagline: "No-frost & mirror glass series",
    href: "/products?category=refrigerator-freezer",
    icon: Refrigerator,
  },
  {
    name: "Washing Machines",
    tagline: "Front load AI & steam care",
    href: "/products?category=washing-machine",
    icon: Sparkles,
  },
  {
    name: "Portable Equipment",
    tagline: "Power stations, mini coolers & gear",
    href: "/products?category=portable-equipment",
    badge: "New",
    icon: BatteryCharging,
  },
  {
    name: "Kitchen & Small",
    tagline: "Microwaves, blenders & irons",
    href: "/products?category=kitchen-appliances,small-appliances",
    icon: Utensils,
  },
  {
    name: "Fans & Coolers",
    tagline: "Tower coolers & rechargeable fans",
    href: "/products?category=fan-cooler",
    icon: Fan,
  },
  {
    name: "Dehumidifiers",
    tagline: "HEPA purifiers & air care",
    href: "/products?category=dehumidifier",
    icon: Droplets,
  },
];

const FLAGSHIP_HIGHLIGHTS: FeaturedItem[] = [
  {
    title: "GREE Inverter Split ACs",
    subtitle: "Clivia, Airy & Shimo series from 1.0 TON to 3.0 TON.",
    href: "/products?category=air-conditioner&brand=GREE",
    tag: "GREE Cooling",
  },
  {
    title: "KONKA 4K QLED Google TVs",
    subtitle: "Cinema Beyond 4K QLED with Dolby Vision & 120Hz gaming.",
    href: "/products?category=smart-tv&brand=KONKA",
    tag: "KONKA Cinema",
  },
  {
    title: "Portable Power & Travel Gear",
    subtitle: "600W solar backup, mini coolers, vacuums & USB-C blenders.",
    href: "/products?category=portable-equipment",
    tag: "Portable",
  },
];

const SHOWROOMS: ShowroomLocation[] = [
  {
    city: "Banani Flagship",
    address: "Road 11, Block F, Dhaka",
    hours: "10:00 AM – 9:30 PM",
    href: "/showrooms?type=Showroom&q=Banani",
  },
  {
    city: "Dhanmondi Experience",
    address: "Satmasjid Road, Dhaka",
    hours: "10:00 AM – 9:00 PM",
    href: "/showrooms?type=Showroom&q=Dhanmondi",
  },
  {
    city: "Uttara Center",
    address: "Sector 7, Jashimuddin Ave",
    hours: "10:00 AM – 9:00 PM",
    href: "/showrooms?type=Showroom&q=Uttara",
  },
];

const TRENDING_SEARCHES = [
  "GREE Inverter",
  "KONKA QLED",
  "Washing Machine",
  "Portable Power",
  "1.5 TON",
];

const DESKTOP_NAV_LINK_CLASS = cn(
  navigationMenuTriggerStyle(),
  "h-9 whitespace-nowrap rounded-full bg-transparent px-2.5 text-[13.5px] font-semibold text-zinc-800 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-950 focus:bg-zinc-100 xl:h-10 xl:px-4 xl:text-[15px]"
);

const DESKTOP_TRIGGER_CLASS =
  "h-9 whitespace-nowrap rounded-full bg-transparent px-2.5 text-[13.5px] font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 hover:text-zinc-950 data-popup-open:bg-zinc-100 data-open:bg-zinc-100 xl:h-10 xl:px-4 xl:text-[15px]";

export default function Navbar() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, isAuthenticated, openLoginModal, logout } = useAuth();

  const headerRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreCloseTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const openMoreMenu = () => {
    if (moreCloseTimerRef.current !== null) {
      window.clearTimeout(moreCloseTimerRef.current);
      moreCloseTimerRef.current = null;
    }
    setMoreOpen(true);
  };

  const scheduleCloseMoreMenu = () => {
    if (moreCloseTimerRef.current !== null) {
      window.clearTimeout(moreCloseTimerRef.current);
    }
    moreCloseTimerRef.current = window.setTimeout(() => {
      setMoreOpen(false);
      moreCloseTimerRef.current = null;
    }, 130);
  };

  const navigateToSearch = (rawTerm: string) => {
    const trimmed = rawTerm.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMoreOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 20);
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
      if (moreCloseTimerRef.current !== null) {
        window.clearTimeout(moreCloseTimerRef.current);
      }
    };
  }, []);

  const toggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 20);
      }
      return next;
    });
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl transition-shadow duration-300",
        isScrolled
          ? "shadow-[0_10px_30px_-12px_rgba(15,23,42,0.12)]"
          : "shadow-none"
      )}
    >
      {/* Top Showroom Utility Strip */}
      <div className="border-b border-zinc-200/80 bg-zinc-50/90 text-[12px] text-zinc-700 sm:text-[13px]">
        <div className="container mx-auto flex h-9 items-center justify-between gap-2 px-3 sm:h-10 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Badge
              variant="secondary"
              className="shrink-0 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-sky-700 uppercase sm:px-3 sm:text-[11px]"
            >
              <ShieldCheck className="size-3 text-sky-600 sm:size-3.5" />
              Official Warranty
            </Badge>
            <p className="truncate whitespace-nowrap font-medium text-zinc-700">
              0% EMI up to 24 Months &bull; Same-Day Express Showroom Delivery
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 md:flex lg:gap-3">
            <Link
              href="/track-order"
              className="whitespace-nowrap font-medium transition-colors hover:text-zinc-950"
            >
              Track Order
            </Link>
            <Separator orientation="vertical" className="h-3.5 bg-zinc-300" />
            {isAuthenticated ? (
              <button
                type="button"
                onClick={logout}
                title={`Signed in as ${user?.name} — Click to sign out`}
                className="inline-flex h-7 items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 text-xs font-semibold whitespace-nowrap text-sky-800 transition-colors hover:bg-sky-100"
              >
                <User className="size-3.5 text-sky-600" />
                <span className="max-w-24 truncate">{user?.name}</span>
                <LogOut className="size-3 text-sky-700" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openLoginModal()}
                className="inline-flex h-7 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold whitespace-nowrap text-zinc-900 shadow-2xs transition-colors hover:bg-zinc-100"
              >
                <User className="size-3.5 text-sky-600" />
                Sign In
              </button>
            )}
            <Link
              href="/showrooms"
              className="inline-flex h-7 items-center gap-1.5 rounded-full bg-zinc-950 px-3 text-xs font-semibold whitespace-nowrap text-white shadow-2xs transition-colors hover:bg-zinc-800"
            >
              <MapPin className="size-3.5 text-sky-400" />
              Store Visit
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="relative border-b border-zinc-200/80 bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between gap-2 px-3 sm:h-[74px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Drawer Trigger + Brand Logo */}
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-lg"
                    aria-label="Open menu"
                    className="size-9 rounded-full border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 sm:size-10 lg:hidden"
                  />
                }
              >
                <Menu className="size-4.5 sm:size-5" />
              </SheetTrigger>

              <SheetContent
                side="left"
                className="w-[88vw] max-w-sm border-r border-zinc-200 bg-white p-0 text-zinc-950"
              >
                <SheetHeader className="border-b border-zinc-200/80 px-5 py-4">
                  <SheetTitle className="flex items-center gap-2.5 text-left">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white">
                      <Zap className="size-4 text-sky-400" />
                    </span>
                    <span className="text-base font-bold tracking-tight whitespace-nowrap">
                      ELECTRO<span className="text-sky-600">MART</span>
                    </span>
                  </SheetTitle>
                  <SheetDescription className="text-xs text-zinc-500">
                    Flagship Electronics Showroom &bull; 0% EMI &amp; Official Warranty
                  </SheetDescription>
                </SheetHeader>

                <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
                  {/* Mobile Search */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      navigateToSearch(searchQuery);
                    }}
                    className="relative"
                  >
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
                    <Input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search TVs, ACs, portable gear..."
                      className="h-10 rounded-full border-zinc-200 bg-zinc-50 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:bg-white"
                    />
                  </form>

                  {/* Mobile Quick Links */}
                  <div className="space-y-1">
                    <p className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                      Explore
                    </p>
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                    >
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <Heart className="size-4 text-rose-500" />
                        My Wishlist
                      </span>
                      <Badge className="bg-rose-50 text-rose-700 ring-1 ring-rose-200 tabular-nums">
                        {wishlistCount}
                      </Badge>
                    </Link>
                    <Link
                      href="/cart"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                    >
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <ShoppingBag className="size-4 text-sky-600" />
                        Shopping Cart
                      </span>
                      <Badge className="bg-sky-50 text-sky-700 ring-1 ring-sky-200 tabular-nums">
                        {cartCount}
                      </Badge>
                    </Link>
                    {isAuthenticated ? (
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setMobileOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                      >
                        <span className="inline-flex items-center gap-2 whitespace-nowrap">
                          <User className="size-4 text-sky-600" />
                          {user?.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500">
                          <LogOut className="size-3.5" />
                          Sign Out
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          openLoginModal();
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                      >
                        <span className="inline-flex items-center gap-2 whitespace-nowrap">
                          <User className="size-4 text-sky-600" />
                          Sign In / Register
                        </span>
                        <ArrowRight className="size-4 text-zinc-400" />
                      </button>
                    )}
                    {[
                      {
                        label: "All Products",
                        href: "/products",
                      },
                      {
                        label: "Flagship Deals",
                        href: "/products?offer=discount",
                        badge: "Hot",
                      },
                      {
                        label: "Smart Home",
                        href: "/products?category=smart-tv,air-conditioner",
                      },
                      {
                        label: "BOGO & Combo",
                        href: "/products?offer=bogo,combo",
                      },
                      {
                        label: "Flash Sales",
                        href: "/flash-sales",
                        badge: "Hot",
                      },
                      {
                        label: "Special Offers",
                        href: "/special-offers",
                      },
                      {
                        label: "Track Order",
                        href: "/track-order",
                      },
                      {
                        label: "Store Locator",
                        href: "/showrooms",
                      },
                    ].map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                      >
                        <span className="whitespace-nowrap">{link.label}</span>
                        {link.badge ? (
                          <Badge className="bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                            {link.badge}
                          </Badge>
                        ) : (
                          <ArrowRight className="size-4 text-zinc-400" />
                        )}
                      </Link>
                    ))}
                  </div>

                  <Separator className="bg-zinc-200/80" />

                  {/* Mobile Categories Grid */}
                  <div>
                    <p className="px-2 pb-2.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                      Showroom Categories
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {CATEGORIES.map((category) => {
                        const Icon = category.icon;
                        return (
                          <Link
                            key={category.name}
                            href={category.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-2.5 transition-colors hover:border-sky-300 hover:bg-sky-50/40"
                          >
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 shadow-2xs">
                              <Icon className="size-4 text-sky-600" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-medium text-zinc-900">
                                  {category.name}
                                </span>
                                {category.badge && (
                                  <Badge
                                    variant="secondary"
                                    className="h-4 px-1.5 text-[10px] font-semibold"
                                  >
                                    {category.badge}
                                  </Badge>
                                )}
                              </div>
                              <p className="truncate text-xs text-zinc-500">
                                {category.tagline}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <SheetFooter className="border-t border-zinc-200/80 bg-zinc-50/70 p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/showrooms"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-10 w-full rounded-full bg-zinc-950 text-xs font-semibold whitespace-nowrap text-white hover:bg-zinc-800"
                      )}
                    >
                      Visit Showroom
                    </Link>
                    <a
                      href="tel:+8801700000000"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 w-full rounded-full border-zinc-300 bg-white text-xs font-semibold whitespace-nowrap text-zinc-900 hover:bg-zinc-100"
                      )}
                    >
                      Call Hotline
                    </a>
                  </div>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            {/* Brand Mark */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
            >
              <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:size-10 sm:rounded-xl">
                <Zap className="size-4 text-sky-400 sm:size-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-tight whitespace-nowrap text-zinc-950 sm:text-xl lg:text-lg xl:text-xl">
                  ELECTRO<span className="text-sky-600">MART</span>
                </span>
                <span className="mt-0.5 text-[9px] font-semibold tracking-[0.18em] whitespace-nowrap text-zinc-500 uppercase sm:text-[10.5px] sm:tracking-[0.22em]">
                  Showroom
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Hover NavigationMenu (Single-Line Guaranteed) */}
          <div className="hidden lg:flex lg:min-w-0 lg:items-center lg:justify-center">
            <NavigationMenu delay={40} closeDelay={140} align="center">
              <NavigationMenuList className="flex flex-nowrap items-center gap-0.5 xl:gap-1">
                {/* Hover Mega Menu: Categories */}
                <NavigationMenuItem value="categories">
                  <NavigationMenuTrigger className={DESKTOP_TRIGGER_CLASS}>
                    Categories
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[680px] max-w-[calc(100vw-2rem)] p-4 xl:w-[780px]">
                    <div className="grid grid-cols-12 gap-4">
                      <div className="col-span-8 grid grid-cols-2 gap-2">
                        {CATEGORIES.map((category) => {
                          const Icon = category.icon;
                          return (
                            <NavigationMenuLink
                              key={category.name}
                              closeOnClick
                              render={<Link href={category.href} />}
                              className="group/item flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all duration-200 hover:border-zinc-200/80 hover:bg-zinc-50"
                            >
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-2xs transition-colors group-hover/item:border-sky-200 group-hover/item:bg-sky-50">
                                <Icon className="size-5 text-zinc-700 transition-colors group-hover/item:text-sky-600" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="truncate text-sm font-semibold text-zinc-950">
                                    {category.name}
                                  </span>
                                  {category.badge && (
                                    <Badge
                                      variant="secondary"
                                      className={cn(
                                        "h-4.5 px-1.5 text-[10.5px] font-semibold",
                                        category.badge === "Hot"
                                          ? "bg-amber-50 text-amber-700"
                                          : "bg-sky-50 text-sky-700"
                                      )}
                                    >
                                      {category.badge}
                                    </Badge>
                                  )}
                                </div>
                                <p className="mt-0.5 truncate text-[12.5px] text-zinc-600">
                                  {category.tagline}
                                </p>
                              </div>
                            </NavigationMenuLink>
                          );
                        })}
                      </div>

                      {/* Right Showroom Experience Promo Card */}
                      <div className="col-span-4 flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 p-4">
                        <div>
                          <Badge className="bg-zinc-950 text-[10.5px] font-semibold tracking-wider text-white uppercase">
                            <Sparkles className="size-3 text-sky-400" />
                            Experience Zone
                          </Badge>
                          <h4 className="mt-3 text-base font-bold text-zinc-950">
                            Test Flagships Live In-Store
                          </h4>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">
                            Compare 4K OLED panels side-by-side and audition Hi-Fi audio rooms with certified specialists.
                          </p>
                        </div>
                        <NavigationMenuLink
                          closeOnClick
                          render={<Link href="/products" />}
                          className="mt-4 inline-flex w-full items-center justify-between rounded-lg bg-zinc-950 px-3.5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-zinc-800"
                        >
                          <span>Browse All Products</span>
                          <ArrowRight className="size-4" />
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Hover Dropdown: Flagship */}
                <NavigationMenuItem value="flagships">
                  <NavigationMenuTrigger className={DESKTOP_TRIGGER_CLASS}>
                    Flagships
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[440px] max-w-[calc(100vw-2rem)] p-3">
                    <div className="space-y-1.5">
                      {FLAGSHIP_HIGHLIGHTS.map((item) => (
                        <NavigationMenuLink
                          key={item.title}
                          closeOnClick
                          render={<Link href={item.href} />}
                          className="flex flex-col items-start gap-1 rounded-xl p-3 transition-colors hover:bg-zinc-50"
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-zinc-950">
                              {item.title}
                            </span>
                            <Badge
                              variant="outline"
                              className="border-sky-200 bg-sky-50/70 text-[11px] font-medium text-sky-700"
                            >
                              {item.tag}
                            </Badge>
                          </div>
                          <p className="text-[13px] leading-relaxed text-zinc-600">
                            {item.subtitle}
                          </p>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Single-line Link: Deals */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/products?offer=discount" />}
                    className={DESKTOP_NAV_LINK_CLASS}
                  >
                    <span className="size-2 shrink-0 rounded-full bg-amber-500" />
                    <span>Deals</span>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Single-line Link: Smart Home */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/products?category=smart-tv,air-conditioner" />}
                    className={DESKTOP_NAV_LINK_CLASS}
                  >
                    Smart Home
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Single-line Link: All Products */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/products" />}
                    className={DESKTOP_NAV_LINK_CLASS}
                  >
                    All Products
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Hover Dropdown: Showrooms */}
                <NavigationMenuItem value="showrooms">
                  <NavigationMenuTrigger className={DESKTOP_TRIGGER_CLASS}>
                    Showrooms
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[360px] max-w-[calc(100vw-2rem)] p-3">
                    <div className="space-y-1.5">
                      {SHOWROOMS.map((store) => (
                        <NavigationMenuLink
                          key={store.city}
                          closeOnClick
                          render={<Link href={store.href} />}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-zinc-50"
                        >
                          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white">
                            <MapPin className="size-4 text-sky-600" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-zinc-950">
                              {store.city}
                            </p>
                            <p className="text-[13px] text-zinc-600">{store.address}</p>
                            <p className="mt-0.5 text-xs font-medium text-sky-700">
                              {store.hours}
                            </p>
                          </div>
                        </NavigationMenuLink>
                      ))}
                      <NavigationMenuLink
                        closeOnClick
                        render={<Link href="/showrooms" />}
                        className="mt-2 flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-100"
                      >
                        <span>View All Showrooms &amp; Dealers</span>
                        <ArrowRight className="size-3.5 text-sky-600" />
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right: Actions (Search, Wishlist, Cart, Showroom CTA) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={toggleSearch}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className={cn(
                "size-9 rounded-full border-zinc-200 bg-zinc-50/90 p-0 text-zinc-800 transition-all hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 sm:size-10 xl:h-10 xl:w-auto xl:px-3.5",
                searchOpen && "border-sky-300 bg-sky-50 text-sky-700"
              )}
            >
              <Search className="size-4" />
              <span className="hidden whitespace-nowrap text-sm font-medium text-zinc-600 xl:inline">
                Search...
              </span>
              <kbd className="hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-zinc-500 xl:inline">
                ⌘K
              </kbd>
            </Button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-lg" }),
                "relative hidden size-9 rounded-full border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 hover:text-zinc-950 min-[360px]:inline-flex sm:size-10"
              )}
            >
              <Heart className="size-4 sm:size-[18px]" />
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-zinc-950 px-1 text-[11px] font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            </Link>

            <Button
              type="button"
              variant="outline"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart (${cartCount} items)`}
              aria-expanded={cartOpen}
              className="h-9 gap-1.5 rounded-full border-zinc-200 bg-white px-2.5 text-zinc-900 hover:bg-zinc-100 hover:text-zinc-950 sm:h-10 sm:gap-2 sm:px-3.5"
            >
              <ShoppingBag className="size-4 text-sky-600 sm:size-[18px]" />
              <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline lg:hidden xl:inline">
                Cart
              </span>
              <Badge className="h-4.5 min-w-4.5 justify-center rounded-full bg-zinc-950 px-1 text-[11px] font-bold text-white tabular-nums sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
                {cartCount}
              </Badge>
            </Button>

            {/* Hover More Navigation Menu (3-line button, desktop only) */}
            <div
              ref={moreRef}
              onMouseEnter={openMoreMenu}
              onMouseLeave={scheduleCloseMoreMenu}
              className="relative hidden lg:block"
            >
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-label="More menu"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={cn(
                  "flex h-9 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 transition-all sm:h-10 sm:px-2.5",
                  moreOpen
                    ? "border-sky-400 bg-sky-50/70 text-sky-600 shadow-2xs"
                    : "border-zinc-200 bg-white text-sky-600 hover:border-sky-300 hover:bg-sky-50/50"
                )}
              >
                <Menu className="size-4 text-sky-500" />
                <span className="text-[10px] font-semibold leading-none text-sky-600">
                  More
                </span>
              </button>

              {moreOpen && (
                <div className="animate-in fade-in slide-in-from-top-1 duration-150 absolute top-full right-0 z-50 pt-2">
                  <div
                    role="menu"
                    className="w-56 rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-xl shadow-zinc-950/10"
                  >
                    <Link
                      href="/flash-sales"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-sky-50/70 hover:text-zinc-950"
                    >
                      <ShoppingBag className="size-4.5 shrink-0 text-sky-500" />
                      <span>Flash sales</span>
                    </Link>

                    <Link
                      href="/special-offers"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-sky-50/70 hover:text-zinc-950"
                    >
                      <ShoppingCart className="size-4.5 shrink-0 text-sky-500" />
                      <span>Special Offers</span>
                    </Link>

                    <Separator className="my-1.5 bg-zinc-100" />

                    <Link
                      href="/track-order"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-sky-50/70 hover:text-zinc-950"
                    >
                      <Info className="size-4.5 shrink-0 text-sky-500" />
                      <span>Delivery</span>
                    </Link>

                    <Link
                      href="/showrooms"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-sky-50/70 hover:text-zinc-950"
                    >
                      <MapPin className="size-4.5 shrink-0 text-sky-500" />
                      <span>Store Locations</span>
                    </Link>

                    <a
                      href="https://wa.me/8801755696029"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-emerald-50/70 hover:text-zinc-950"
                    >
                      <MessageCircle className="size-4.5 shrink-0 text-emerald-500" />
                      <span>WhatsApp</span>
                    </a>

                    <Link
                      href="#contact-us"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-sky-50/70 hover:text-zinc-950"
                    >
                      <Mail className="size-4.5 shrink-0 text-sky-500" />
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Smooth Expandable Search Bar */}
        {searchOpen && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-200 absolute inset-x-0 top-full border-b border-zinc-200 bg-white/98 shadow-xl shadow-zinc-950/5 backdrop-blur-xl">
            <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigateToSearch(searchQuery);
                }}
                className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50/80 p-1.5 pl-4 transition-colors focus-within:border-sky-400 focus-within:bg-white"
              >
                <Search className="size-4 shrink-0 text-sky-600" />
                <Input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search GREE ACs, KONKA TVs, portable equipment..."
                  className="h-8 border-0 bg-transparent px-1 text-sm text-zinc-950 shadow-none placeholder:text-zinc-400 focus-visible:ring-0"
                />
                {searchQuery && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="rounded-full text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="size-3.5" />
                  </Button>
                )}
                <Button
                  type="submit"
                  className="h-8 rounded-full bg-zinc-950 px-4 text-xs font-semibold whitespace-nowrap text-white hover:bg-zinc-800"
                >
                  Search
                </Button>
              </form>

              <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium whitespace-nowrap text-zinc-500">
                  Trending:
                </span>
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      navigateToSearch(term);
                    }}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs whitespace-nowrap text-zinc-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}
