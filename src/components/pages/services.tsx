"use client";

import { useRouter } from "next/navigation";

import Carousel from "../layout/carousel";


export default function Services(){

    const router = useRouter();

    return (
        <section className="flex flex-col w-full min-h-screen px-[1rem] py-[3rem] space-y-3">
            <div className="flex items-center gap-1">
                <div className="w-[2px] h-[20px] bg-blue-700"> 

                </div>
                
                <h1 className="text-black font-semibold text-xs">HEALTH SOLUTIONS</h1>
            </div>

            <h1 className="font-bold text-black text-lg mb-[2rem]">Healthcare services for your well-being</h1>

            <Carousel className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" size="w-60 gap-6" height="h-[130px]"/>

            <p className="border-b-1 border-black text-sm text-black w-[65px] cursor-pointer" onClick={() => router.push("/search")}>
                Show all
            </p>
        </section>
    );
}