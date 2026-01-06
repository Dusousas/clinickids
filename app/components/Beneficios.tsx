"use client";

import { FaRegCheckSquare } from "react-icons/fa";
import { IoStar } from "react-icons/io5";


export default function Beneficios() {
    return (
        <>
            <section className="py-20 bg-[#F5F5F5]">
                <div className="maxW flex flex-col  gap-10 justify-center items-center lg:flex-row">
                    <article className="w-full lg:w-1/2">
                        <h1 className="text-roxop text-3xl md:text-4xl font-light text-center lg:text-left">Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, quo?</h1>
                        <p className="mt-4 text-[#A0A0A0] leading-relaxed text-center lg:text-left">Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto officiis quisquam dolor qui quod fuga, eum aperiam? Repudiandae, quia nobis. Laudantium odio atque assumenda quaerat fugit autem excepturi consequuntur molestiae?</p>

                        <div className="mt-8">
                            <p className="flex items-center gap-2 text-[#A0A0A0] text-center lg:text-left"><FaRegCheckSquare className="text-laranjap" /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, minus!</p>
                            <p className="flex items-center gap-2 text-[#A0A0A0] mt-2 text-center lg:text-left"><FaRegCheckSquare className="text-laranjap" /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, minus!</p>
                            <p className="flex items-center gap-2 text-[#A0A0A0] mt-2 text-center lg:text-left"><FaRegCheckSquare className="text-laranjap" /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, minus!</p>
                            <p className="flex items-center gap-2 text-[#A0A0A0] mt-2 text-center lg:text-left"><FaRegCheckSquare className="text-laranjap" /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, minus!</p>
                        </div>
                    </article>

                    <article className="w-full lg:w-1/2">
                        <div className="flex gap-10">
                            <div className="flex flex-col justify-center text-center">
                                <div className="h-25 w-25 rounded-full flex items-center justify-center bg-white mx-auto">
                                    <IoStar className="text-laranjap text-5xl" />
                                </div>
                                <h2 className="mt-2 text-roxop text-xl">Lorem, ipsum dolor.</h2>
                                <p className="text-[#A0A0A0]">Lorem ipsum dolor sit amet consectetur.</p>
                            </div>

                            <div className="flex flex-col justify-center text-center">
                                <div className="h-25 w-25 rounded-full flex items-center justify-center bg-white mx-auto">
                                    <IoStar className="text-laranjap text-5xl" />
                                </div>
                                <h2 className="mt-2 text-roxop text-xl">Lorem, ipsum dolor.</h2>
                                <p className="text-[#A0A0A0]">Lorem ipsum dolor sit amet consectetur.</p>
                            </div>
                        </div>

                        <div className="flex gap-10 mt-6">
                            <div className="flex flex-col justify-center text-center">
                                <div className="h-25 w-25 rounded-full flex items-center justify-center bg-white mx-auto">
                                    <IoStar className="text-laranjap text-5xl" />
                                </div>
                                <h2 className="mt-2 text-roxop text-xl">Lorem, ipsum dolor.</h2>
                                <p className="text-[#A0A0A0]">Lorem ipsum dolor sit amet consectetur.</p>
                            </div>

                            <div className="flex flex-col justify-center text-center">
                                <div className="h-25 w-25 rounded-full flex items-center justify-center bg-white mx-auto">
                                    <IoStar className="text-laranjap text-5xl" />
                                </div>
                                <h2 className="mt-2 text-roxop text-xl">Lorem, ipsum dolor.</h2>
                                <p className="text-[#A0A0A0]">Lorem ipsum dolor sit amet consectetur.</p>
                            </div>
                        </div>



                    </article>
                </div>
            </section>
        </>
    );
}
