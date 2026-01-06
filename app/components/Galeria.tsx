"use client";

export default function Galeria() {
    return (
        <>
            <section id="galeria" className="">
                <div className="lg:grid lg:grid-cols-4">
                    <img className="hidden lg:block" src="/gallery_01.jpg" alt="" />
                    <img className="" src="/gallery_02.jpg" alt="" />
                    <img className="hidden lg:block" src="/gallery_01.jpg" alt="" />
                    <img className="hidden lg:block" src="/gallery_02.jpg" alt="" />
                </div>
            </section>

            <section className="BgMainCta py-8">
                <div className="maxW flex flex-col items-center justify-center lg:flex-row lg:gap-40">
                    <h3 className="text-white text-2xl lg:max-w-[600px] font-medium uppercase text-center lg:text-left">Veja nossa galeria de fotos.</h3>
                    <div className="flex mt-6 lg:mt-0">
                        <a className="outline py-3 px-8 uppercase hover:bg-white hover:text-roxop" href="">Galeria de fotos</a>
                    </div>
                </div>
            </section>
        </>
    );
}
