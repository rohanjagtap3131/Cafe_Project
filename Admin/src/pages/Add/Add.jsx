import React, {useState } from 'react'
import "./Add.css"
import { assets } from '../../assets/assets'
import axios from "axios"
import {useSnackbar } from 'notistack';


const Add = ({url}) => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  
  const [image,setImage]=useState(false);
  const [data,setData]=useState({
    name:"",
    description:"",
    price:"",
    category:"Cakes"
    });

    const onChangeHandler=(event)=>{
               const name=event.target.name;
               const value=event.target.value;
               setData(data=>({...data,[name]:value}));
    }
    const onSubmitHandler=async(event)=>{
        event.preventDefault();
        const formData=new FormData();
        formData.append("name",data.name);
        formData.append("description",data.description);
        formData.append("price",Number(data.price));
        formData.append("category",data.category);
        formData.append("image",image);
        const response=await axios.post(`${url}/api/food/add`,formData);
        if(response.data.success){
          enqueueSnackbar('Product added successfully!', { variant: 'success' });
           setData({
            name:"",
            description:"",
            price:"",
            category:"Cakes"
            });
        }else{
          setImage(false);
          enqueueSnackbar('Failed to add product.', { variant: 'error' });
        
        }
    }
  return (
    <div>
          <div className="add">
            <form className='flex-col grid place-items-center h-dvh bg-zinc-900/15 'onSubmit={onSubmitHandler}>
                <div className="add-image-upload flex-col">
                  <p>Upload Image</p>
                  <label htmlFor="image">
                    <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
                  </label>
                  <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required />
                </div>
                <div className="add-product-name flex-col">
                    <p>Product name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder='Type here' />
                </div>
                <div className="add-product-description flex-col">
                    <p>Product description</p>
                    <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Write content here' required></textarea>
                </div>
                <div className="add-category-price">
                    <div className="add-category flex-col">
                        <p>Product cat</p>
                        <select onChange={onChangeHandler} value={data.category} name="category" >
                            <option value="Cakes">Cakes</option>
                            <option value="Brownies">Brownies</option>
                            <option value="Deserts">Deserts</option>
                            <option value="Pastries">Pastries</option>
                            <option value="Biscuits">Biscuits</option>
                            <option value="Tea Cakes">Tea Cakes</option>
                            <option value="Sandwiches">Sandwiches</option>
                           </select>
                           </div>
                           <div className="add-price flex-col">
                            <p>Product price</p>
                            <input onChange={onChangeHandler} value={data.price} type="number" name='price'placeholder='$200' />
                           </div>
                </div>
                <button type="submit" className='add-btn'>ADD</button>
            </form>
          
          </div>

    </div>
  )
}

export default Add