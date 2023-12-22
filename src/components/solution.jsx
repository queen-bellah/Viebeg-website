import React from 'react'
import './header.css';

const Solution = ({solutionData}) => {

  return (
    <div className="sm:pl-2 sm:pr-2 md:pl-10 md:pr-10">
    <div>
    {solutionData.hasTitle && <h2 className="sm:mt-8 md:mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl text-center">Our Solutions</h2>}
  </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:pt-16 sm:pt-8 col-reverse">
    <div className="test_side flex flex-col justify-center">
   <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl sm:mt-8 sm:mb-4 sm:mt-4">{solutionData.title}</h2>
      <div className="mt-8 text-lg text-gray-500 leading-8">
        <p>{solutionData.description1}</p>
        <p className="pt-4">{solutionData.description2}</p>
          <a href={solutionData.href}>
            <button type="button" class="text-white bg-primary hover:bg-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-5">{solutionData.cta}</button>
          </a>
      </div>
    </div>
    <div className={`image_side p-16 ${solutionData.order === 1 ? 'sm:order-first' : ''}`}>
      <img src={solutionData.img} className="max-w-4/5" alt="doc" />
    </div>
  </section>
  </div>
  )
}

export default Solution;