import React, { useContext, useState } from 'react'
import { ShopContext } from "../Context/ShopContext"
import { faL } from '@fortawesome/free-solid-svg-icons'
import { assets } from '../assets/assets'
import Title from "../Components/Title"
import ProductItem from "../Components/ProductItem"
import { useEffect } from 'react'

const Collection = () => {
  const { products,search,showSearch } = useContext(ShopContext)
  const [showfilter, setshowfilter] = useState(false)
  const [filterproduct, setfilterproduct] = useState([])
  const [category, setcategory] = useState([])
  const [subCategory, setsubCategory] = useState([])
  const [sortType, setSortType] = useState('Relavent')

  const applyfilter = () => {
    let productcopy = products.slice();

    if(showSearch && search){
      productcopy=productcopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productcopy = productcopy.filter(item => category.includes(item.category))
    }
    if (subCategory.length > 0) {
      productcopy = productcopy.filter(item => subCategory.includes(item.subCategory))
    }
    setfilterproduct(productcopy)
  }

  useEffect(() => {
    applyfilter();
  }, [category, subCategory,search,showSearch,products])

  const togglecategory = (e) => {
    if (category.includes(e.target.value)) {
      setcategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
      setcategory(prev => [...prev, e.target.value])
    }
  }

  const togglesubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setsubCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
      setsubCategory(prev => [...prev, e.target.value])
    }
  }

  useEffect(() => {
    // console.log(category)
  }, [category])

  useEffect(() => {
    // console.log(subCategory)
  }, [subCategory])

  useEffect(() => {
    sortProduct();
  }, [sortType])

  const sortProduct = () => {
    let fpcopy = filterproduct.slice();
    switch (sortType) {
      case 'Low-High':
        setfilterproduct(fpcopy.sort((a, b) => (a.price - b.price)));
        break;
      case 'High-Low':
        setfilterproduct(fpcopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyfilter();
        break;
    }
  }




  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-1 pt-10 border-t'>

      {/* Filter Option */}
      <div className='min-w-60'>
        <p onClick={() => setshowfilter(!showfilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img src={assets.dropdown_icon} alt="" className={`h-3 sm:hidden ${showfilter ? "rotate-90" : ""}`} />
        </p>
        {/* category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showfilter ? "" : "hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium '>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm'>
            <label className='flex gap-2 text-gray-500 cursor-pointer'>
              <input type="checkbox" name="" id="" value={'Men'} className='w-3 cursor-pointer' onChange={togglecategory} />Men
            </label>
            <label className='flex gap-2 text-gray-500 cursor-pointer'>
              <input type="checkbox" name="" id="" value={'Women'} className='w-3 cursor-pointer' onChange={togglecategory} />Women
            </label>
            <label className='flex gap-2  text-gray-500 cursor-pointer'>
              <input type="checkbox" name="" id="" value={'Kids'} className='w-3 cursor-pointer' onChange={togglecategory} />Kids
            </label>
          </div>
        </div>

        {/* Suvcategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showfilter ? "" : "hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium '>TYPE</p>
          <div className='flex flex-col gap-2 text-sm'>
            {/* <p className='flex gap-2 text-gray-500'>
              <input type="checkbox" name="" id="" value={'Topwear'} className='w-3' onChange={togglesubCategory} />TopWear
            </p>
            <p className='flex gap-2 text-gray-500'>
              <input type="checkbox" name="" id="" value={'Bottomwear'} className='w-3' onChange={togglesubCategory} />BottomWear
            </p>
            <p className='flex gap-2  text-gray-500'>
              <input type="checkbox" name="" id="" value={'Winterwear'} className='w-3' onChange={togglesubCategory} />WinterWear
            </p> */}

            <label className="flex gap-2 text-gray-500 cursor-pointer">
              <input
                type="checkbox"
                value="Topwear"
                className="w-3 cursor-pointer"
                onChange={togglesubCategory}
              />
              TopWear
            </label>

            <label className="flex gap-2 text-gray-500 cursor-pointer">
              <input
                type="checkbox"
                value="Bottomwear"
                className="w-3 cursor-pointer"
                onChange={togglesubCategory}
              />
              BottomWear
            </label>

            <label className="flex gap-2 text-gray-500 cursor-pointer">
              <input
                type="checkbox"
                value="Winterwear"
                className="w-3 cursor-pointer"
                onChange={togglesubCategory}
              />
              WinterWear
            </label>
          </div>
        </div>
      </div>



      {/************** RIGHT SIDE SECTION *****************/}
      <div className='flex-1 ml-8'>

        <div className='flex justify-between sm:text-2xl mb-4 text-base'>
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          {/* PRODUCT SORT */}
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2 bg-transparent text-gray-500'>
            <option value="Relavent">Sort By: Relavent</option>
            <option value="Low-High">Sort By: Low to High</option>
            <option value="High-Low">Sort By: High to Low</option>
          </select>
        </div>

        {/* MAPPING THE PRODUCTS */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterproduct.map((item, index) => (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
            ))
          }

        </div>

      </div>
    </div>
  )
}

export default Collection