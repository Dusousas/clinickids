"use client";

import { FaInstagramSquare } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="py-10 bg-white">
        <div className="maxW">

          <div className="mb-6 flex gap-4 justify-center items-center">
            <FaInstagramSquare className="text-4xl text-laranjap" />
            <FaInstagramSquare className="text-4xl text-laranjap" />
            <FaInstagramSquare className="text-4xl text-laranjap" />
            <FaInstagramSquare className="text-4xl text-laranjap" />

          </div>
          <p className="text-center text-laranjap">Todos os direitos reservados</p>
        </div>
      </footer>
    </>
  );
}
