"use client";

import React, { useMemo, useState } from "react";

type InfoCard = { title: string; desc: string; icon: React.ReactNode };
type TabKey = "overview" | "mission";

export default function About() {
    const [tab, setTab] = useState<TabKey>("overview");

    const content = useMemo(() => {
        const overview = {
            heading: "Nossa filosofia é aprender brincando, oferecendo um ambiente estimulante para as crianças.",
            cards: [
                {
                    title: "Sessões em período integral",
                    desc: "Rotina estruturada com acolhimento, estímulos e acompanhamento do desenvolvimento.",
                    icon: (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="2" />
                            <path d="M5 5h4M5 5v4" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    ),
                },
                {
                    title: "Aulas variadas",
                    desc: "Atividades lúdicas e terapêuticas para estimular linguagem, motor, social e cognição.",
                    icon: (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M7 7h10v4H7V7Z" stroke="currentColor" strokeWidth="2" />
                            <path d="M7 13h4v4H7v-4Z" stroke="currentColor" strokeWidth="2" />
                            <path d="M13 13h4v4h-4v-4Z" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    ),
                },
            ] as InfoCard[],
        };

        const mission = {
            heading: "Nossa missão é cuidar do desenvolvimento infantil com um atendimento humanizado e individualizado.",
            cards: [
                {
                    title: "Atendimento humanizado",
                    desc: "Escuta ativa, acolhimento e planos terapêuticos alinhados à realidade da família.",
                    icon: (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M12 21s-7-4.35-9.5-8.5C.5 9.5 2.5 6 6.5 6c2 0 3.5 1.2 4.5 2.5C12 7.2 13.5 6 15.5 6c4 0 6 3.5 4 6.5C19 16.65 12 21 12 21Z" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    ),
                },
                {
                    title: "Evolução com acompanhamento",
                    desc: "Metas claras, registros e devolutivas para acompanhar resultados e próximos passos.",
                    icon: (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M4 19V5" stroke="currentColor" strokeWidth="2" />
                            <path d="M4 19h16" stroke="currentColor" strokeWidth="2" />
                            <path d="M7 15l3-3 3 2 4-5" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    ),
                },
            ] as InfoCard[],
        };

        return tab === "overview" ? overview : mission;
    }, [tab]);

    return (
        <section id="about" className="bg-[#F5F5F5] py-20">
            <div className="maxW flex flex-col items-center justify-center lg:flex-row gap-10">
                <article className="w-full lg:w-1/2">
                    <div className="flex items-end gap-2 ">
                        <TabButton active={tab === "overview"} onClick={() => setTab("overview")} label="Sobre nós" />
                        <TabButton active={tab === "mission"} onClick={() => setTab("mission")} label="Nossa missão" />
                    </div>

                    <div className="mt-10">
                        <h2 className="text-roxop text-3xl md:text-4xl font-light">{content.heading}</h2>

                        <div className="mt-10 space-y-8">
                            {content.cards.map((c) => (
                                <div key={c.title} className="flex gap-6 items-start">
                                    <div className="shrink-0">
                                        <div className="w-16 h-16 rounded-full bg-laranjap flex items-center justify-center">{c.icon}</div>
                                    </div>

                                    <div>
                                        <h4 className="text-roxop text-xl font-medium">{c.title}</h4>
                                        <p className="mt-2 text-[#A0A0A0] leading-relaxed max-w-md">{c.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </article>

                <article className="w-full lg:w-1/2">
                    <img src="/galeria1.jpg" alt="" />
                </article>

            </div>
        </section>
    );
}

function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={[
                "relative px-6 py-3 text-sm border-b border-[#A0A0A0]/30 cursor-pointer md:text-base uppercase font-mono mx-auto lg:mx-0",
                "transition-colors select-none",
                active ? "bg-laranjap text-white" : "text-[#A0A0A0] hover:text-white hover:bg-laranjap",
            ].join(" ")}
        >
            {label}
            {active && (
                <span
                    className="absolute left-1/2 -bottom-[10px] -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-laranjap"
                />
            )}
        </button>
    );
}
