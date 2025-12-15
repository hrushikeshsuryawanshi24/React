// import { useEffect, useState } from "react";
// import Shimmer from "./Shimmer";
// import MOCK_MENU_DATA from "../utils/mockMenu";
// import { CDN_URL } from "../utils/constants";

// const RestaurantMenu = () => {
//   const [resInfo, setResInfo] = useState(null);

//   useEffect(() => {
//     setResInfo(MOCK_MENU_DATA[0].data);
//   }, []);

//   if (!resInfo) return <Shimmer />;

//   const { name } = resInfo.cards[2].card.card.info;

//   const itemCards =
//     resInfo.cards[4].groupedCard.cardGroupMap.REGULAR.cards[3].card.card
//       .itemCards;

//   return (
//     <div className="menu-page">
//       {/* CATEGORY HEADER */}
//       <div className="menu-category">
//         <h2>Recommended ({itemCards.length})</h2>
//         <span className="arrow">⌃</span>
//       </div>

//       {/* MENU ITEMS */}
//       {itemCards.map((item) => {
//         const info = item.card.info;

//         return (
//           <div className="menu-item" key={info.id}>
//             {/* LEFT */}
//             <div className="menu-item-left">
//               <span className="veg-badge">🟢</span>

//               {info.isBestseller && (
//                 <span className="bestseller-tag">★ Bestseller</span>
//               )}

//               <h3 className="item-name">{info.name}</h3>
//               <p className="item-price">₹{info.price / 100}</p>

//               <p className="item-rating">
//                 ⭐ {info.ratings?.aggregatedRating?.rating}
//                 <span className="rating-count">
//                   ({info.ratings?.aggregatedRating?.ratingCountV2})
//                 </span>
//               </p>

//               <button className="more-details">More Details</button>
//             </div>

//             {/* RIGHT */}
//             <div className="menu-item-right">
//               <img
//                 src={`${CDN_URL}${info.imageId}`}
//                 alt={info.name}
//               />
//               <button className="add-btn">ADD</button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default RestaurantMenu;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import MOCK_MENU_DATA from "../utils/mockMenu";
import { CDN_URL } from "../utils/constants";

const RestaurantMenu = () => {
  const { resId } = useParams(); // 👈 learning purpose only
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    // SAME menu for all restaurants (intentional)
    setResInfo(MOCK_MENU_DATA[0].data);
  }, [resId]); // dependency added for correctness

  if (!resInfo) return <Shimmer />;

  const restaurantInfo = resInfo.cards[2].card.card.info;

  const itemCards =
    resInfo.cards[4].groupedCard.cardGroupMap.REGULAR.cards[3].card.card
      .itemCards;

  return (
    <div className="menu-page">
      {/* RESTAURANT HEADER */}
      <h1>{restaurantInfo.name}</h1>
      <p>{restaurantInfo.cuisines.join(", ")}</p>
      <p>{restaurantInfo.costForTwoMessage}</p>

      {/* CATEGORY HEADER */}
      <div className="menu-category">
        <h2>Recommended ({itemCards.length})</h2>
        <span className="arrow">⌃</span>
      </div>

      {/* MENU ITEMS */}
      {itemCards.map((item) => {
        const info = item.card.info;

        return (
          <div className="menu-item" key={info.id}>
            {/* LEFT */}
            <div className="menu-item-left">
              <div className="item-meta">
                <span className="veg-badge">
                  <span className="veg-dot"></span>
                </span>

                {info.isBestseller && (
                  <span className="bestseller-tag">★ Bestseller</span>
                )}
              </div>

              <h3 className="item-name">{info.name}</h3>
              <p className="item-price">₹{info.price / 100}</p>

              <p className="item-rating">
                ⭐ {info.ratings?.aggregatedRating?.rating}
                <span className="rating-count">
                  ({info.ratings?.aggregatedRating?.ratingCountV2})
                </span>
              </p>

              <button className="more-details">More Details</button>
            </div>

            {/* RIGHT */}
            <div className="menu-item-right">
              <img src={`${CDN_URL}${info.imageId}`} alt={info.name} />
              <button className="add-btn">ADD</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
