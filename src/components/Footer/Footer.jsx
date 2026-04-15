import React from 'react'
import gr43 from '../../assets/img/Group 43.png'
import gr7 from '../../assets/img/Group 7.png'
import gr78 from '../../assets/img/Group 78.png'
import gr80 from '../../assets/img/Group 80.png'
import vect1 from '../../assets/img/Vector (1).png'
import vect2 from '../../assets/img/Vector.png'

export default function Footer() {
  return (
    <div>
      <div className='w-full block lg:flex justify-evenly pl-[20px] lg:py-20 bg-[#1E2126] text-white '>
        <div className='pt-[30px]'>
            <img src={gr43} alt="" />
            <h1 className='text-[25px] mt-[20px]'>8-800-550-01-09</h1>
            <p className='text-[20px] text-[#C7C7C7] mt-[10px]'>postav.irk@mail.ru</p>
            <img className='mt-[20px]' src={gr7} alt="" />
            <p className='text-[20px] text-[#C7C7C7] mt-[10px]'>© 2023 все права защищены</p>
        </div>
        <div className='mt-[30px]'>
            <h1 className='text-[24px] font-bold'>Информация</h1>
            <p className='mt-[20px] text-[#C7C7C7] text-[20px]'>Оплата</p>
            <p className='mt-[20px] text-[#C7C7C7] text-[20px]'>Доставка</p>
            <p className='mt-[20px] text-[#C7C7C7] text-[20px]'>Политика обработки персональных данных</p>
            <p className='mt-[10px] text-[#C7C7C7] text-[20px]'>Согласие на обработку персональных данных</p>
        </div>
          <div className='mt-[30px]'>
            <h1 className='text-[24px] font-bold'>Центральный офис и склад</h1>
            <div className='flex items-center gap-2 mt-[20px]'>
                <img src={vect1} alt="" />
            <p className=' text-[#C7C7C7] text-[20px]'>г. Иркутск ул. Ракитная стр 4 корп 11</p>
            </div>
            <div className='flex items-center gap-2 mt-[20px]' >
                <img src={vect2} alt="" />
            <p className=' text-[#C7C7C7] text-[20px]'>Доставка</p>
            </div>
            <div className='flex items-center gap-2 mt-[20px]'>
                <img src={gr78} alt="" />
            <p className=' text-[#C7C7C7] text-[20px]'>Политика обработки персональных данных</p>
            </div>
            <div className='flex items-center gap-2 mt-[10px]'>
                <img src={gr80} alt="" />
            <p className=' text-[#C7C7C7] text-[20px]'>Согласие на обработку персональных данных</p>
            </div>
        </div>
      </div>
    </div>
  )
}
