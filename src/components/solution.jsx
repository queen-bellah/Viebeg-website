import React from 'react'
import './header.css';

const Solution = ({solutionData}) => {

  return (
    <div className="pl-10 pr-10">
    <div>
    <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl text-center">Our Solutions</h2>
  </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-8 pt-16 col-reverse">
    <div className="test_side flex flex-col justify-center">
      <h2 className="mt-2 block text-2xl leading-8 font-bold tracking-tight text-gray-900 sm:text-3xl">{solutionData.title}</h2>
      <div className="mt-8 text-lg text-gray-500 leading-8">
        <p>{solutionData.description1}</p>
        <p className="pt-4">{solutionData.description2}</p>
        <button type="button" class="text-white bg-blue-800 hover:bg-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-5">Read more</button>
      </div>
    </div>
    <div className={`image_side p-16 ${solutionData.order === 1 ? 'sm:order-first' : ''}`}>
      <img src="https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" className="max-w-4/5" alt="doc" />
    </div>
  </section>
  </div>
  )
}

export default Solution;