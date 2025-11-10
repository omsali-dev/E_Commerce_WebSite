import React from 'react'

const Newsletterbox = () => {

    const onSubmitHandler = (e) => {
        e.preventDefault();
    }

    return (
        <div className='text-center'>
            <p className='text-2xl font-medium text-gray-400'>Subscribe Now & Get 20% Off</p>
            <p className='text-gray-400 mt-3'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora molestiae quae, obcaecati minus ad dolores alias error fugit suscipit corporis eligendi vel dignissimos temporibus illum quia, et similique sit repellat.
            </p>
            <form action="" onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 pl-3'>
                <input type="email" name="" id="" placeholder='Enter Your Email' className='w-full sm:flex-1 outline-none px-3 py-2 bg-transparent border' required />
                <button type='submit' className='bg-red-600 text-white text-xs px-10 py-3'>SUBSCRIBE</button>
            </form>

        </div>
    )
}

export default Newsletterbox