"use client"

import SwapText from "@/components/animata/text/swap-text";
import { Project } from "@/components/project_block";

interface FlipTextCardProps {
  initialText: string;
  finalText: string;
  projectObj: Project
}

export default function ProjectSwapTextCard({ initialText, finalText, projectObj }: FlipTextCardProps) {
  return (
    <div className={`relative group flex min-h-44 w-full flex-col justify-between rounded-3xl bg-background/10 border-2 border-black p-4 mt-2 md:max-w-60 hover:scale-105 transition duration-200 ${projectObj.base_className} overflow-hidden shadow-xl`}>
      <a className="absolute w-full h-full" href={projectObj.href} aria-label={projectObj.title}></a>
      {projectObj.legacy &&
        <div className="absolute -left-14 top-7 -rotate-45 bg-yellow-500 w-50 text-center text-black font-bold">
          <p>Legacy</p>
        </div>
      }
      <div className="mx-auto">
        {projectObj.logo}
      </div>
      <div className="flex flex-col justify-between md:min-w-52">
        <div className="md:hidden">
          <div className="text-lg font-semibold">{initialText}</div>
          <div className="text-sm font-medium">{finalText}</div>
        </div>
        <SwapText
          initialText={initialText}
          finalText={finalText}
          disableClick
          // Set min height so that all the text content fits
          // use -mb-7 to hide the extra space when not active
          className="-mb-7 hidden min-h-20 w-fit transition-all duration-200 group-hover:mb-0 md:flex md:flex-col"
          textClassName="mt-auto mb-7"
          initialTextClassName="text-sm group-hover:opacity-0 h-full duration-100 font-semibold"
          finalTextClassName="text-xs w-5/6 mx-auto h-full duration-100 font-medium text-wrap"
        />
      </div>
    </div>
  );
}
