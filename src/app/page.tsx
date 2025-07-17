import React from "react";
import H from "./components/H"
import P from "./components/p";
import Img from "./components/img";
import button from "./components/button";
import Button from "./components/button";

export default function Home() {
  return (
    <div className="h-[100vh] flex justify-center items-center bg-[var(--Pale-blue)]  ">
      <div className="flex items-center border-[none] h-[400px] w-[500px] ">
      <div className="h-full min-w-1/2 flex  items-center flex-col justify-evenly rounded-3xl bg-[var(--Light-royal-blue-background,--Light-slate-blue-background)]">
        <H h2="Your Result" cn="mt-[20px] text-[var(--Dark-gray-blue)] text-2xl font-bold " />
        <H h3="76" cn="text-[50px] text-[var(--White)]" />
        <H h4="of 100" cn=" mb-[10px] text-[var(--Dark-gray-blue] "/>

        <H h2="Great" cn="mt-[20px] text-[var(--Dark-gray-blue)]" />
        <P txt=" You scored higher than 65% of the people who have taken these tests."  cn=" m-[22px] mt-[1px] text-[var(--Dark-gray-blue)]" />

        </div>      
        <div className="h-full min-w-1/2 flex flex-col justify-center bg-[ var(--White)]  rounded-r-3xl bg-[var(--White)]">
          <H h2="Summary"  cn=" ml-[19px] mt-[20px] text-[var(--Dark-gray-blue)] text-2xl font-bold"/>
          <div className="flex justify-evenly items-center m-2.5 w-56 h-10 bg-[var(--Light-red-opacity)] rounded-[10px]">
            <Img src="./icon-reaction.svg" alt=""  />
            <H h4="Reaction" cn="mr-[33] text-[var(--Light-red)]" />
            <H h4="80"cn="text-black"/>
            <H h4="/100" cn="text-gray-500"/>
          </div>

<div className="flex items-center justify-evenly m-2.5 gap-2 w-56 h-10  rounded-[10]  bg-[var(--Orangey-yellow-opacity)]">
  <Img src="/icon-memory.svg" alt="" />
  <H h4="Memory" cn="mr-[33] text-[var(--Orangey-yellow)]" />
  <H h4="92"cn="text-black "/>
  <H h4="/100" cn="text-gray-500"/>
</div>
<div className="flex items-center justify-evenly m-2.5 gap-2 w-56 h-10  rounded-[10]  bg-[var(--Green-teal-opacity)]">
   <Img src="/icon-verbal.svg" alt="" />
   <H h4="Verbal" cn="mr-[33] text-[var(--Green-teal)]" />
   <H h4="61" cn="text-black " />
   <H h4="/100" cn="text-gray-500"/>
</div>
<div className="flex items-center justify-evenly m-2.5 gap-2 w-56 h-10  rounded-[10]  bg-[var(--Cobalt-blue-opacity)]">
<Img src="/icon-visual.svg" alt="" />
<H h4="Visual" cn="mr-[33] text-[var(--Dark-gray-blue)] " />
<H h4="72" cn="text-black "/>
<H h4="/100" cn="text-gray-500"/>
</div>
 <Button but="Continue" />












        </div>

      </div>

    </div>
  );
}
