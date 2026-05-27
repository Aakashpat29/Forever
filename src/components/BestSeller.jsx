import {useState, useEffect} from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductsItems from './ProductsItems'

const BestSeller = () => {

    const {products} = useContext(ShopContext);
    const [bestseller, setBestseller] = useState([]);

    useEffect(() => {
    const bestProducts = products.filter((item) => item.bestseller);
    setBestseller(bestProducts.slice(0, 5)); // Limiting to top 5 bestsellers
    }, [products]);

  return (
    <div className = 'my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1 = "Best" text2 = "Sellers"/>
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                Explore our best-selling products that have captured the hearts of our customers. From timeless classics to trendy must-haves, these items are the epitome of style and quality.
            </p>
        </div>

        {/* Rendering bestSellers Product */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {bestseller.map((item, index) => (
                <ProductsItems 
                    key={index} 
                    id={item._id} 
                    image={item.image} 
                    name={item.name} 
                    price={item.price} 
                />
            ))}
        </div>
    </div>

  )
}

export default BestSeller;