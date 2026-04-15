import React from 'react'

export default function Button(props) {
    const {name, img}=props
  return (
    <div>
      <div className='w-[200px] h-[50px] bg-[#167FFE] text-white flex  gap-2.5 items-center justify-center'>
            <img src={img} alt="" />
            <p>{name}</p>
      </div>
    </div>
  )
}
