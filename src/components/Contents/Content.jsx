import React from 'react'

import image1 from '../../assets/img/йййй 1.png'
import Buttons from '../Comp/Buttons'
import Card from '../Comp/Card'
import image2 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1.png'
import image3 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (1).png'
import image4 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (2).png'
import  image5 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (3).png' 
import image6 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (4).png'
import image7 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (5).png'
import image8 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (6).png'
import image9 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (7).png'
import img8 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (8).png'
import img9 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (9).png'
import img10 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (10).png'
import img11 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (11).png'
import img12 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (12).png'
import img13 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (13).png'
import img14 from  '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (14).png'
import img15 from '../../assets/img/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (15).png'


export default function Content() {
  return (
    <div>
      <div className='w-full bg-[#1E2126] text-white pl-[20px] lg:pl-[120px] py-[80px] block lg:flex justify-evenly'>
        <div>
            <h1 className='text-[50px]'>Новинка в России</h1>
            <p className='w-[340px] text-[30px] mt-[20px]'>Север - теплоизоляция для сурового климата</p>
            <p className='text-[30px]'>от <span className='text-[60px] mt-[30px]'>850 ₽</span> за <span className='text-[60px]'>3м2</span></p>
           <div className='mt-[30px]'>

            <Buttons name="Подробнее"/>
           </div>
        </div>
            <div className='mt-[40px] lg:mt-0'>
                <img src={image1} alt="" />
            </div>
      </div>

      <div className='mt-[50px] lg:mt-[150px] ml-[20px] lg:ml-[150px]'>
        <div className=' block lg:flex justify-between items-center'>
        <h1 className='text-[50px]'>Теплоизоляция</h1>
        <div className='lg:mr-[100px]'>

            <Buttons name="Смотреть все"/>
        </div>
       
        </div>
         <div className=' mt-[50px] overflow-auto  flex gap-7 mb-[50px]'>
            <Card avatar={image2} price="2 491 ₽/шт."/>
             <Card avatar={image3} price="3 200 ₽/шт."/>
              <Card avatar={image4} price="1 345 ₽/шт."/>
               <Card avatar={image5} price="2 600 ₽/шт."/>
        </div>
      </div>

       <div className='mt-[50px] lg:mt-[150px] ml-[20px] lg:ml-[150px]'>
        <div className='block lg:flex justify-between items-center'>
        <h1 className='text-[50px]'>Строительные блоки</h1>
        <div className='lg:mr-[100px]'>

            <Buttons name="Смотреть все"/>
        </div>
       
        </div>
         <div className='mt-[50px] overflow-auto flex gap-7 mb-[50px]'>
            <Card avatar={image6} price="3 200 ₽/шт."/>
             <Card avatar={image7} price="1 345 ₽/шт."/>
              <Card avatar={image8} price="2 491 ₽/шт."/>
               <Card avatar={image9} price="2 600 ₽/шт."/>
        </div>
      </div>
         <div className='mt-[50px] lg:mt-[150px] ml-[30px] lg:ml-[150px]'>
        <div className='block lg:flex justify-between items-center'>
        <h1 className='text-[50px]'>Листовые материалы</h1>
        <div className='lg:mr-[100px]'>

            <Buttons name="Смотреть все"/>
        </div>
       
        </div>
         <div className='mt-[50px] overflow-auto flex gap-7 mb-[50px]'>
            <Card avatar={img8} price="3 200 ₽/шт."/>
             <Card avatar={img9} price="1 345 ₽/шт."/>
              <Card avatar={img10} price="2 491 ₽/шт."/>
               <Card avatar={img11} price="2 600 ₽/шт."/>
        </div>
      </div>

         <div className='mt-[50px] lg:mt-[150px] ml-[20px] lg:ml-[150px]'>
        <div className='block lg:flex justify-between items-center'>
        <h1 className='text-[50px]'>Кровля и водосток</h1>
        <div className='lg:mr-[100px]'>

            <Buttons name="Смотреть все"/>
        </div>
       
        </div>
         <div className='mt-[50px] overflow-auto flex gap-7 mb-[50px]'>
            <Card avatar={img12} price="3 200 ₽/шт."/>
             <Card avatar={img13} price="1 345 ₽/шт."/>
              <Card avatar={img14} price="2 491 ₽/шт."/>
               <Card avatar={img15} price="2 600 ₽/шт."/>
        </div>
      </div>
        <div className='mt-[50px] flex justify-center mb-[70px]'>
            <Buttons name='Показать еще'/>
        </div>
    </div>
  )
}
