import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../Context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'
const PlaceOrder = () => {
  const [method, setmethod] = useState('cod');
  const { navigate, backendUrl, token, cartitem, setcartitem, getcartamount, delivery_fee, products } = useContext(ShopContext)
  const [formData, setFromData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value

    setFromData(data => ({ ...data, [name]: value }))

  }



  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      let orderItems = []
      for (const items in cartitem) {
        for (const item in cartitem[items]) {
          if (cartitem[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartitem[items][item]
              orderItems.push(itemInfo);
            }
          }
        }
      }
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getcartamount() + delivery_fee
      }

      switch (method) {

        case 'cod':
          const response = await axios.post(backendUrl + '/api/order/place', orderData, { headers: { token } })
          if (response.data.success) {
            setcartitem({})
            navigate('/order')
          } else {
            toast.error(response.data.message)
          }
          break;

        default:
          break;
      }
      console.log(orderItems)

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }


  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>

      {/* /LEFT SIDE  */}
      {/* <form onSubmit={handlesubmit}> */}
      {/* <div className='flex flex-col gap-4 w-full sm:max-w-[480px] '>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <div className='flex gap-3'>
          <input type="text" onChange={onChangeHandler} value={formData.firstName} placeholder='First Name' name='first' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
          <input type="text" onChange={onChangeHandler} value={formData.lastName} placeholder='Last Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
        </div>
        <input type="email" onChange={onChangeHandler} value={formData.email} placeholder='Email Address' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
        <input type="text" placeholder='Stress' onChange={onChangeHandler} value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
        <div className='flex gap-3'>
          <input type="text" placeholder='City' onChange={onChangeHandler} value={formData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
          <input type="text" placeholder='State' onChange={onChangeHandler} value={formData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
        </div>
        <div className='flex gap-3'>
          <input type="number" placeholder='Zipcode' onChange={onChangeHandler} value={formData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
          <input type="text" placeholder='Country' onChange={onChangeHandler} value={formData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
        </div>
        <input type="number" onChange={onChangeHandler} value={formData.phone} placeholder='Phone' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
      </div> */}

      <div className='flex flex-col gap-4 w-full sm:max-w-[480px] '>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className='flex gap-3'>
          <input
            type="text"
            name="firstName"
            onChange={onChangeHandler}
            value={formData.firstName}
            placeholder='First Name'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
            required
          />
          <input
            type="text"
            name="lastName"
            onChange={onChangeHandler}
            value={formData.lastName}
            placeholder='Last Name'
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
            required
          />
        </div>

        <input
          type="email"
          name="email"
          onChange={onChangeHandler}
          value={formData.email}
          placeholder='Email Address'
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
          required
        />
        <input
          type="text"
          name="street"
          placeholder='Street'
          onChange={onChangeHandler}
          value={formData.street}
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
          required
        />
        <div className='flex gap-3'>
          <input
            type="text"
            name="city"
            placeholder='City'
            onChange={onChangeHandler}
            value={formData.city}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
            required
          />
          <input
            type="text"
            name="state"
            placeholder='State'
            onChange={onChangeHandler}
            value={formData.state}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
            required
          />
        </div>
        <div className='flex gap-3'>
          <input
            type="text"
            name="zipcode"
            placeholder="Zipcode"
            onChange={onChangeHandler}
            maxLength={6}
            pattern="\d{6}"
            title="PinCode must be exactly 6 digits"
            inputMode="numeric"
            value={formData.zipcode}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full text-black"
            required
          />

          <input
            type="text"
            name="country"
            placeholder='Country'
            onChange={onChangeHandler}
            value={formData.country}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full text-black'
            required
          />
        </div>
        <input
          type="text"
          name="phone"
          onChange={onChangeHandler}
          value={formData.phone}
          placeholder="Phone"
          maxLength={10}
          pattern="\d{10}"
          title="Phone number must be exactly 10 digits"
          inputMode="numeric"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full text-black"
          required
        />
      </div>


      {/* </form> */}
      {/* Right Side Text*/}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* PAYMENT METHOD */}
          <div className='flex gap-3 flex-col lg:flex-row'>
            {/* <div onClick={() => setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "stripe" ? "bg-green-400" : ""}`}></p>
              <img src={assets.stripe_logo} className='h-5 mx-4 bg-slate-50' alt="" />
            </div>

            <div onClick={() => setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "razorpay" ? "bg-green-400" : ""}`}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-4 bg-slate-100' alt="" />
            </div> */}

            <div onClick={() => setmethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? "bg-green-400" : ""}`}></p>
              <p className='text-gray-400 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-red-600 text-white px-16 py-3 text-sm'>PLACE ORDER</button>

          </div>

        </div>

      </div>
    </form>
  )
}

export default PlaceOrder

// import React, { useState } from 'react'
// import Title from '../Components/Title'
// import CartTotal from '../Components/CartTotal'
// import { assets } from '../assets/assets'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// const PlaceOrder = () => {
//   const [method, setmethod] = useState("cod");
//   const [formData,setFromData]=useState({
//     firstName:'',
//     lastName:'',
//     email:'',
//     street:'',
//     city:'',
//     state:'',
//     zipcode:'',
//     country:'',
//     phone:''
//   })

//   const onChangeHandler=(e)=>{
//     const name=e.target.name
//     const value=e.target.value

//     setFromData(data=>({...data,[name]:value}))

//   }


//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const phone = form.phone.value;

//     if (phone.length !== 10) {
//       toast.error("Phone number must be 10 digits.");
//       return;
//     }

//     // Show success toast
//     toast.success("Order placed successfully!", {
//       position: "top-center",
//       autoClose: 2000,
//       onClose: () => {
//         // Reload the same page after toast is shown
//         window.location.reload();
//       }
//     });
//   };

//   return (
//     <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>

//       {/* Toast Container */}
//       <ToastContainer />

//       {/* LEFT SIDE */}
//       <form onSubmit={handleSubmit} className='flex flex-col gap-4 w-full sm:max-w-[480px] text-black'>
//         <div className='text-xl sm:text-2xl my-3'>
//           <Title text1={"DELIVERY"} text2={"INFORMATION"} />
//         </div>

//         <div className='flex gap-3'>
//           <input type="text" onChange={onChangeHandler} value={formData.firstName} name="firstName" placeholder='First Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//           <input type="text" onChange={onChangeHandler} value={formData.lastName} name="lastName" placeholder='Last Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//         </div>

//         <input type="email" onChange={onChangeHandler} value={formData.email} name="email" placeholder='Email Address' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//         <input type="text" onChange={onChangeHandler} value={formData.street} name="street" placeholder='Street' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />

//         <div className='flex gap-3'>
//           <input type="text" onChange={onChangeHandler} value={formData.city} name="city" placeholder='City' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//           <input type="text" name="state" onChange={onChangeHandler} value={formData.state} placeholder='State' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//         </div>

//         <div className='flex gap-3'>
//           <input type="number" name="zipcode" onChange={onChangeHandler} value={formData.zipcode} placeholder='Zipcode' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//           <input type="text" name="country" onChange={onChangeHandler} value={formData.country} placeholder='Country' className='border border-gray-300 rounded py-1.5 px-3.5 w-full' required />
//         </div>

//         <input
//           type="tel"
//           name="phone"
//           onChange={onChangeHandler} value={formData.phone}
//           placeholder='Phone'
//           pattern="[0-9]{10}"
//           maxLength="10"
//           className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
//           required
//         />

//         {/* PAYMENT METHOD SECTION */}
//         <div className='mt-12'>
//           <Title text1={"PAYMENT"} text2={"METHOD"} />
//           <div className='flex gap-3 flex-col lg:flex-row'>
//             <div onClick={() => setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//               <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "stripe" ? "bg-green-400" : ""}`}></p>
//               <img src={assets.stripe_logo} className='h-5 mx-4 bg-slate-50' alt="" />
//             </div>

//             <div onClick={() => setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//               <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "razorpay" ? "bg-green-400" : ""}`}></p>
//               <img src={assets.razorpay_logo} className='h-5 mx-4 bg-slate-100' alt="" />
//             </div>

//             <div onClick={() => setmethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//               <p className={`min-w-3.5 h-3.5 border rounded-full ${method === "cod" ? "bg-green-400" : ""}`}></p>
//               <p className='text-gray-400 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
//             </div>
//           </div>

//           <div className='w-full text-end mt-8'>
//             <button type="submit" className='bg-red-600 text-white px-16 py-3 text-sm'>PLACE ORDER</button>
//           </div>
//         </div>
//       </form>

//       {/* RIGHT SIDE */}
//       <div className='mt-8 min-w-80'>
//         <CartTotal />
//       </div>
//     </div>
//   )
// }

// export default PlaceOrder;


