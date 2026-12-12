"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faPeopleRoof,
  faRightFromBracket,
  faSquareParking,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const navigation = [
  { name: "Översikt", href: "/", icon: <FontAwesomeIcon icon={faHouse} /> },
  { name: "Parkeringsplatser", href: "/parkering", icon: <FontAwesomeIcon icon={faSquareParking} /> },
  { name: "Boende", href: "/boende", icon: <FontAwesomeIcon icon={faPeopleRoof} /> },
];

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="flex items-center justify-between bg-brand px-5 py-4 text-white md:hidden">
        <h1 className="text-3xl font-bold tracking-tight">
          <Link href="/">platsa<span className="text-primary-light">.</span></Link>
        </h1>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Öppna meny"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-lg transition hover:bg-white/10">
          <FontAwesomeIcon icon={faBars} className="text-xl" />
        </button>
      </header>

      {menuOpen && (
        <button
          type="button"
          aria-label="Stäng meny"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex min-h-screen w-72 flex-col bg-brand px-5 py-7 text-white transition-transform duration-300 md:static md:z-auto md:min-h-screen md:w-64 md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}>
        <div className="mb-12 flex items-start justify-between px-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              <Link href="/">platsa<span className="text-primary-light">.</span></Link>
            </h1>
            <p className="mt-1 text-sm text-white/70">Digital parkeringshantering för BRF</p>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Stäng meny"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10 hover:text-white md:hidden">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {navigation.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavigation}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-md font-medium transition ${
                  active ? "bg-white text-brand" : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}>
                <span className="flex w-5 justify-center text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/20 pt-5">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-md font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
            <span className="flex w-5 justify-center text-lg">
              <FontAwesomeIcon icon={faRightFromBracket} />
            </span>
            Logga ut
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
