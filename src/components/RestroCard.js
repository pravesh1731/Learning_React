const RestoCard = (props) => {
    const {resData} = props;
    
    // Handle both hardcoded data and API data structures
    const resName = resData?.info?.name || resData?.resName;
    const rating = resData?.info?.avgRating || resData?.rating;
    const deliveryTime = resData?.info?.sla?.deliveryTime ? `${resData?.info?.sla?.deliveryTime} min` : resData?.deliveryTime;
    const src = resData?.info?.cloudinaryImageId 
      ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${resData.info.cloudinaryImageId}`
      : resData?.src;
    
  return (
  <div className=" w-40 bg-amber-100 m-5 p-5 rounded-lg hover:bg-amber-300  cursor-pointer">
    <img
      className="rounded-lg h-24"
      src={src}
      alt="Restaurant Logo"
    />
    <div className="resto-details">
    <h2 className="font-bold my-2">{resName}</h2>
    <h4>⭐ {rating}</h4>
    <p>🕐 {deliveryTime}</p>
    </div>
  </div>
  )
};

export default RestoCard;