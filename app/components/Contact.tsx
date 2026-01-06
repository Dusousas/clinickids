"use client";

import { HiMiniDevicePhoneMobile } from "react-icons/hi2";

export default function Contact() {
    return (
        <>
            <section id="contato" className="py-20 bg-white">
                <div className="maxW">
                    <h2 className="text-4xl font-light text-roxop text-center uppercase">Entre em contato</h2>
                    <p className="text-center text-[#A0A0A0] mt-4">Fale conosco para agendar uma consulta ou tirar dúvidas sobre nossos serviços.</p>
                    <div className="mt-20 flex flex-col gap-y-10 justify-center gap-x-20 lg:flex-row">
                        <div className="flex flex-col items-center">
                            <HiMiniDevicePhoneMobile className="text-laranjap text-4xl" />
                            <h2 className="text-roxop text-2xl text-center uppercase mt-1 mb-4">Telefone & E-mail</h2>
                            <p className="text-[#A0A0A0]">Telefone: (14)99999-9999</p>
                            <p className="text-[#A0A0A0]">E-mail: contato@clinica.com</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <HiMiniDevicePhoneMobile className="text-laranjap text-4xl" />
                            <h2 className="text-roxop text-2xl text-center uppercase mt-1 mb-4">Telefone & E-mail</h2>
                            <p className="text-[#A0A0A0]">Telefone: (14)99999-9999</p>
                            <p className="text-[#A0A0A0]">E-mail: contato@clinica.com</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <HiMiniDevicePhoneMobile className="text-laranjap text-4xl" />
                            <h2 className="text-roxop text-2xl text-center uppercase mt-1 mb-4">Telefone & E-mail</h2>
                            <p className="text-[#A0A0A0]">Telefone: (14)99999-9999</p>
                            <p className="text-[#A0A0A0]">E-mail: contato@clinica.com</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <HiMiniDevicePhoneMobile className="text-laranjap text-4xl" />
                            <h2 className="text-roxop text-2xl text-center uppercase mt-1 mb-4">Telefone & E-mail</h2>
                            <p className="text-[#A0A0A0]">Telefone: (14)99999-9999</p>
                            <p className="text-[#A0A0A0]">E-mail: contato@clinica.com</p>
                        </div>
                    </div>

                    <form className="flex flex-col gap-8 lg:px-10 mt-20 lg:flex-row" action="">
                        <div className="lg:w-1/2 flex flex-col gap-6">
                            <input placeholder="Seu nome" className="outline text-[#000000] font-mono outline-[#a0a0a0]/30 py-2 px-4 w-full" type="text" />
                            <input placeholder="Seu nome" className="outline text-[#000000] font-mono outline-[#a0a0a0]/30 py-2 px-4 w-full" type="text" />
                            <input placeholder="Seu nome" className="outline text-[#000000] font-mono outline-[#a0a0a0]/30 py-2 px-4 w-full" type="text" />
                        </div>

                        <div className="lg:w-1/2 flex flex-col gap-6">
                            <textarea className="outline text-[#000000] resize-none h-full font-mono outline-[#a0a0a0]/30 py-2 px-4 w-full" name="" id=""></textarea>
                        </div>

                    </form>
                    <div className="flex mt-8 justify-center">
                        <a className="bg-laranjap text-white font-mono uppercase py-3 px-8" href="">Enviar mensagem</a>
                    </div>
                </div>
            </section>

            <iframe className="w-full" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d467692.39538847085!2d-46.92494297037976!3d-23.681434657529874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce448183a461d1%3A0x9ba94b08ff335bae!2zU8OjbyBQYXVsbywgU1A!5e0!3m2!1spt-BR!2sbr!4v1767721360857!5m2!1spt-BR!2sbr" width="600" height="450"  loading="lazy"></iframe>
        </>
    );
}


