import React from 'react'

type Props = {
    but:string
}

export default function Button({but}: Props) {
  return (
    <div >
       <button className="m-[50px] flex items-center justify-center rounded-[15px] border-none w-[150px]
        h-[30px] bg-[var(--Dark-gray-blue)] text-[var(--White)] 
        cursor-pointer transition-all duration-300 ease-in-out
        hover:bg-[var(--Light-royal-blue-background)] hover:opacity-[0.4]" >
        {but}
      </button>


    </div>
  )
}