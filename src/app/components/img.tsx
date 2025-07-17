import React from 'react'

type Props = {
    src: string
    alt: string
}

export default function Img({src , alt}: Props) {
  return (
    <div>
     <img src={src} alt={alt} />
        </div>
  )
}