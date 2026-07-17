/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/app/assets/img/logo_cyan.png";
import { ArrowDown, Menu, X } from "lucide-react";

interface SubmenuItem {
  id?: number;
  name: string;
  path: string;
}

interface NavLink {
  id: number;
  name: string;
  path: string;
  submenu?: SubmenuItem[];
}

const Header = () => {
  const pathname = usePathname() ?? "";
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [submenuOpen, setSubmenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
    const [currentPath, setCurrentPath] = useState<string>(pathname);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navlinks: NavLink[] = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About us", path: "/about" },
    {
      id: 3,
      name: "Services",
      path: "/services",
      // submenu: [
      //   { name: "Visit Visa", path: "/visit_visa" },
      //   { name: "student Visa", path: "/student_visa" },
      //   { name: "Work Visa", path: "/workv_visa" },
      // ],
    },
    { id: 4, name: "Countries", path: "/countries" },
    { id: 5, name: "Student Hub", path: "/student-hub" },
  ];

  const submenu: SubmenuItem[] = [
    { id: 1, name: "News", path: "/news" },
    { id: 2, name: "Contact", path: "/contact" },
  ];


  return (
    <header
      className={`rounded-b-3xl fixed top-0 min-w-full z-50 bg-white transition-all duration-500 ease-in-out
    transform ${
      scrolled
        ? "drop-shadow-md backdrop-blur-2xl border-none"
        : "drop-shadow-sm"
    } `}
    >
      <div className="bg-[#00ffff] lg:px-20 lg:py-5 py-2 px-10 text-blue-900 flex  flex-wrap lg:justify-between justify-center">
        <div className="flex items-center gap-5 relative ">
          {submenu.map(({ id, name, path }) => (
            <Link
              key={id}
              href={path}
              className={`lg:text-md text-xs relative underline-animation ${
                pathname === path ? "border-b-2 border-whitey" : ""
              }`}
            >
              {name}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap justify-center items-center lg:gap-6 gap-x-5 lg:text-md text-xs">
          <a href="mailto:info@srikvt.lk">info@srijvt.lk</a>
          <a href="tel:+447427269151">Wimal: +44 7427 269151</a>
          <a href="tel:+94776516747">Sri: +94 77 651 6747</a>
        </div>
      </div>
      <div className="lg:px-20 px-10 lg:py-5 py-1 flex justify-between items-center text-primary">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={logo}
            alt="SRI JVT Consultancy logo"
            className="lg:w-24 w-20 lg:rounded-2xl rounded-xl"
          />

          <h3 className="lg:text-3xl text-base font-bold">
            SRI JVT
            <br />
            Consultancy
          </h3>
        </Link>
        <div className="items-center gap-10 text-base font-medium lg:flex hidden">
          {navlinks.map(({ id, name, path, submenu }) => {
            const active =
              (name === "Happenings" &&
                (currentPath === "/news" ||
                  currentPath === "/events" ||
                  currentPath.startsWith("/past_events") ||
                  currentPath.startsWith("/news"))) ||
              (name === "Countries" && currentPath.startsWith("/countries"));
            return (
              <div key={id} className="group relative">
                <Link
                  href={path}
                  className={`relative underline-animation flex items-center gap-1 ${
                    pathname === path || pathname.startsWith(path + "/")
                      ? "border-b-4 border-primary"
                      : ""
                  }`}
                >
                  {name}
                  {submenu && (
                    <ArrowDown className="mt-1 transform transition-transform duration-500 ease-in-out group-hover:rotate-180" />
                  )}
                </Link>

                {submenu && (
                  <div className="absolute top-full w-full left-0 mt-10 bg-white text-black rounded shadow-lg border border-slate-200 transform transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 z-50 min-w-max">
                    <ul className="py-2 px-6 space-y-2">
                      {submenu.map((item, index) => (
                        <li
                          key={index}
                          className="px-3 py-1 font-semibold relative underline-animation border-primary "
                        >
                          <Link
                            href={item.path}
                            className="hover:text-primary w-full transition-colors duration-300 "
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
          <Link href={"/contact"} className="system-btn">
            Book appointment
          </Link>
        </div>
        <Menu
          className="lg:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(true)}
        />
        <div
          className={`fixed lg:hidden top-0 right-0 min-h-screen w-full max-w-full bg-overlay/60 z-50 transform transition-transform duration-500 ease-in-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="w-3/4 min-h-screen bg-overlay transition-transform duration-700 fixed right-0">
            <div className="flex justify-end items-center p-5 px-10">
              <X
                className={`text-2xl cursor-pointer text-ternary font-semibold`}
                onClick={() => setMenuOpen(false)}
              />
            </div>
            <ul className="text-ternary text-center font-semibold flex flex-col items-center justify-center gap-5 px-5">
              {navlinks.map(({ id, name, path, submenu }) => (
                <li key={id}>
                  {submenu ? (
                    <div className="">
                      <button
                        className="flex pl-8 items-center relative underline-animation justify-center gap-2 cursor-pointer hover:text-white"
                        onClick={() => setSubmenuOpen(!submenuOpen)}
                      >
                        {name}
                        <ArrowDown
                          className={`mt-1 transform transition-transform duration-500 ease-in-out ${
                            submenuOpen ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </button>
                      <ul
                        className={`overflow-hidden bg-ternary text-center rounded-md transition-all duration-1000 ease-in-out flex flex-col gap-3 ${
                          submenuOpen
                            ? "max-h-40 opacity-100 my-5 py-2 mb-0"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        {submenu.map((item, index) => (
                          <div key={index} className="px-5 py-3">
                            <Link
                              className="hover:border-b-2 text-overlay border-b-white relative underline-animation py-2"
                              key={index}
                              href={item.path}
                              onClick={() => {
                                setMenuOpen(false);
                                setSubmenuOpen(false);
                              }}
                            >
                              {item.name}
                            </Link>
                          </div>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={path}
                      onClick={() => {
                        setMenuOpen(false);
                        setSubmenuOpen(false);
                      }}
                      className="block relative underline-animation"
                    >
                      {name}
                    </Link>
                  )}
                </li>
              ))}
              <button className="text-left mt-5">
                <Link
                  className="bg-ternary text-overlay px-3 py-2 rounded"
                  href={"/contact"}
                  onClick={() => {
                    setMenuOpen(false);
                    setSubmenuOpen(false);
                  }}
                >
                  Contact us
                </Link>
              </button>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
