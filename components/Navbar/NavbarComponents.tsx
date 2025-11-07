"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";

import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import clsx from "clsx";

import nacc from "@/app/assets/logo/nacc-nba.png";
import logo from "@/app/assets/logo/logo-white.png";

type NavbarItemData = {
  label: string;
  href: string;
};

export type NavbarMenuData = {
  label: string;
  position?: "left" | "right";
  items: NavbarItemData[];
};

export function Navbar({ menus = [] }: { menus?: NavbarMenuData[] }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const leftMenus = React.useMemo(
    () => menus.filter((menu) => menu.position === "left"),
    [menus]
  );

  const rightMenus = React.useMemo(
    () => menus.filter((menu) => menu.position !== "left"),
    [menus]
  );

  const handleMobileLinkClick = React.useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <div className="screen flex h-20 items-center justify-between px-2 xl:h-30 xl:px-4">
        <div className="flex items-center">
          <Link href="/" className="mr-2  flex items-center space-x-2 xl:mr-6">
            <Image
              src={logo}
              alt="College Logo"
              width={200}
              height={120}
              priority
              unoptimized={false}
              className="w-200 xl:w-100 h-20 object-contain"
            />
          </Link>
        </div>

        {/* Desktop */}
        <div className="hidden flex-col items-end flex-1 space-x-6 relative z-40 xl:flex">
          <div className="flex items-center space-x-4">
            <Image
              src={nacc}
              alt="College Logo"
              width={320}
              height={120}
              priority
              unoptimized={false}
              className="w-auto xl:w-40 h-auto object-contain"
            />
            <Link
              href="/student-login"
              className="ml-2 inline-flex items-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              aria-label="Student login"
            >
              Student Login
            </Link>
          </div>
          <nav className="flex w-full items-center justify-end space-x-6">
            <div className="flex items-center space-x-6">
              {leftMenus.map((menu) => (
                <NavbarMenu
                  key={`desktop-left-${menu.label}`}
                  label={menu.label}
                  position="left"
                  items={menu.items}
                />
              ))}
            </div>
            <div className="flex items-center space-x-6">
              {rightMenus.map((menu) => (
                <NavbarMenu
                  key={`desktop-right-${menu.label}`}
                  label={menu.label}
                  position="right"
                  items={menu.items}
                />
              ))}
            </div>
          </nav>
        </div>

        {/* Mobile hamburger */}
        <div className="xl:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-white hover:bg-white/10 hover:cursor-pointer p-1 xl:p-2 transition-all duration-300"
            aria-label="Open mobile menu"
          >
            <Bars3Icon className="h-5 w-5 xl:h-6 xl:w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation page */}
      <div
        className={clsx(
          "xl:hidden fixed inset-0 w-screen bg-black/95 border-t border-white/10 shadow-lg transition-all duration-300 z-50",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        )}
        aria-hidden={!isMobileMenuOpen}
      >
        <button
          className="absolute top-2 right-2 xl:top-4 xl:right-4 text-white p-1 xl:p-2 rounded-md hover:bg-white/10 hover:cursor-pointer transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close mobile menu"
        >
          <XMarkIcon className="h-5 w-5 xl:h-6 xl:w-6" />
        </button>

        <nav className="flex flex-col px-4 md:px-10 py-12 xl:py-16 h-full justify-start overflow-y-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {menus.map((menu, menuIndex) => (
              <AccordionItem
                key={`mobile-${menu.label}`}
                value={`menu-${menuIndex}`}
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white">
                  {menu.label}
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                  <div className="flex flex-col space-y-2">
                    {menu.items.map((item) => (
                      <Link
                        key={`${menu.label}-${item.href}`}
                        href={item.href}
                        className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
                        onClick={handleMobileLinkClick}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </nav>
      </div>
    </>
  );
}

export function NavbarMenu({
  label,
  position = "right",
  items,
}: {
  label: string;
  position?: "left" | "right";
  items: NavbarItemData[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Desktop dropdown only (mobile handled by Accordion wrapper)
  // If the menu only has one item and its label matches the menu label,
  // render a plain link (no dropdown) to avoid redundancy.
  const isSingleDirectLink = items.length === 1 && items[0].label === label;

  if (isSingleDirectLink) {
    return (
      <div className="relative z-40">
        <NavbarLink href={items[0].href}>{label}</NavbarLink>
      </div>
    );
  }

  return (
    <Menu as="div" className="relative z-40">
      {({ open }) => (
        <>
          <MenuButton
            className="text-sm xl:text-base flex items-center justify-between w-full text-white py-2 transition-all duration-300 ease-in-out xl:w-auto cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={toggleMenu}
          >
            {label}
            <ChevronDownIcon
              className={clsx(
                "ml-1 h-4 w-4 transition-transform duration-300  ease-in-out",
                isOpen || open ? "rotate-180" : "rotate-0"
              )}
              aria-hidden="true"
            />
          </MenuButton>
          <MenuItems
            className={clsx(
              "pt-0 absolute z-50 min-w-[200px] max-w-[280px] bg-black/90 p-2 shadow-lg border-b border-white/20",
              "transition-all duration-300 ease-in-out transform origin-top",
              position === "left" ? "left-0 top-full" : "right-0 top-full",
              isOpen || open
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
            )}
            static={isOpen}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {items.map((item) => (
              <NavbarItem
                key={`${label}-${item.href}`}
                href={item.href}
                label={item.label}
              />
            ))}
          </MenuItems>
        </>
      )}
    </Menu>
  );
}

NavbarMenu.displayName = "NavbarMenu";

export function NavbarItem({ href, label }: { href: string; label?: string }) {
  return (
    <MenuItem>
      {({ focus }) => (
        <Link
          href={href}
          className={clsx(
            "block px-2 py-2 border-t border-white/20 shadow-lg transition-all duration-300 ease-in-out text-sm xl:text-sm",
            focus
              ? "bg-white/10 text-white transform translate-x-1"
              : "text-gray-300 hover:text-white hover:bg-white/5 hover:transform hover:translate-x-1"
          )}
        >
          {label}
        </Link>
      )}
    </MenuItem>
  );
}

export function NavbarLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block text-white hover:text-white  py-2 text-sm xl:text-base transition-colors w-full xl:w-auto"
    >
      {children}
    </Link>
  );
}
