// import React from 'react';
// import { createRoot } from "react-dom/client";
import {  useState } from "react";
// const Rating = () => {
//   const [activeIndex,setActiveIndex] = useState(-1);
//   return (
//     <div id="rating">
//     {[0,1,2,3,4].map((idx)=>(
// 		<span key={idx}
// 		className={idx<=activeIndex ? "active" : ""}
// 		onClick={()=>setActiveIndex(idx)}
// 		>
// 	*
// 	</span>

// ))}

//     </div>
//   );

// };

const List = (props:any) => {
  const [items, setItems] = useState(props.items);
  const handleClick = (index:any) => {
    const newList = [...items];
    const [clickedItem] = newList.splice(index, 1);
    newList.unshift(clickedItem);
    setItems(newList);
  };
  return (
    <ul>
      {items.map((item:any, idx:number) => (
        <li key={item} onClick={() => handleClick(idx)}>
          {item}
        </li>
      ))}
    </ul>
  );
};
export default List;
