// import React, { useState,useEffect } from 'react';
// import './List.css';
// import axios from 'axios';
// import { useSnackbar } from 'notistack';

// const List = ({url}) => {
//   const { enqueueSnackbar } = useSnackbar();
//   const [list,setList] = useState([]);


//   const fetchList = async () => {
//     try {
//       const response = await axios.get(`${url}/api/food/list`);
//       console.log(response);
//       if (response.data.success) {
//         setList(response.data.data);
//       } else{
//         console.error(response.data.message);
//         enqueueSnackbar('Failed to fetch the food list.', { variant: 'error' });
//       }
//     } catch (error) {
//       console.error('Error fetching the list:', error);

//     }
//   };
//   const removeFood=async(foodId)=>{
//     const response=await axios.post(`${url}/api/food/remove`,{_id:foodId});
//     await fetchList();
//     if(response.data.success){
//       enqueueSnackbar('Success to Remove item', { variant: 'success' });
//     }else{
//       enqueueSnackbar('Failed to fetch the food list.', { variant: 'error' });
//     }

//   }
 
//   useEffect(() => {
//     console.log('Fetching the list...');
//     fetchList();
//   }, []);
//   return (
//     <div className="list add flex-col">
//       <p >All Foods lists</p>
//       <div className="list-table">
//         <div className="list-table-format title">
//           <b>Image</b>
//           <b>Name</b>
//           <b>Category</b>
//           <b>Price</b>
//           <b>Action</b>
//         </div>
//         {list.map((item, index) => {
//           return(
//           <div key={index} className="list-table-format">
//             <img src={`${url}/images/${item.image}`} alt={item.name} />
//             <p>{item.name}</p>
//             <p>{item.category}</p>
//             <p>${item.price}</p>
//              <p onClick={()=>removeFood(item._id)}className="cursor">X</p>
//           </div>
//           )
// })}
//       </div>
//     </div>
//   );
// };

// export default List;

import React, { useState, useEffect } from 'react';
import './List.css';
import axios from 'axios';
import { useSnackbar } from 'notistack';

const List = ({ url }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      console.log(response);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        console.error(response.data.message);
        enqueueSnackbar('Failed to fetch the food list.', { variant: 'error' });
      }
    } catch (error) {
      console.error('Error fetching the list:', error);
    }
  };

  const removeFood = async (foodId) => {
    const response = await axios.post(`${url}/api/food/remove`, { _id: foodId });
    await fetchList();
    if (response.data.success) {
      enqueueSnackbar('Successfully removed item', { variant: 'success' });
    } else {
      enqueueSnackbar('Failed to remove item.', { variant: 'error' });
    }
  };

  useEffect(() => {
    console.log('Fetching the list...');
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          // Ensure the image URL is valid (Cloudinary URL or fallback)
          const imageUrl = item.image.startsWith("http") 
            ? item.image 
            : `https://res.cloudinary.com/<your-cloud-name>/image/upload/${item.image}`;

          return (
            <div key={index} className="list-table-format">
              <img src={imageUrl} alt={item.name} style={{ width: "50px", height: "50px", objectFit: "cover" }} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <p onClick={() => removeFood(item._id)} className="cursor">X</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
