"use client";

import Image from "next/image";

export default function PartnersLogo() {
  return (
    <>
      <div className="grid min-[600px]:grid-cols-4 max-[600px]:grid-rows-2 max-[600px]:grid-cols-2 justify-between border-t h-fit">
        <div className=" m-auto w-full h-full items-center justify-center flex p-5">
          <Image
            src="/logos/Bundesagentur_für_Arbeit-Logo.svg"
            alt="logo1"
            width={20}
            height={30}
            className="hover:opacity-100 transition-all duration-400 max-[600px]:h-7 h-12 w-auto"
          />
        </div>

        <div className="border-l m-auto w-full h-full items-center justify-center flex p-5">
          <Image
            src="/logos/jobcenter_Logo.svg"
            alt="logo1"
            width={50}
            height={10}
            className="hover:opacity-100 transition-all duration-400 h-10 w-auto"
          />
        </div>

        <div className="max-[600px]:border-t border-l m-auto w-full h-full items-center justify-center flex p-5">
          <Image
            src="/logos/RdA_3.avif"
            alt="logo1"
            width={300}
            height={300}
            className="hover:opacity-100 transition-all duration-400 h-35 max-[600px]:h-30 w-auto"
          />
        </div>

        <div className="max-[600px]:border-t border-l m-auto w-full h-full items-center justify-center flex p-10">
          <Image
            src="/logos/azav.png"
            alt="logo1"
            width={500}
            height={500}
            className="hover:opacity-100 transition-all duration-400 h-30 w-auto"
          />
        </div>
      </div>
    </>
  );
}
