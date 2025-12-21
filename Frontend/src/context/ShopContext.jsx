import  { createContext,useEffect,useState } from 'react'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
const ShopContext = createContext();

const ShopContextProvider = (props)=>{

    const currency = '$';
    const deleivery_fee  = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [search,setSearch] = useState('');
    const [showSearch,setShowSearch] = useState(true);
    const [cartItems,setCartItems] = useState({});
    const [products,setProducts] = useState([])
    const [token,setToken] = useState('');
    const navigate = useNavigate();

    const addToCart = async (itemId,size) => {

        if(!size){
            toast.error('Select Product Size ');
            return;
        }
        let cartData = structuredClone(cartItems);

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] +=1;
            }
            else{
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        setCartItems(cartData);
         if(token){
            try{
                await axios.post(backendUrl + '/api/cart/add',{itemId,size},{headers:{token}});
            }
            catch(err){
                console.log(err);
                toast.error(err.message);
            }
         }
    }

    const getCartCount =  () =>{
        let totalCount = 0;
        for(const items in cartItems){
            for(const item in cartItems[items]){
                try{
                    if(cartItems[items][item]>0){
                        totalCount+=cartItems[items][item];
                    }
                }
                catch(err){

                }
            }
        }
        return totalCount;
    }
    
    const updateQuantity = async (itemId,size,quantity)=>{
        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity;
        setCartItems(cartData);
        if(token){
            try{
                await axios.post(backendUrl + '/api/cart/update',{itemId,size,quantity},{headers:{token}});
            }
            catch(err){
                console.log(err);
                toast.error(err.message);
            }
         }
    }

    const getCartAmount = () =>{
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product)=>product._id === items);
            for(const item in cartItems[items]){
                try{
                    if(cartItems[items][item] > 0){
                        totalAmount+= itemInfo.price* cartItems[items][item];
                    }
                }
                catch(err){

                }
            }
        }
        return totalAmount;
    }

    const getProductData = async () =>{
        try{
            const response =  await axios.get(backendUrl + '/api/product/list');
            if(response.data.success){
                setProducts(response.data.products);
            }
            else{
                toast.error(response.data.message);
            }
        }
        catch(err){
            console.log(err);
            toast.error(err.message);
            
        }
    }
    const getUserCart = async (token) => {
        try{
            const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}});
            if(response.data.success){
                setCartItems(response.data.cartData);
            }
            
        }
        catch(err){
            toast.error(err.message);
        }
    }

    useEffect(()=>{
        getProductData();
    },[])

    // if we refresh our page then we should stay logged in 
    // useEffect(()=>{
    //     if(!token && localStorage.getItem('token')){
    //         setToken(localStorage.getItem('token'));
    //         getUserCart(localStorage.getItem('token'));
    //     }
    // },[token]);


    useEffect(() => {
  const storedToken = localStorage.getItem("token");
  if (!storedToken) return;

  const verifyUser = async () => {
    try {
      const res = await axios.post(
        backendUrl + "/api/user/verify",
        {},
        { headers: { token: storedToken } }
      );

      if (res.data.success) {
        setToken(storedToken);
        getUserCart(storedToken);
      } else {
        localStorage.removeItem("token");
        setToken("");
      }
    } catch (err) {
      localStorage.removeItem("token");
      setToken("");
    }
  };

  verifyUser();
}, []);

    const value = {
        // Add your context values here 
        products,
        currency,
        deleivery_fee,
        search,setSearch,showSearch,setShowSearch,
        cartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate,
        backendUrl,token,setToken,setCartItems
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
export { ShopContext, ShopContextProvider };
