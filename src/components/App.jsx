import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "../pages/Product";
import AppLayout from "../pages/AppLayout";
import Homepage from "../pages/Homepage";
import PageNotFound from "../pages/PageNotFound";
import Login from "../pages/Login";
import Pricing from "../pages/Pricing";
import CityList from "./CityList";
import { useEffect, useState } from "react";
import CountryList from "./CountryList";
import City from "./City";

const BASE_URL='http://localhost:3000'

function App() {

  const [cities, setCities]=useState([]);
  const [isLoading, setIsLoading]=useState(false);

  useEffect(function(){
    const controller= new AbortController();
      async function fetchCities(){
        setIsLoading(true)
          try {
            const res=await fetch(`${BASE_URL}/cities`,{
              signal: controller.signal
            });
            const data=await res.json();
            console.log(data);
            setCities(data);

          } catch (error) {
            if(error.name!=='AbortError'){
              console.log(error);
            alert("An Error occured while fetching data")
            }
          }
          finally{
            setIsLoading(false);
          }
      }
      fetchCities();

      return ()=> controller.abort();
  },[])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="product" element={<Product />}></Route>
        <Route path="pricing" element={<Pricing />}></Route>
        <Route path="login" element={<Login />}></Route>
        <Route path="app" element={<AppLayout />}>
              <Route index element={<CityList cities={cities} isLoading={isLoading}/>} />
              <Route path="cities" element={<CityList cities={cities} isLoading={isLoading}  />}></Route>
              <Route path="cities/:id" element={<City/>}></Route>
              <Route path="countries" element={<CountryList cities={cities} isLoading={isLoading}/>}></Route>
              <Route path="form" element={<p>Form</p>}></Route>
        </Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
