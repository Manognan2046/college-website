"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-0 bg-gradient-to-b from-black/80 to-transparent">
      <div className="screen flex h-14 items-center justify-between px-4">
        {/* Logo (Left) */}
        <div className="flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image
              src="/next.svg"
              alt="College Logo"
              width={120}
              height={40}
              priority
              className="h-8 w-auto"
            />
          </Link>
        </div>

        {/* Navigation Menu */}
        <div className="relative">
          <nav className="flex items-center space-x-6">
            <Link
              href="/"
              className="text-white hover:bg-white/10 px-3 py-2 transition-colors"
            >
              Home
            </Link>

            <Menu as="div" className="relative">
              <MenuButton className="flex items-center text-white hover:bg-white/10 px-3 py-2 transition-colors">
                About
                <ChevronDownIcon className="ml-1 h-4 w-4" aria-hidden="true" />
              </MenuButton>

              <MenuItems className="absolute right-0 top-full min-w-[200px] max-w-[250px] bg-black/90 p-4 shadow-lg origin-top-right">
                <MenuItem>
                  <Link
                    href="/about/about-us"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    About Us
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/about/history"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Our History
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/about/faculty"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Faculty
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/about/campus"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Campus
                  </Link>
                </MenuItem>
              </MenuItems>
            </Menu>

            <Menu as="div" className="relative">
              <MenuButton className="flex items-center text-white hover:bg-white/10 px-3 py-2 transition-colors">
                Programs
                <ChevronDownIcon className="ml-1 h-4 w-4" aria-hidden="true" />
              </MenuButton>

              <MenuItems className="absolute right-0 top-full min-w-[200px] max-w-[250px] bg-black/90 p-4 shadow-lg origin-top-right">
                <MenuItem>
                  <Link
                    href="/programs/undergraduate"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Undergraduate
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/programs/graduate"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Graduate
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/programs/online"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Online Learning
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    href="/programs/continuing"
                    className="block px-3 py-2 text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Continuing Education
                  </Link>
                </MenuItem>
              </MenuItems>
            </Menu>
          </nav>
        </div>
      </div>
    </header>
  );
}
