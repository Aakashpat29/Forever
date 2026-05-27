import {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const {productId} = useParams();
  const { products, currency , addToCart} = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {

    products.map((item) => {
      if(item._id === productId){
        setProductData(item);
        setImage(item.image[0]);
        console.log(item);
        return null;
      }
    })

  }

  useEffect (()=>{
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 border-gray-300 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product Data */}
      <div className = 'flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product Image */}
        <div className = 'flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className = 'flwx flex-col overflow-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item, index) => (
                <img src={item} alt={productData.name} key={index} className = {`w-[24%] sm:w-full sm:mb-2 flex-shrink-0 cursor-pointer ${image === item ? "border-2 border-gray-400" : "border border-gray-100"}`} onClick={() => setImage(item)} />
              ))
            }
          </div>
          <div className  = 'w-full sm:w-[91%]'>
              <img src = {image} alt={productData.name} className = 'w-full h-auto aspect-square object-contain' />
          </div>

        </div>

        {/* Product Details */}
        <div className = 'flex-1'>
          <h1 className ='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className = 'flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className = 'pl-2'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className = 'mt-5 text-gray-500 text-lg md:w-4/5'>{productData.description}</p>
          <div className = 'flex flex-col gap-4 my-8'>
              <p className = 'font-medium text-xl'>Select Size</p>
              <div className = 'flex gap-2'>
                {
                  productData.sizes.map((item, index) => (
                    <button onClick={()=> setSize(item)} className={`border px-4 py-2 border-gray-300 hover:bg-gray-300 cursor-pointer ${size === item ? "border-orange-500 bg-gray-300" : ""}`} key={index}>{item}</button>
                  ))
                }
              </div>
          </div>
          <button  onClick={() => {addToCart(productData._id, size);}} className='bg-black text-white px-8 w-[27%] py-3 text:sm active:bg-gray-700 font-medium cursor-pointer'>Add To Cart</button>
          <hr className ='mt-8 sm:w-4/5 border-t border-gray-300' />
          <div className = 'flex flex-col text-sm text-gray-500 gap-1 mt-5 '>
                <p>100% Original product.</p>
                <p>Cash on delivery is available on this product.</p>
                <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>

      </div>

      {/*Description and Reviews */}
      <div className = 'mt-20'>
        <div className = 'flex'>
          <b className = 'border border-gray-300 px-5 py-3 text-sm '>Description</b>
          <p className = 'border border-gray-300 px-5 py-3 text-sm '>Reviews (122)</p>
        </div>
        <div className = 'flex flex-col gap-4 border border-gray-300 px-6 py-6 text-sm text-gray-500'>
          <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
          <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>
      </div>
      
      {/* Related Products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />

    </div>
  ) : (
    <div className='opacity-0'>Product not found</div>
  )
}

export default Product