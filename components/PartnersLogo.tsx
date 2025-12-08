"use client";

import Image from "next/image";

export default function PartnersLogo() {
  return (
    <>
      <div className="grid min-[600px]:grid-cols-2 max-[600px]:grid-rows-2 justify-between border-t h-fit">
        <div className="m-auto w-full h-full items-center justify-center flex p-20">
          <Image
            src="/logos/jobcenter_Logo.svg"
            alt="logo1"
            width={50}
            height={10}
            className="opacity-50 hover:opacity-100 transition-all duration-400 h-15 w-auto"
          />
        </div>

        <div className="max-[600px]:border-t border-l m-auto w-full h-full items-center justify-center flex p-20">
          <Image
            src="/logos/Bundesagentur_für_Arbeit-Logo.svg"
            alt="logo1"
            width={50}
            height={50}
            className="opacity-50 hover:opacity-100 transition-all duration-400 h-15 w-auto"
          />
        </div>
      </div>
    </>
  );
}
