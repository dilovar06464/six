import React from 'react'
import gr42 from  '../../assets/img/Group 42.png'
import vect from '../../assets/img/Vector.png'
import gr10 from '../../assets/img/Group 10.png'
import Button from '../Comp/Button'
import gr61 from '../../assets/img/Group 61.png'
import gr13 from '../../assets/img/Group 34.png'
import vector from '../../assets/img/Vector (1).png'
import arr from '../../assets/img/Arrow 1.png'

export default function Header() {
  return (
    <div>
          <div className='w-[full] bg-white py-[30px] '>
        <div className='flex items-center  lg:justify-between'>
          <div className='pl-[20px] lg:pl-[120px] flex lg:gap-15 items-center'>
          <img className='w-[100px] lg:w-[200px]' src={gr42} alt="" />
          <p className='text-[16px] lg:text-[18px] text-[#707070] ml-[10px] lg:ml-0'>От завода без посредников</p>
        </div>
        <div className='flex items-center gap-10 mr-[100px]'>
          <p className='hidden lg:block text-[18px] text-[#0A61DE]'>Доставка</p>
          <p className='hidden lg:block text-[18px] text-[#0A61DE]'>Оплата</p>
          <p className='hidden lg:block text-[18px] text-[#0A61DE]'>Контакты</p>
          <div className='flex items-center lg:gap-2'>
            <img src={vect} alt="" />
            <h1 className='hidden lg:block text-[#1E2126] font-bold text-[25px]'>8-800-550-01-09</h1>
          </div>
          <img className='hidden lg:block' src={gr10} alt="" />
        </div>
        </div>
      </div>
      <div className='w-full bg-[#EDEDED] pl-[15px] lg:pl-[120px] p-5 flex items-center'>
        <div className='hidden lg:block'>

        <Button  name="Каталог" img={gr61}/>
        </div>
        <div className='flex items-center ml-[20px] lg:ml-[100px]'>
        <input className='lg:w-[788px] h-[50px] bg-white px-7' placeholder='Поиск' type="text" />
        <button className='w-[50px] h-[50px] bg-[#167FFE] flex items-center justify-center'><img src={gr13} alt="" /></button>
        </div>
        <div className='ml-[50px] hidden  lg:flex items-center gap-2.5 '>
            <img src={vector} alt="" />
            <p>Иркутск</p>
            <img src={arr} alt="" />
        </div>
      </div>
    </div>
  )
}
