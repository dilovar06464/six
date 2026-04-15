import React from 'react'
import gr73 from '../../assets/img/Group 73.png'
import gr10 from '../../assets/img/Group 10 (1).png'

export default function Card(props) {
    const {avatar,price}=props
  return (
    <div className='w-[300px] h-[500px] shadow-lg ]'>
      <img src={avatar} alt="" />
      <div className='flex-col justify-center items-center'>

      <img className=' ml-[70px] mt-[25px]' src={gr73} alt="" />
        <p className='ml-[20px] w-[260px] text-center text-[16px] text-[#1E2126] mt-[10px]'>Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3</p>
        <h1 className='text-[#1D6BDD] text-[30px] text-center mt-[10px] font-bold'>{price}</h1>
      </div>
      <div className='flex gap-5 justify-center mt-[20px]'>
        <button className='w-[50px] h-[50px] bg-white border-[1px] border-solid border-[#C7C7C7] flex items-center justify-center'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus-icon lucide-minus"><path d="M5 12h14"/></svg></button>
        <button className='w-[50px] h-[50px] bg-white border-[1px] border-solid border-[#C7C7C7] flex items-center justify-center text-[20px]'>1</button>
        <button className='w-[50px] h-[50px] bg-white border-[1px] border-solid border-[#C7C7C7] flex items-center justify-center'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg></button>
        <button className='w-[50px] h-[50px]  flex items-center justify-center bg-[#1D6BDD]' ><img src={gr10} alt="" /></button>


      </div>
    </div>
  )
}
