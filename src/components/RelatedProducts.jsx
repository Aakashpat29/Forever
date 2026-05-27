// import React from 'react'

import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title"
import ProductsItems from "./ProductsItems"

const RelatedProducts = ({category, subCategory}) => {

    const { products } = useContext(ShopContext)
    const [related , setRelated ] = useState([])

    useEffect(() => {

        if(products.length > 0){
            let productCopy = products.slice();

            productCopy = productCopy.filter((item)=> category === item.category );
            productCopy = productCopy.filter((item)=>subCategory === item.subCategory);            

            setRelated(productCopy.slice(0,5));
        }

    }, [products])

  return (
    <div className="my-24">
      <div className = 'text-center text-3xl py-2'>
        <Title text1={'Related'} text2={'Products'} />
      </div>

      <div className = 'grid grid-col gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6 mt-6'>
        {
          related.map((item, index)=> (
            <ProductsItems 
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}          
            />
          ))
        }
      </div>

    </div>
  )
}

export default RelatedProducts