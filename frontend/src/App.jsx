import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'

function App() {


const [products, setProducts] = useState([])   // hooks inbuild function in react to do some specific task 
  const [error, setError] = useState(false)
  const[loading, setLoading] = useState(false)
  const [search, setSearch] = useState('wooden')
  


 useEffect(() => {

  /// first setep controller
  const contoller = new AbortController();
    (async () => {  /// EFi Function used to execute the function immediately means api call first render  
      try {
        setLoading(true)
        setError(false)
        const response  = await axios.get('/api/products/?search=' + search ,
         {signal: contoller.signal})/// sceond setep pass signal in axios   
        console.log(response.data);
        setProducts(response.data)
        setLoading(false)
      } catch (error){
        if (axios.isCancel(error)) {
          console.log('Request Cancelled',error.message); ///  third step handle the error
          return
          
        }
        setError(true)
        setLoading(false)
      }
   
    })();

return () => {
  contoller.abort(); /// cleanup step abort the request
}
  }, [search]) 




  


  return (
    <>
      <input type="text"placeholder='Search'
      value={search} 
      onChange={(e) => setSearch(e.target.value)} 
      />

      <h1>API HANDLING LIKE A PRO</h1>
      {loading && <h1>Loading....</h1>}
      {error && <h1>Something went wrong</h1>}
      <h2>Number of Products are : {products.length} </h2>
    </>
  )
}

export default App




/// customReactQuery is a custom hook

/* const  {loading,products,error} = customReactQuery ( '/api/products')

const customReactQuery = (urlpath) => {
  const [products, setProducts] = useState([])
  const [error, setError] = useState(false)
  const[loading, setLoading] = useState(false)
  


 useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        setError(false)
        const response  = await axios.get(urlpath || '/api/products')   
        console.log(response.data);
        setProducts(response.data)
        setLoading(false)
      } catch (error){
        setError(true)
        setLoading(false)
      }
   
    })();
  }, []) 

  return {products,error,loading}
} */
  


 /*  if (error) {
    return <h1>Something went wrong</h1>
  }

  if (loading) {
    return <h1>Loading....</h1>
  } */

 




