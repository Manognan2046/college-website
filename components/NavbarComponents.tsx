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



{/*Image Imports */}
import nacc from '@/public/logo/nacc-nba.png'

export function Navbar({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-0 bg-gradient-to-b from-black/80 to-transparent">
      <div className="screen flex h-20 xl:h-30 items-center justify-between px-2 xl:px-4">
        <div className="flex items-center">
          <Link href="/" className="mr-2 xl:mr-6 flex items-center space-x-2">
            <Image
              src="/logo/logo.jpg"
              alt="College Logo"
              width={320}
              height={120}
              priority
              quality={100}
              unoptimized={false}
              className="w-auto xl:w-100 h-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop */}
        <div className="hidden xl:flex flex-col items-end flex-1 space-x-6 relative">
          <Image
            src={nacc}
            alt="College Logo"
            width={320}
            height={120}
            priority
            quality={100}
            unoptimized={false}
            className="w-auto xl:w-40 h-auto object-contain"
          />
          <nav className="flex items-center space-x-6">{children}</nav>
        </div>

        {/* Mobile Button */}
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

      {/* Mobile Navigation */}
      <div
        className={clsx(
          "xl:hidden fixed inset-0 z-50 w-screen bg-black/95 border-t border-white/10 shadow-lg transition-all duration-300",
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
          <Accordion type="single" collapsible className="w-full">
            {React.Children.map(children, (child, index) => {
              if (
                React.isValidElement(child) &&
                ((child.type as any).displayName === "NavbarMenu" ||
                  (child.type as any).name === "NavbarMenu")
              ) {
                const menu = child as React.ReactElement<any>;
                const label = menu.props.label;
                const items = React.Children.toArray(
                  menu.props.children
                ).filter(Boolean);
                return (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{label}</AccordionTrigger>
                    <AccordionContent>
                      {items.map((c: any, idx: number) => {
                        if (React.isValidElement(c)) {
                          const href =
                            (c.props as any)?.href ||
                            (c.props as any)?.to ||
                            "#";
                          const text = (c.props as any)?.children;
                          return (
                            <Link
                              key={idx}
                              href={href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block w-full py-2 px-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors"
                            >
                              {text}
                            </Link>
                          );
                        }
                        return null;
                      })}
                    </AccordionContent>
                  </AccordionItem>
                );
              }
              // Plain link (NavbarLink)
              return (
                <div
                  key={index}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="border-b border-white/10"
                >
                  {child}
                </div>
              );
            })}
          </Accordion>
        </nav>
      </div>
    </header>
  );
}

export function NavbarMenu({
  label,
  children,
  position = "right",
}: {
  label: string;
  children: React.ReactNode;
  position?: "left" | "right";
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
  return (
    <Menu as="div" className="relative">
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
              "pt-0 absolute min-w-[200px] max-w-[280px] bg-black/90 p-2 shadow-lg border-b border-white/20",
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
            {children}
          </MenuItems>
        </>
      )}
    </Menu>
  );
}

NavbarMenu.displayName = "NavbarMenu";

export function NavbarItem({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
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
          {children}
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
