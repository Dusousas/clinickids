"use client";

import { motion } from "framer-motion";

export default function Main() {
    return (
        <>
            <section id="main" className="BgMain h-[80vh] lg:h-[600px]">
                <div className="maxW w-full h-full flex gap-2">

                    <article className="h-full flex flex-col justify-center relative mt-8 lg:w-1/2 lg:mt-0">
                        <motion.h3
                            className="text-4xl text-laranjap text-center lg:text-left"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Clínica de atendimento infantil
                        </motion.h3>

                        <motion.h1
                            className="text-roxop text-5xl font-bold mt-2 text-center lg:text-left"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            Bem vindo à
                        </motion.h1>

                        <motion.h1
                            className="text-roxop text-4xl font-light mt-2 text-center lg:text-left"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            4Life Kids
                        </motion.h1>

                        <div>
                            <motion.img
                                className="absolute top-15 right-40"
                                src="/slide1/slider_icon10.png"
                                alt=""
                                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    rotate: 0,
                                    y: [0, -8, 0]
                                }}
                                transition={{
                                    opacity: { duration: 0.8, delay: 0.8 },
                                    scale: { duration: 0.8, delay: 0.8, type: "spring" },
                                    rotate: { duration: 0.8, delay: 0.8 },
                                    y: {
                                        duration: 2.5,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 0.8
                                    }
                                }}
                            />
                            <motion.img
                                className="absolute top-8 right-10"
                                src="/slide1/slider_icon11.png"
                                alt=""
                                initial={{ opacity: 0, scale: 0, rotate: 180 }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    rotate: [0, 10, -10, 0]
                                }}
                                transition={{
                                    opacity: { duration: 0.8, delay: 1 },
                                    scale: { duration: 0.8, delay: 1, type: "spring" },
                                    rotate: {
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1
                                    }
                                }}
                            />
                            <motion.img
                                className="absolute top-20 right-70"
                                src="/slide1/slider_icon12.png"
                                alt=""
                                initial={{ opacity: 0, y: -50 }}
                                animate={{
                                    opacity: 1,
                                    y: [0, 10, 0],
                                    x: [0, 5, 0]
                                }}
                                transition={{
                                    opacity: { duration: 0.6, delay: 1.2 },
                                    y: {
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1.2
                                    },
                                    x: {
                                        duration: 3.5,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1.2
                                    }
                                }}
                            />
                            <motion.img
                                className="absolute top-4 right-90"
                                src="/slide1/slider_icon14.png"
                                alt=""
                                initial={{ opacity: 0, y: -50 }}
                                animate={{
                                    opacity: 1,
                                    y: [0, -10, 0],
                                    scale: [1, 1.05, 1]
                                }}
                                transition={{
                                    opacity: { duration: 0.6, delay: 1.4 },
                                    y: {
                                        duration: 3.2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1.4
                                    },
                                    scale: {
                                        duration: 3.2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1.4
                                    }
                                }}
                            />
                        </div>

                        <motion.div
                            className="flex mt-4 justify-center lg:justify-start"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.6 }}
                        >
                            <motion.a
                                className="bg-laranjap text-white font-mono uppercase py-3 px-8"
                                href=""
                                whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.2)" }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                Entre em contato
                            </motion.a>
                        </motion.div>

                    </article>

                    <article className="h-full flex justify-center items-center relative lg:w-1/2">
                        <motion.img
                            className="absolute -right-30 w-[65%]"
                            src="/slide1/slide1_img.png"
                            alt=""
                            initial={{ opacity: 0, x: 100, scale: 0.8 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                        />
                        <motion.img
                            className="absolute -left-20"
                            src="/slide1/slide1_img2.png"
                            alt=""
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
                        />
                    </article>

                </div>
            </section>
        </>
    );
}