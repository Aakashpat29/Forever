// import React from 'react'

const NewsLetterBox = () => {

    const OnSubmitHandler = (e) => {
        e.preventDefault();
    }

  return (
    <div className='text-center '>
        <p className='font-medium text-2xl font-semibold text-gray-800 py-3 mt-10'>
            Subscribe now & get 20% off
        </p>
        <p className='text-lg text-gray-600'>
            Join our newsletter to stay updated on the latest products and offers.
        </p>
        <form onSubmit={OnSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-3 border border-gray-500 pl-3'>
            <input
                type="email"
                placeholder="Enter your email"
                // className='w-1/3 justify-center border border-gray-500 py-2 focus:outline-none focus:ring-2 focus:ring-black mb-3'
                className = 'w-full sm:flex-1 outline-none text-medium'
                required
            />
            <button
                type="submit"
                // className='w-1/10 bg-black hover:bg-gray-800 px-[-2px] text-white font-semibold py-2 transition duration-300 mb-3'
                className = 'bg-black text-white text-lg px-10 py-4 rounded-r-md cursor-pointer'
            >   
                Subscribe
            </button>
        </form>
    </div>
  )
}

export default NewsLetterBox