import React from 'react'

type Props = {
    h2?:string
    h3?:string
    h4?:string
    cn?:string
}

export default function H ({h2 , h3 , h4 ,cn}: Props) {
  return (
    <div>
     <h2 className={cn}>{h2}</h2>
     <h3 className={cn}>{h3}</h3>
     <h3 className={cn}>{h4}</h3>




    </div>
  )
}