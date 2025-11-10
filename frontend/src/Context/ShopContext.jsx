import { createContext, useState } from "react"; 
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

export const ShopContext=createContext();

const ShopContextProvider=(props)=>{

    const currency ='₹';
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const delivery_fee = 10;
    const [search,setsearch]=useState('');
    const [showSearch,setshowSearch]=useState(false);
    const [cartitem,setcartitem]=useState({});
    const navigate=useNavigate()
    const [products,setproducts]=useState([]);
    const [token,settoken]=useState('')

    const addtocart=async(itemId,size)=>{
        if (!size) {
            toast.error('Select Product Size')
            return;
        }
        let cartdata = structuredClone(cartitem);
        if (cartdata[itemId]) {
            if(cartdata[itemId][size]){
                cartdata[itemId][size]+=1;
            }
            else{
                cartdata[itemId][size]=1;
            }
        }
        else{
            cartdata[itemId]={};
            cartdata[itemId][size]=1;
        }
        setcartitem(cartdata);
        
        if(token){
            try {
                // await axios.post(backendUrl + '/api/cart/add',{itemId,size},{headers:{token}})
                // await axios.post(backendUrl + '/api/cart/add', { cart: cartdata }, { headers: { token } })
                await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { token } })

            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }
    }

    const getcartcount=()=>{
        let totalcount=0;
        for(const items in cartitem)
        {
            for(const item in cartitem[items]){
                try {
                    if (cartitem[items][item]>0) {
                        totalcount+=cartitem[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalcount;
    }

    // const updatequantity=async(itemId,size,quantity)=>{

    //     let cartdata=structuredClone(cartitem);
    //     cartdata[itemId][size]=quantity;
    //     setcartitem(cartdata);

    //     if(token){
    //         try {
    //             await axios.post(backendUrl + '/api/cart/update',{itemId,size,quantity},{headers:{token}})
    //         } catch (error) {
    //             console.log(error);
    //             toast.error(error.message)
    //         }
    //     }
    // }


    const updatequantity = async (itemId, size, quantity) => {
    let cartdata = structuredClone(cartitem);

    if (quantity > 0) {
        if (!cartdata[itemId]) cartdata[itemId] = {};
        cartdata[itemId][size] = quantity;
    } else {
        // Remove the size
        if (cartdata[itemId] && cartdata[itemId][size]) {
            delete cartdata[itemId][size];
            // If no sizes left, remove the item itself
            if (Object.keys(cartdata[itemId]).length === 0) {
                delete cartdata[itemId];
            }
        }
    }

    setcartitem(cartdata);

    if (token) {
        try {
            await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { token } });
        } catch (error) {
            // console.log(error);
            toast.error(error.message);
        }
    }
};





    const getcartamount=()=>{
        let totalamt=0;
        for(const items in cartitem){
            let iteminfo=products.find((product)=>product._id===items);
            for(const item in cartitem[items]){
                try {
                    if(cartitem[items][item]>0){
                        totalamt+=iteminfo.price*cartitem[items][item]
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalamt;
    }

    const getProductsData=async()=>{
        try {
            const response=await axios.get(backendUrl + '/api/product/list')
            // console.log(response.data.data) ;
            if(response.data.success){
                setproducts(response.data.data);
            }
            else{
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }

    }

    // DELETE FEATURE
   // ✅ FIXED DELETE FUNCTION
// const deleteFromCart = async (itemId) => {
//   try {
//     let cartdata = structuredClone(cartitem);

//     // ✅ 1. Remove from local state
//     if (cartdata[itemId]) {
//       delete cartdata[itemId];
//     }
//     setcartitem(cartdata);

//     // ✅ 2. Sync with backend
//     if (token) {
//       const response = await axios.delete(
//         `${backendUrl}/api/cart/delete`,
//         {
//           headers: { token },
//           data: { itemId }   // ✅ send data in "data" property
//         }
//       );

//       if (response.data.success) {
//         toast.success("Product removed from cart");
//       } else {
//         toast.error(response.data.message);
//       }
//     }
//   } catch (error) {
//     // console.error(error);
//     // toast.error("Error removing item from cart");
//   }
// };

const deleteFromCart = async (itemId, size) => {
  try {
    let cartdata = structuredClone(cartitem);

    // ✅ 1. Remove only specific size from local state
    if (cartdata[itemId] && cartdata[itemId][size]) {
      delete cartdata[itemId][size]; // delete only selected size

      // agar us item ke koi size bache nahi
      if (Object.keys(cartdata[itemId]).length === 0) {
        delete cartdata[itemId];
      }
    }

    setcartitem(cartdata);

    // ✅ 2. Sync with backend (send both itemId & size)
    if (token) {
      const response = await axios.delete(
        `${backendUrl}/api/cart/delete`,
        {
          headers: { token },
          data: { itemId, size }
        }
      );

      if (response.data.success) {
        toast.success("Item removed from cart");
      } else {
        toast.error(response.data.message);
      }
    }
  } catch (error) {
    toast.error("Error removing item from cart");
  }
};




    const getUserCart=async(token)=>{
        try {
            // const response=await axios.get(backendUrl + '/api/cart/get',{headers:{token}})
            // const response = await axios.get(backendUrl + '/api/cart/get', { headers: { token } });
            const response=await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})

            if (response.data.success) {
                setcartitem(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

  



  


    useEffect(()=>{
        getProductsData();
    },[])

    useEffect(()=>{
        if(!token && localStorage.getItem('token')){
            settoken(localStorage.getItem('token'))
            getUserCart(localStorage.getItem('token'))
        }
    },[])

    const value={
        products , currency,delivery_fee,search,setsearch,setshowSearch,showSearch,
        cartitem,addtocart,getcartcount,updatequantity,getcartamount,navigate,backendUrl,
        settoken,token,setcartitem,deleteFromCart
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;