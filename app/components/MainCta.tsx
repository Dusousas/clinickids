"use client";

import React from "react";

export default function MainCta() {
  return (
    <>
      <section className="BgMainCta py-8">
        <div className="maxW flex flex-col items-center justify-between lg:flex-row">
          <h2 className="text-white text-2xl font-medium text-center lg:max-w-[600px] lg:text-left">Cada criança é única. Nosso cuidado acompanha cada etapa do desenvolvimento.</h2>
          <div className="flex mt-6 justify-center items-center">
            <a className="outline py-3 px-8 uppercase hover:bg-white hover:text-roxop" href="">Conheça nossos atendimentos</a>
          </div>
        </div>
      </section>
    </>
  );
}
