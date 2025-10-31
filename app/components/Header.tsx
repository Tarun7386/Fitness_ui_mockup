import React from "react";
import Image from "next/image";

type HeaderProps = {
  timeElapsed?: number;
};

export default function Header({ }: HeaderProps) {
  
  return (
    <header className="w-full bg-[#f3f7ff] backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
         
          <div data-testid="linkElement" className="j7pOnl mr-2">
            <Image
              fetchPriority="high"
              sizes="119px"
              src="https://static.wixstatic.com/media/5e7e18_571932a0948e45bc960c3cdc34866a93~mv2.png/v1/fill/w_119,h_53,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/RRy%20(1).png"
              id="img_comp-m1zh94ka"
              alt="RRy (1).png"
              style={{ objectFit: "cover" }}
              className="BI8PVQ Tj01hh w-[119px] h-[53px]"
              width={119}
              height={53}
            />
          </div>
          <div>
            <span className="text-black font-bold tracking-wide">Reglysis</span>
          </div>
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-black">
          <a className="hover:text-blue-500 transition-colors" href="#">
            Home
          </a>
          <a className="hover:text-blue-500 transition-colors" href="#">
            Exercises
          </a>
          <a className="hover:text-blue-500 transition-colors" href="#">
            Analytics
          </a>
          <a className="hover:text-blue-500 transition-colors" href="#">
            About Us
          </a>
        </nav>

        
      </div>
    </header>
  );
}
