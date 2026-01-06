"use client";

import React, { useState } from "react";

type ServiceItem = {
    title: string;
    description: string;
    bgClass: string; // sua classe tipo bgService1, bgService2...
};

const services: ServiceItem[] = [
    {
        title: "Terapia Ocupacional",
        description:
            "Auxilia no desenvolvimento das habilidades motoras, sensoriais e funcionais da criança, promovendo mais autonomia, independência e qualidade de vida no dia a dia.",
        bgClass: "bgService1",
    },
    {
        title: "Fonoaudiologia",
        description:
            "Atua na comunicação, linguagem, fala, audição e alimentação, ajudando a criança a se expressar melhor e a se desenvolver de forma saudável.",
        bgClass: "bgService1",
    },
    {
        title: "Fisioterapia",
        description:
            "Trabalha o desenvolvimento motor, postura, equilíbrio e movimentos, contribuindo para uma melhor funcionalidade e desempenho físico da criança.",
        bgClass: "bgService1",
    },
    {
        title: "Psicologia",
        description:
            "Oferece suporte emocional e comportamental, ajudando a criança a lidar com emoções, desafios sociais, familiares e escolares de forma saudável.",
        bgClass: "bgService1",
    },
    {
        title: "Fundamentos Esportivos",
        description:
            "Estimula o desenvolvimento físico, coordenação motora, disciplina e socialização por meio de atividades esportivas adaptadas à infância.",
        bgClass: "bgService1",
    },
        {
        title: "Nutrição Infantil",
        description:
            "Acompanha e orienta hábitos alimentares saudáveis, contribuindo para o crescimento, desenvolvimento e bem-estar da criança.",
        bgClass: "bgService1",
    },

];

function ServiceCard({
    item,
    isOpen,
    onToggle,
}: {
    item: ServiceItem;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onToggle}
            className={[
                "group relative cursor-pointer w-full text-left overflow-hidden rounded-2xl",
                "min-h-[420px] p-8 flex items-end",
                "bg-cover bg-center",
                "transition-transform duration-300 hover:-translate-y-1",
                "focus:outline-none focus:ring-2 focus:ring-roxop/40",
                item.bgClass,
            ].join(" ")}
        >
            {/* Overlay correta (fica em cima do BG e abaixo do conteúdo) */}
            <div className="absolute inset-0 bg-black/55 transition-opacity duration-300 group-hover:bg-black/75" />
            <img className="absolute top-10 z-20" src="/slide1/slider_icon12.png" alt="" />

            {/* Conteúdo (sempre acima da overlay) */}
            <div className="relative z-10 w-full">
                {/* Título sempre visível */}
                <h2 className="text-white text-xl font-semibold uppercase">
                    {item.title}
                </h2>
                <div className="border border-white mt-4" />

                <div
                    className={[
                        "mt-4 text-white/90 text-sm leading-relaxed",
                        "max-h-0 overflow-hidden opacity-0 translate-y-2",
                        "transition-all duration-300",
                        "group-hover:max-h-40 group-hover:opacity-100 group-hover:translate-y-0",
                        isOpen ? "max-h-40 opacity-100 translate-y-0" : "",
                    ].join(" ")}
                >
                    <p>{item.description}</p>
                </div>

                {/* Dica pequena (opcional) */}
                <h3 className="mt-4 text-xs tracking-widest font-bold group-hover:opacity-0 transition-opacity uppercase text-white">
                    Saiba mais
                </h3>
            </div>
        </button>
    );
}

export default function Services() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="services" className="py-20 bg-white">
            <div className="maxW">
                <h2 className="text-4xl font-light text-roxop text-center uppercase">
                    Nossos serviços
                </h2>

                <p className="text-center max-w-3xl mx-auto mt-4 text-[#A0A0A0]">
                    Atendimento infantil completo, com profissionais especializados e foco no
                    desenvolvimento integral de cada criança. Trabalhamos de forma
                    humanizada, respeitando as necessidades individuais e cada fase do
                    crescimento.
                </p>

                <article className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((item, idx) => (
                        <ServiceCard
                            key={item.title}
                            item={item}
                            isOpen={openIndex === idx}
                            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                        />
                    ))}
                </article>
            </div>
        </section>
    );
}
