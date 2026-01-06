"use client";

import React, { useRef, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

type Testimonial = { text: string; name: string };

export default function Depoimentos() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  const depoimentos: Testimonial[] = [
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, nulla pariatur mollitia ipsam labore, dolorum sed numquam, dolores deserunt quaerat quos quia tempora. Rem, veritatis placeat illo beatae est provident.",
      name: "Eduardo Sousa",
    },
    {
      text: "Atendimento impecável e muito acolhedor. Minha filha evoluiu demais e a equipe é extremamente cuidadosa.",
      name: "Mariana Alves",
    },
    {
      text: "Ambiente seguro, profissionais excelentes e um acompanhamento que realmente faz diferença no dia a dia.",
      name: "Rafael Lima",
    },
  ];

  return (
    <>
      <section className="py-20 bgNumbers">
        <div className="maxW">
          <div className="w-30 h-30 outline-2 rounded-full flex justify-center items-center mx-auto">
            <FaQuoteLeft className="text-5xl" />
          </div>

          <Swiper
            onSwiper={(s) => (swiperRef.current = s)}
            onSlideChange={(s) => setActive(s.activeIndex)}
            slidesPerView={1}
            spaceBetween={0}
            loop
          >
            {depoimentos.map((d, i) => (
              <SwiperSlide key={`${d.name}-${i}`}>
                <h2 className="text-center mt-8 text-xl lg:text-3xl">{d.text}</h2>
                <div className="border-b-2 border-white w-[100px] mx-auto mt-8" />
                <p className="text-center mt-4 uppercase lg:text-xl">{d.name}</p>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* BOTÃO PARA PASSAR PARA O LADO O SLIDE */}
          <div className="flex justify-center gap-3 mx-auto mt-10">
            {depoimentos.map((_, i) => {
              const isActive = i === active;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ir para depoimento ${i + 1}`}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={[
                    "h-3 w-10 outline transition-transform duration-300 cursor-pointer ease-out",
                    isActive ? "-translate-y-4" : "translate-y-0",
                  ].join(" ")}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
