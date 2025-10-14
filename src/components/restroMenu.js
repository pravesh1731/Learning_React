import React, { use } from 'react'
import { useEffect, useState } from "react";


const RestroMenu = () => {

    useEffect(() => {
        console.log("useEffect - RestroMenu");
        fetchMenu();
      }, []);

      const fetchMenu = async () => {
        const data = await fetch(
          "https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=22.1286006&lng=82.1380233&restaurantId=93855&submitAction=ENTER"
        );
        const json = await data.json();
        console.log(json);
      }
  return (
    <div className='menu'>
        {/* <h1>{resInfo.data.cards[]}</h1> */}
        <ul>
            <li>Paneer</li>
            <li>Biryani</li>
            <li>Check Masala</li>
            <li>IDLI</li>
            <li>DOSA</li>
        </ul>
    </div>
  )
}

export default RestroMenu