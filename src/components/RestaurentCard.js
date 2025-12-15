import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const info = resData?.info || {};

  const {
    cloudinaryImageId,
    name,
    cuisines = [],
    avgRating,
    areaName,
    sla,
  } = info;

  const imgSrc = cloudinaryImageId
    ? `${CDN_URL}${cloudinaryImageId}`
    : "https://via.placeholder.com/300x200";

  return (
    <div className="res-card">
      <img className="res-image" src={imgSrc} alt={name} />

      <div className="res-details">
        <h3 className="res-name">{name}</h3>

        <div className="res-rating-time">
          <span className="res-rating">  ⭐ {avgRating}</span>
          <span className="res-time">   {sla?.slaString}</span>
        </div>

        <p className="res-cuisine">  {cuisines.join(", ")}</p>
        <p className="res-cost">  {areaName}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;
