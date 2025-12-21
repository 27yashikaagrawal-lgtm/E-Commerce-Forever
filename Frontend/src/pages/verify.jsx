import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Verify = () => {

    const {navigate,setCartItems,backendUrl,token} = useContext(ShopContext);
    const [searchParams,setSearchParams]= useSearchParams();

    const success = searchParams.get('success');
    const orderId = searchParams.get('orderId');
    const verifyPayment = async () => {
        try{
            if(!token) return null;

            const response = await axios.post(backendUrl + '/api/order/verifyStripe',{success,orderId},{headers:{token}});
            if(response.data.success){
                setCartItems({});
                navigate('/orders');
            }
            else{
                navigate('/cart');
            }
        }
        catch(err){
            console.log(err);
            toast.error(err.message);
            
        }
    }

    useEffect(()=>{
        verifyPayment();
    },[token,success,orderId]);

  return (
    <div>

    </div>
  )
}

export default Verify