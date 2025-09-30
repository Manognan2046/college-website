"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";

export function Navbar({ children }: { children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 w-full border-0 bg-gradient-to-b from-black/80 to-transparent">
      <div className="screen flex h-25 items-center justify-between px-4">
        <div className="flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image
              src="/logo/logo.jpg"
              alt="College Logo"
              width={240}
              height={80}
              priority
              quality={100}
              unoptimized={false}
              className="h-20 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="relative">
          <nav className="flex items-center space-x-6">{children}</nav>
        </div>
      </div>
    </header>
  );
}

export function NavbarMenu({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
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

  return (
    <Menu
      as="div"
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {({ open }) => (
        <>
          <MenuButton className="flex items-center text-white hover:bg-white/10 px-3 py-2 transition-colors">
            {label}
            <ChevronDownIcon className="ml-1 h-4 w-4" aria-hidden="true" />
          </MenuButton>
          <MenuItems
            className="absolute right-0 top-full min-w-[200px] bg-black/90 p-2 shadow-lg border border-white/10"
            static={isOpen}
          >
            {children}
          </MenuItems>
        </>
      )}
    </Menu>
  );
}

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
            "block px-1 py-2 text-sm transition-colors",
            focus ? "bg-white/10 text-white" : "text-gray-300 hover:text-white"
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
      className="text-white hover:text-white hover:bg-white/10 px-1 py-2 text-sm transition-colors"
    >
      {children}
    </Link>
  );
}
