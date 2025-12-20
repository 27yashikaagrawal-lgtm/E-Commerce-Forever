import React from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={`ABOUT`} text2={`US`}/>
    </div>

    <div className='my-10 flex flex-col md:flex-row gap-16'>
      <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=''/>
      <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-400'>
        <p>We are a modern e-commerce platform committed to delivering high-quality products that blend style, comfort, and affordability. Our goal is to create a seamless online shopping experience where customers can explore a wide range of products with confidence and ease.</p>
        <p>From product selection to delivery, we focus on transparency, reliability, and customer satisfaction. By continuously improving our platform and services, we aim to build long-term trust and become a preferred destination for everyday shopping needs.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Our mission is to make online shopping simple, accessible, and enjoyable for everyone. We strive to provide carefully curated products, efficient service, and dependable support while maintaining the highest standards of quality and integrity in everything we do.</p>
      </div>
    </div>
    <div className='text-xl py-4'>
      <Title text1={`WHY`} text2={`CHOOSE US`}/>
    </div>
    <div className='flex flex-col md:flex-row text-sm mb-20'>
      <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Quality Assurance:</b>
        <p className='text-gray-600 leading-relaxed'> We ensure that every product goes through strict quality checks before reaching you.
      From sourcing premium materials to final inspection, our focus is on delivering
      reliable, durable, and high-quality products that meet customer expectations.</p>
      </div>
      <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Convenience:</b>
        <p className='text-gray-600 leading-relaxed'> Our platform is designed to provide a smooth and hassle-free shopping experience.
      Easy navigation, quick checkout, multiple payment options, and fast delivery ensure
      that you can shop comfortably anytime, anywhere.</p>
      </div>
      <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Exceptional Customer Service:</b>
        <p className='text-gray-600 leading-relaxed'> Customer satisfaction is our top priority. Our support team is always ready to assist
      you with queries, order tracking, returns, or any concerns, ensuring a trustworthy
      and pleasant experience from start to finish.</p>
      </div>
    </div>
    <NewsLetterBox/>
    </div>
  )
}

export default About