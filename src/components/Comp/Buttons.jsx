import React from 'react'

export default function Buttons(props) {
    const {name}=props
  return (
    <div>
      <div className='w-[250px] h-[50px] bg-[#167FFE] text-white text-[18px] flex  items-center justify-center'>
            
            <p>{name}</p>
      </div>
    </div>
  )
}
