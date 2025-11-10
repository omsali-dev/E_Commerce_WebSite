import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setbestseller] = useState([]);
    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
         setbestseller(bestProduct.slice(0, 5));
    }, [products])
    return (
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title text1={"BEST"} text2={"SELLERS"} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-lg text-gray-400 '>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis totam aliquid soluta quasi voluptatibus, praesentium enim quibusdam porro dicta ullam dolores facilis vero eum at accusantium. Officia quos sunt iusto!
                    Earum ut, nesciunt quasi placeat provident omnis, harum aspernatur porro pariatur totam ex aut. Minus in, distinctio aperiam aut libero totam doloremque voluptate ullam quae culpa nisi soluta voluptatibus optio.
                </p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

                {
                    bestSeller.map((item, index) => (
                        <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                    ))
                }
            </div>
        </div>
    )
}

export default BestSeller