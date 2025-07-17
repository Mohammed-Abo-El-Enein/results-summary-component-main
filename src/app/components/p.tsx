import React from 'react'

type Props = {
    txt : string
    cn?: string
}

export default function p({txt , cn}: Props) {
  return (
    <div className={cn}>{txt}</div>
    
  )
}