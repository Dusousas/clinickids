"use client";

import React, { useEffect, useState, JSX } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar(): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const router = useRouter();
  const pathname = usePathname(); // ✅ substitui router.pathname

  useEffect(() => {
    if (isOpen) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");

    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  const scrollToSection = (sectionId: string): void => {
    if (!sectionId) return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavigation = (path: string, section?: string | null): void => {
    setIsOpen(false);

    // se vai navegar para outra rota, salva a seção pra scroll após trocar de página
    if (path && path !== pathname) {
      if (section) sessionStorage.setItem("scrollToSection", section);
      router.push(path);
      return;
    }

    // mesma rota: só rola até a seção
    if (section) scrollToSection(section);
  };

  // ✅ pós-navegação: se tiver seção salva, rola nela
  useEffect(() => {
    const sectionToScroll = sessionStorage.getItem("scrollToSection");
    if (!sectionToScroll) return;

    sessionStorage.removeItem("scrollToSection");

    // dá um respiro pro DOM montar após route change
    const t = setTimeout(() => scrollToSection(sectionToScroll), 100);
    return () => clearTimeout(t);
  }, [pathname]);

  // ✅ Detecta seção ativa SOMENTE na Home
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["home", "services", "plans", "portfolio", "faq"];

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (!el) continue;

        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;

        if (scrollY >= top && scrollY < bottom) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const menuItems = [
    { name: "Início", section: "main", path: "/" },
    { name: "Serviços", section: "services", path: "/" },
    { name: "Sobre nós", section: "about", path: "/" },
    { name: "Galeria", section: "galeria", path: "/" },
    { name: "Contato", section: "contato", path: "/" },
  ];

  const renderButton = (item: (typeof menuItems)[number]) => {
    const isActive =
      (item.section && activeSection === item.section && pathname === "/") ||
      (!item.section && pathname === item.path);

    return (
      <button
        key={item.name}
        onClick={() => handleNavigation(item.path, item.section || "")}
        className={`uppercase transition-opacity cursor-pointer ${
          isActive ? "text-BlueP font-bold" : "hover:text-BlueP"
        }`}
        type="button"
      >
        {item.name}
      </button>
    );
  };

  return (
    <>
      <nav className="hidden lg:block">
        <ul className="flex gap-6 items-center text-md uppercase tracking-widest">
          {menuItems.map(renderButton)}
        </ul>
      </nav>

      {/* Menu Mobile */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl cursor-pointer text-BlueP focus:outline-none relative z-50"
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav
          className={`fixed top-0 right-0 h-screen w-full bg-white shadow-md z-40 flex flex-col items-center justify-center transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <ul className="flex flex-col items-center gap-8 text-lg text-black">
            {menuItems.map(renderButton)}
          </ul>
        </nav>
      </div>
    </>
  );
}
