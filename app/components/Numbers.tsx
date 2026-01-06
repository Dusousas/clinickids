"use client";

import React from "react";
import { motion } from "framer-motion";

type NumberItem = {
  value: string | number;
  title: string;
  desc: string;
};

export default function Numbers() {
  const items: NumberItem[] = [
    { value: 10, title: "Anos de experiência", desc: "Lorem ipsum dolor sit." },
    { value: 250, title: "Crianças atendidas", desc: "Lorem ipsum dolor sit." },
    { value: 12, title: "Especialistas", desc: "Lorem ipsum dolor sit." },
  ];

  return (
    <section className="py-20 bgNumbers">
      <div className="maxW">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mx-auto">
          {items.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="w-full">
              <motion.div
                initial={{ y: -140, opacity: 0, scale: 0.92 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 12,
                  mass: 1.1,
                  delay: idx * 0.18, // ✅ cai em sequência
                }}
                className="h-50 w-50 outline rounded-full mx-auto flex justify-center items-center"
              >
                <h3 className="text-6xl font-black">{item.value}</h3>
              </motion.div>

              <h3 className="text-center mt-2 uppercase text-2xl font-semibold tracking-wider">
                {item.title}
              </h3>

              <p className="text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
