import RestoCard from "./RestroCard";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { addItem ,removeItem} from "./utils/cartSlice";
import { useDispatch } from "react-redux";

// import Shimmer from "./Shimmer";

const Body = () => {
  const dispatch = useDispatch();
  // hook ka use kr kai variable to declear krna jis-se react ko pta chl jaye ki jb ye variable change hoga to mujhe re-render krna hai
  const [allRestaurants, setAllRestaurants] = useState([
  {
    id: 1,
    resName: "Spicy Grill",
    rating: 4.5,
    deliveryTime: "30 min",
    src: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
  },
  {
    id: 2,
    resName: "The Bombay Canteen",
    rating: 4.7,
    deliveryTime: "25 min",
    src: "https://blog.swiggy.com/wp-content/uploads/2024/09/Image-1_-Thepla-1024x538.png"
  },
  {
    id: 3,
    resName: "Indian Accent",
    rating: 4.8,
    deliveryTime: "35 min",
    src: "https://blog.swiggy.com/wp-content/uploads/2024/09/Image-1_Paneer-Butter-Masala-1024x538.png"
  },
  {
    id: 4,
    resName: "Masque",
    rating: 4.6,
    deliveryTime: "40 min",
    src: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
  },
  {
    id: 5,
    resName: "Bomra’s",
    rating: 4.5,
    deliveryTime: "30 min",
    src: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
  },
  {
    id: 6,
    resName: "The Table Mumbai",
    rating: 4.6,
    deliveryTime: "28 min",
    src: "https://res.cloudinary.com/rainforest-cruises/images/c_fill,g_auto/f_auto,q_auto/w_1120,h_732,c_fill,g_auto/v1661887113/indian-food/indian-food-1120x732.jpg"
  },
  {
    id: 7,
    resName: "Trishna",
    rating: 4.4,
    deliveryTime: "32 min",
    src: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
  },
  {
    id: 8,
    resName: "Olive Bar & Kitchen",
    rating: 4.5,
    deliveryTime: "33 min",
    src: "https://lh6.googleusercontent.com/Do6DtXylFh6Hud7cm94kt2CtlKXh7DrNT4vO8KF7E2bl0W9pxhiLMxCo8NTp72CjoTeewywDwc4Aqekb7XCNJmhD2Qc2rjz4rJ_aO9ljfHHa2Y9Tk9SMvWWLpVtn0iv8sTi8k0znPGZNIAn_kGS03h8"
  },
  {
    id: 9,
    resName: "Farzi Café",
    rating: 4.3,
    deliveryTime: "27 min",
    src: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
  },
  {
    id: 10,
    resName: "Pujol",
    rating: 4.9,
    deliveryTime: "45 min",
    src: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
  },
  {
    id: 11,
    resName: "Le Bernardin",
    rating: 4.8,
    deliveryTime: "50 min",
    src: "https://www.tastingtable.com/img/gallery/22-egg-dishes-from-india-you-need-to-try-at-least-once/intro-1688068754.jpg"
  },
  {
    id: 12,
    resName: "NOMA",
    rating: 4.9,
    deliveryTime: "55 min",
    src: "https://static01.nyt.com/images/2023/12/11/multimedia/11top-dishes-national7-zqfk/11top-dishes-national7-zqfk-articleLarge.jpg?quality=75&auto=webp&disable=upscale"
  },
  {
    id: 13,
    resName: "Catermax",
    rating: 4.2,
    deliveryTime: "30 min",
    src: "https://hips.hearstapps.com/hmg-prod/images/smashed-brussels-sprouts-index-6733770d3f5f4.jpg?crop=1.00xw:1.00xh;0,0&resize=1200:*"
  },
  {
    id: 14,
    resName: "Easy Bistrobar",
    rating: 4.4,
    deliveryTime: "29 min",
    src: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
  },
  {
    id: 15,
    resName: "Chef Eric Paz Catering",
    rating: 4.3,
    deliveryTime: "34 min",
    src: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
  }
]
);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setFilteredRestaurants(allRestaurants);
  }, [allRestaurants]);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=22.1286006&lng=82.1380233&carousel=true&third_party_vendor=1"
    );
    const json = await data.json();
    const restaurants = json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
    setAllRestaurants(restaurants);
    setFilteredRestaurants(restaurants);
    console.log(restaurants);
  };

  // if (filteredRestaurants.length === 0) {
  //   return <Shimmer />;
  // }

  return (
    <div className="body">
      <div className="flex">
        <div >
          <input
            className="border border-solid ml-5"
            type="text"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="bg-green-300 rounded-sm mx-5 py-1 px-4"
            onClick={() => {
              console.log("Search clicked with text:", searchText);
              console.log("All restaurants:", allRestaurants);
              const filteredResto = allRestaurants.filter((resto) => {
                const name = resto?.info?.name || resto?.resName;
                return name?.toLowerCase()?.includes(searchText.toLowerCase());
              });
              console.log("Filtered restaurants:", filteredResto);
              setFilteredRestaurants(filteredResto);
            }}
          >
            Search
          </button>
        </div>

        <button
          className="rounded-sm bg-gray-400 px-4 "
          onClick={() => {
            console.log("Top rated clicked");
            console.log("All restaurants:", allRestaurants);
            const topRatedRestaurants = allRestaurants.filter((res) => {
              const rating = res?.info?.avgRating || res?.rating;
              console.log("Restaurant rating:", rating);
              return rating > 4.2;
            });
            console.log("Top rated restaurants:", topRatedRestaurants);
            setFilteredRestaurants(topRatedRestaurants);
          }}
        >
          Top Rated Restaurants
        </button>
        
        <button
          className="rounded-sm bg-blue-400 px-4 mx-4"
          onClick={() => {
            setFilteredRestaurants(allRestaurants);
            setSearchText("");
          }}
        >
          Show All Restaurants
        </button>
       < button onClick={()=>{dispatch(addItem("chicken"))}} className=" border-gray-500 cursor-pointer bg-green-500 p-2 rounded-xl">
       Add Items at Cart
       </button>
      </div>
      <div className="flex flex-wrap">
        {filteredRestaurants.map((resturantData) => {
          const rId = resturantData?.info?.id || resturantData?.id;
          return (
            <Link to="/restaurants/menu" key={rId} className="block">
              <RestoCard resData={resturantData} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}; 

export default Body;
