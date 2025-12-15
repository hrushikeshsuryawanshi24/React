const MOCK_MENU_DATA = [
  {
    statusCode: 0,
    data: {
      statusMessage: "done successfully",
      cards: [
        {
          card: {
            card: {
              "@type":
                "type.googleapis.com/swiggy.gandalf.widgets.v2.TextBoxV2",
              text: "Shamsundar Misal",
              headerStyling: {
                textColor: "text_Highest_Emphasis",
                textVariant: "header_H3_Black",
              },
            },
          },
        },
        {
          card: {
            card: {
              "@type":
                "type.googleapis.com/swiggy.gandalf.widgets.v2.RestaurantBlTab",
              tabs: [
                {
                  id: "Order Online",
                  title: "Order Online",
                },
              ],
            },
          },
        },
        {
          card: {
            card: {
              "@type":
                "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
              info: {
                id: "283956",
                name: "Shamsundar Misal",
                city: "Nashik",
                slugs: {
                  restaurant: "shamsundar-misal-satpur-satpur-2",
                  city: "nashik",
                },
                uniqueId: "e51e6528-4859-48c8-8fed-e84c17dc2d76",
                cloudinaryImageId: "kf0x6rjco7zgqdecnsk5",
                locality: "MIDC Area",
                areaName: "Satpur MIDC",
                costForTwo: "25000",
                costForTwoMessage: "₹250 for two",
                cuisines: ["North Indian", "Fast Food"],
                avgRating: 4.5,
                veg: true,
                feeDetails: {
                  restaurantId: "283956",
                  fees: [{}],
                },
                parentId: "181557",
                avgRatingString: "4.5",
                totalRatingsString: "6.1K+ ratings",
                sla: {
                  restaurantId: "283956",
                  deliveryTime: 36,
                  minDeliveryTime: 35,
                  maxDeliveryTime: 40,
                  lastMileTravel: 6.9,
                  serviceability: "SERVICEABLE",
                  stressFactor: 1,
                  rainMode: "RAIN_MODE_NONE",
                  longDistance: "LONG_DISTANCE_NOT_LONG_DISTANCE",
                  zoneId: 550,
                  slaString: "35-40 MINS",
                  lastMileTravelString: "6.9 km",
                  iconType: "ICON_TYPE_EMPTY",
                },
                availability: {
                  nextCloseTime: "2025-12-13 21:00:00",
                  visibility: true,
                  opened: true,
                  restaurantClosedMeta: {},
                },
                aggregatedDiscountInfo: {
                  header: "Free delivery",
                  shortDescriptionList: [
                    {
                      meta: "Free Delivery",
                      discountType: "FREE_DELIVERY",
                      operationType: "SUPER",
                    },
                    {
                      meta: "Freedel",
                      discountType: "FREE_DELIVERY",
                      operationType: "RESTAURANT",
                    },
                  ],
                  descriptionList: [
                    {
                      meta: "Free Delivery",
                      discountType: "FREE_DELIVERY",
                      operationType: "SUPER",
                    },
                    {
                      meta: "Freedel",
                      discountType: "FREE_DELIVERY",
                      operationType: "RESTAURANT",
                    },
                  ],
                  visible: true,
                },
                badges: {},
                slugString: "shamsundar-misal-satpur-satpur-2",
                isOpen: true,
                labels: [
                  {
                    title: "Timings",
                    message: "null",
                  },
                  {
                    title: "Address",
                    message:
                      "P 17, Road C MIDC Area, Satpur Colony, Nashik, Maharashtra 422007",
                  },
                  {
                    title: "Cuisines",
                    message: "North Indian,Fast Food",
                  },
                ],
                totalRatings: 6100,
                aggregatedDiscountInfoV2: {
                  header: "Free delivery",
                  shortDescriptionList: [
                    {
                      meta: "Free Delivery",
                      discountType: "FREE_DELIVERY",
                      operationType: "SUPER",
                    },
                    {
                      meta: "Freedel",
                      discountType: "FREE_DELIVERY",
                      operationType: "RESTAURANT",
                    },
                  ],
                  descriptionList: [
                    {
                      meta: "Free Delivery",
                      discountType: "FREE_DELIVERY",
                      operationType: "SUPER",
                    },
                    {
                      meta: "Freedel",
                      discountType: "FREE_DELIVERY",
                      operationType: "RESTAURANT",
                    },
                  ],
                },
                type: "F",
                nudgeBanners: [
                  {
                    minValue: 69,
                    maxValue: 99,
                    priority: 1,
                    discountInfo: {
                      discountType: "FREE_DELIVERY",
                    },
                    lockedMessage:
                      "Add items worth ₹<amount> more & get <b>Free Delivery</b>",
                    unlockedMessage:
                      "Yay! You’ve unlocked <b>Free Delivery</b>",
                    unlockedStyling: {
                      backgroundColor: "#FAD9D2",
                      textColor: "#EE4B5E",
                    },
                    logoCtx: {
                      logo: "Food_EO/ONE_logo_item_nudge.png",
                    },
                    movComputationType: "MOV_COMPUTATION_TYPE_DISCOUNTED_PRICE",
                  },
                ],
                headerBanner: {
                  url: "swiggy://webview?is_external=false&webview_url=https://www.swiggy.com/restaurant-info/283956",
                },
                generalPurposeInfoListV2: [
                  {
                    cta: {
                      info: {
                        recordings: {},
                      },
                      linkCta: {},
                    },
                  },
                ],
                loyaltyDiscoverPresentationInfo: {
                  logoCtx: {
                    logo: "v1634558776/swiggy_one/OneLogo_3x.png",
                  },
                  freedelMessage: "Free delivery on orders above ₹99",
                },
                ratingSlab: "RATING_SLAB_5",
                orderabilityCommunication: {
                  title: {},
                  subTitle: {},
                  message: {},
                  customIcon: {},
                  commsStyling: {},
                },
                hasBestsellerItems: true,
                cartOrderabilityNudgeBanner: {
                  parameters: {},
                  presentation: {},
                },
                latLong: "20.000832,73.742053",
                backgroundImageOverlayInfo: {},
                featuredSectionInfo: {},
              },
              analytics: {},
            },
            relevance: {
              type: "RELEVANCE_TYPE_ON_MENU_ITEM_CART_UPDATE",
              sectionId: "MENU_ITEM_CART_UPDATE_POP_CROUTON",
            },
          },
        },
        {
          card: {
            card: {
              "@type":
                "type.googleapis.com/swiggy.gandalf.widgets.v2.GridWidget",
              layout: {
                rows: 1,
                columns: 5,
                horizontalScrollEnabled: true,
                itemSpacing: 12,
                lineSpacing: 10,
                widgetPadding: {},
                containerStyle: {
                  containerPadding: {
                    left: 10,
                    right: 10,
                    bottom: 16,
                  },
                },
              },
              id: "offerCollectionWidget_UX4",
              gridElements: {
                infoWithStyle: {
                  "@type":
                    "type.googleapis.com/swiggy.presentation.food.v2.OfferInfoWithStyle",
                  offers: [
                    {
                      info: {
                        header: "Extra ₹25 off",
                        offerTagColor: "#E46D47",
                        logoBottom:
                          "rng/md/ads/production/d07196b25b85d1fd9951e10c255ab737",
                        offerIds: ["1543463e-b786-4168-81e0-3ba7274c88e8"],
                        expiryTime: "1970-01-01T00:00:00Z",
                        description: "APPLICABLE OVER & ABOVE COUPONS",
                        offerType: "offers",
                        restId: "283956",
                        offerLogo:
                          "rng/md/ads/production/d07196b25b85d1fd9951e10c255ab737",
                        descriptionTextColor: "#7302060C",
                      },
                      cta: {
                        type: "OFFER_HALF_CARD",
                      },
                    },
                    {
                      info: {
                        header: "20% OFF UPTO ₹130",
                        offerTagColor: "#E46D47",
                        logoBottom:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/5/2b8e3bf0-4c0e-42b4-8c6b-2932fbd44c70_BankofBarodaMenuLogo.png",
                        offerIds: ["b3a3d88b-8ef7-4d7e-aa8b-982fc54feb32"],
                        expiryTime: "1970-01-01T00:00:00Z",
                        couponCode: "USE BOBDC130",
                        description: "ABOVE ₹499",
                        offerType: "offers",
                        restId: "283956",
                        offerLogo:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/5/2b8e3bf0-4c0e-42b4-8c6b-2932fbd44c70_BankofBarodaMenuLogo.png",
                        descriptionTextColor: "#7302060C",
                        primaryDescription: "USE BOBDC130",
                      },
                      cta: {
                        type: "OFFER_HALF_CARD",
                      },
                    },
                    {
                      info: {
                        header: "FLAT ₹50 OFF",
                        offerTagColor: "#E46D47",
                        logoBottom:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/8/27b56e14-7295-498e-85f1-68974be9b742_ICICIMenuLogo.png",
                        offerIds: ["874b93a8-ff3f-486e-a214-6461f3473fc2"],
                        expiryTime: "1970-01-01T00:00:00Z",
                        couponCode: "NO CODE REQUIRED",
                        description: "ABOVE ₹599",
                        offerType: "offers",
                        restId: "283956",
                        offerLogo:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/8/27b56e14-7295-498e-85f1-68974be9b742_ICICIMenuLogo.png",
                        descriptionTextColor: "#7302060C",
                        primaryDescription: "NO CODE REQUIRED",
                      },
                      cta: {
                        type: "OFFER_HALF_CARD",
                      },
                    },
                    {
                      info: {
                        header: "7.5% OFF UPTO ₹100",
                        offerTagColor: "#E46D47",
                        logoBottom:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/11/30/8c558ee4-4d93-4c9a-8cc5-5f615532929a_YESBankMenuLogoNew1.png",
                        offerIds: ["c85fbe8f-7890-4a28-8ce8-af4536680043"],
                        expiryTime: "1970-01-01T00:00:00Z",
                        couponCode: "NO CODE REQUIRED",
                        description: "ABOVE ₹399",
                        offerType: "offers",
                        restId: "283956",
                        offerLogo:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/11/30/8c558ee4-4d93-4c9a-8cc5-5f615532929a_YESBankMenuLogoNew1.png",
                        descriptionTextColor: "#7302060C",
                        primaryDescription: "NO CODE REQUIRED",
                      },
                      cta: {
                        type: "OFFER_HALF_CARD",
                      },
                    },
                    {
                      info: {
                        header: "FLAT ₹150 OFF",
                        offerTagColor: "#E46D47",
                        logoBottom:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/5/9d85077f-6a13-4c9d-b753-7a1fe642f3fe_AMEXMenuLogo.png",
                        offerIds: ["8d9a15ce-f209-4bc8-a0dd-df32bb779635"],
                        expiryTime: "1970-01-01T00:00:00Z",
                        couponCode: "USE AMEX150",
                        description: "ABOVE ₹600",
                        offerType: "offers",
                        restId: "283956",
                        offerLogo:
                          "MARKETING_BANNERS/IMAGES/OFFERS/2025/12/5/9d85077f-6a13-4c9d-b753-7a1fe642f3fe_AMEXMenuLogo.png",
                        descriptionTextColor: "#7302060C",
                        primaryDescription: "USE AMEX150",
                      },
                      cta: {
                        type: "OFFER_HALF_CARD",
                      },
                    },
                  ],
                  habitMilestoneInfo: {
                    callout: {
                      icon: "v1696923640/Habit_Forming/Menu-page-milestone-locked-3X.png",
                      heading: "Flat ₹35 off",
                      description: "Place 1 more order to unlock this reward!",
                    },
                  },
                  loyaltyDiscoverPresentationInfo: {
                    logoCtx: {},
                  },
                },
              },
            },
          },
        },
        {
          groupedCard: {
            cardGroupMap: {
              REGULAR: {
                cards: [
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.MenuVegFilterAndBadge",
                        isPureVeg: true,
                        badges: {},
                        vegOnlyDetails: {
                          imageId: "AutoVegOnly_qkjowj",
                          title: "Showing only vegetarian options.",
                          description:
                            "Tap on the VEG ONLY button to turn off the setting",
                        },
                        topRatedFilter: {
                          attributes: {
                            displayText: "Ratings 4.0+",
                          },
                        },
                        kidsCategoryFilter: {
                          attributes: {
                            displayText: "Kids Favourites",
                            tooltip: {
                              enabled: true,
                              displayText:
                                "Kids Favourites Filter applied. Remove this filter to see the full Menu.",
                            },
                          },
                        },
                        vegFilter: {
                          attributes: {
                            displayText: "VEG",
                          },
                        },
                        nonvegFilter: {
                          attributes: {
                            displayText: "NONVEG",
                          },
                        },
                      },
                      relevance: {
                        type: "RELEVANCE_TYPE_ON_MENU_FILTER_TOGGLED",
                        sectionId: "MENU_FILTER_TOGGLE",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.MenuReorder",
                        name: "Want to repeat?",
                        dishes: [
                          {
                            info: {
                              id: "55240247",
                              name: "Misal Pav",
                              category: "Shamsundar Special",
                              description:
                                "A popular Maharashtrian delicacy with sprouts topped with flavorsome gravy served with soft pav, and onion",
                              imageId: "n4aciwbgyrg9eo5xvs5c",
                              inStock: 1,
                              isVeg: 1,
                              price: 12000,
                              variants: {},
                              variantsV2: {},
                              itemAttribute: {
                                vegClassifier: "VEG",
                                portionSize: "Serves 1",
                              },
                              ribbon: {
                                text: "Bestseller",
                                textColor: "#ffffff",
                                topBackgroundColor: "#d53d4c",
                                bottomBackgroundColor: "#b02331",
                              },
                              showImage: true,
                              type: "ITEM",
                              itemBadge: {},
                              badgesV2: {},
                              isBestseller: true,
                              ratings: {
                                aggregatedRating: {
                                  rating: "4.4",
                                  ratingCount: "4294 ratings",
                                  ratingCountV2: "4.3K+",
                                },
                                ratingsPresentationConfig: {
                                  bgGradient: {
                                    colours: ["#C8F9E5", "#00FFFFFF"],
                                    gradientDirection:
                                      "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                  },
                                  ratingIconColor: "rating_very_good",
                                  ratingTextColor: "rating_very_good",
                                  ratingCountTextColor: "rating_very_good",
                                  ratingFontName:
                                    "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  ratingCountFontName:
                                    "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                },
                              },
                              parentId: "12787001",
                            },
                            restaurant: {
                              info: {
                                id: "283956",
                                parentId: "181557",
                                sla: {
                                  serviceability: "NON_SERVICEABLE",
                                  iconType: "ICON_TYPE_EMPTY",
                                },
                                availability: {},
                                badges: {},
                                aggregatedDiscountInfoV2: {},
                                badgesV2: {},
                                differentiatedUi: {
                                  displayType:
                                    "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                  differentiatedUiMediaDetails: {
                                    mediaType: "ADS_MEDIA_ENUM_IMAGE",
                                  },
                                },
                                reviewsSummary: {},
                                displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                restaurantOfferPresentationInfo: {},
                              },
                            },
                            hideRestaurantDetails: true,
                          },
                        ],
                        imageSize: "IMAGE_SIZE_LARGE",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.MenuCarousel",
                        title: "Top Picks",
                        carousel: [
                          {
                            type: "TopCarousel",
                            subtype: "image",
                            bannerId: "5364353",
                            creativeId: "TopPicks2024/56391985E.png",
                            title: "Paneer Tikka Masala",
                            description: " ",
                            fontColor: "#FFFFFF",
                            dish: {
                              info: {
                                id: "56391985",
                                name: "Paneer Tikka Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer tikka masala is an Indian dish of marinated paneer served in a spiced gravy",
                                imageId: "kgdu8oso2rc22hbtmyud",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742232",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                parentId: "12787017",
                              },
                              analytics: {},
                              restaurant: {
                                info: {
                                  dishStyle: {
                                    socialMarkerStyle: [
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_HIGH_PROTEIN",
                                        title: "Protein Rich",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "brand_proteinator_primary",
                                      },
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_BESTSELLER",
                                        title: "Bestseller",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "color_swiggy_one",
                                      },
                                    ],
                                  },
                                },
                              },
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            type: "TopCarousel",
                            subtype: "image",
                            bannerId: "5364097",
                            creativeId: "TopPicks2024/56391986E.png",
                            title: "Paneer Butter Masala",
                            description: " ",
                            fontColor: "#FFFFFF",
                            dish: {
                              info: {
                                id: "56391986",
                                name: "Paneer Butter Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A creamy and flavorful vegetarian dish that will tantalize your taste buds.",
                                imageId: "tbeaxmjwuzzops4qv8bk",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742240",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                itemBadge: {},
                                badgesV2: {},
                                parentId: "12787011",
                              },
                              analytics: {},
                              restaurant: {
                                info: {
                                  dishStyle: {
                                    socialMarkerStyle: [
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_HIGH_PROTEIN",
                                        title: "Protein Rich",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "brand_proteinator_primary",
                                      },
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_BESTSELLER",
                                        title: "Bestseller",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "color_swiggy_one",
                                      },
                                    ],
                                  },
                                },
                              },
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            type: "TopCarousel",
                            subtype: "image",
                            bannerId: "5363394",
                            creativeId: "TopPicks2024/56391987E.png",
                            title: "Kaju Masala",
                            description: " ",
                            fontColor: "#FFFFFF",
                            dish: {
                              info: {
                                id: "56391987",
                                name: "Kaju Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A fragrant and flavorful medley of green vegetables and cashews.",
                                imageId: "lo2votvpi1ht7mdxqptg",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742248",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                itemBadge: {},
                                badgesV2: {},
                                parentId: "12786995",
                              },
                              analytics: {},
                              restaurant: {
                                info: {
                                  dishStyle: {
                                    socialMarkerStyle: [
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_HIGH_PROTEIN",
                                        title: "Protein Rich",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "brand_proteinator_primary",
                                      },
                                      {
                                        socialMarkerType:
                                          "SOCIAL_MARKER_TYPE_BESTSELLER",
                                        title: "Bestseller",
                                        textStyle:
                                          "FONT_NAME_V2_BODY3_NEUTRAL_BOLD",
                                        textColor: "color_swiggy_one",
                                      },
                                    ],
                                  },
                                },
                              },
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                        title: "Recommended",
                        itemCards: [
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240247",
                                name: "Misal Pav",
                                category: "Shamsundar Special",
                                description:
                                  "Serves 1 | A popular Maharashtrian delicacy with sprouts topped with flavorsome gravy served with soft pav, and onion",
                                imageId: "n4aciwbgyrg9eo5xvs5c",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "4294 ratings",
                                    ratingCountV2: "4.3K+",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787001",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240250",
                                name: "Pav Bhaji",
                                category: "Shamsundar Special",
                                description:
                                  "Serves 1 | Two butter-laden pav accompanied by a delicious and healthy gravy of smashed vegetables and topped with dollops of butter, extra onion and piece of lemon.",
                                imageId: "gq5au322tlbzies6fsoi",
                                inStock: 1,
                                isVeg: 1,
                                price: 10000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.2",
                                    ratingCount: "358 ratings",
                                    ratingCountV2: "358",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787018",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661231",
                                name: "Mataki Plate",
                                category: "Shamsundar Special",
                                description:
                                  "A delightful and flavorsome dish filled with the essence of rich and vibrant vegetarian flavors.",
                                imageId: "tqeownzuulqeoaiatvld",
                                inStock: 1,
                                isVeg: 1,
                                price: 8000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "226 ratings",
                                    ratingCountV2: "226",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823256",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661230",
                                name: "Shev Plate",
                                category: "Shamsundar Special",
                                description:
                                  "A mouthwatering specialty featuring a flavorful combination of textures and aromas, perfect for veggie lovers.",
                                imageId: "rn3co4fam0b5q5owpkl3",
                                inStock: 1,
                                isVeg: 1,
                                price: 5000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "391 ratings",
                                    ratingCountV2: "391",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823259",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240249",
                                name: "Shev Rassa",
                                category: "Shamsundar Special",
                                description:
                                  "A delectable and flavorful vegetarian specialty offering the perfect blend of textures in every mouthful.",
                                imageId: "hkevxk53d5me6wboo5q4",
                                inStock: 1,
                                isVeg: 1,
                                price: 11000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "3.8",
                                    ratingCount: "61 ratings",
                                    ratingCountV2: "61",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#D9EFEC", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_medium",
                                    ratingTextColor: "rating_medium",
                                    ratingCountTextColor: "rating_medium",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787022",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392005",
                                name: "Veg. Biryani",
                                category: "Rice",
                                description:
                                  "Veg biryani is an aromatic rice dish made with rice, veggies & spices",
                                imageId: "zedrowwtzjaj7gr4urcs",
                                inStock: 1,
                                isVeg: 1,
                                price: 17000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "130 ratings",
                                    ratingCountV2: "130",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787031",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392009",
                                name: "Tawa Pulao",
                                category: "Rice",
                                description:
                                  "A tawa fried dish containing ghee-roasted veggies and flavourful rice with an undertone of aromatic spices.",
                                imageId: "imnvmpmhyahbfqfjeupf",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.2",
                                    ratingCount: "89 ratings",
                                    ratingCountV2: "89",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787028",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392007",
                                name: "Dal Khichada",
                                category: "Rice",
                                description:
                                  "A comforting and flavorful Basmathi Rice dish with warming spices and lentils.",
                                imageId: "t8eejlumb89filmqj4t7",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "127 ratings",
                                    ratingCountV2: "127",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786984",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392006",
                                name: "Veg. Pulao",
                                category: "Rice",
                                description:
                                  "Flavorful Basmati rice with a medley of vegetables.",
                                imageId: "708c540a95005685d1f4e88f3a05ad78",
                                inStock: 1,
                                isVeg: 1,
                                price: 17000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "12 ratings",
                                    ratingCountV2: "12",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787038",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392003",
                                name: "Masala Rice",
                                category: "Rice",
                                description:
                                  "Aromatic Basmati rice infused with warm Indian spices.",
                                imageId: "c078034710932f5c0890639d8b60bca3",
                                inStock: 1,
                                isVeg: 1,
                                price: 11000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "57 ratings",
                                    ratingCountV2: "57",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786999",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391988",
                                name: "Shev Bhaji",
                                category: "Punjabi Dishes",
                                description:
                                  "Medium Spicy | Serves 1 | Sev marinated in a seasoned masala which serves the flavoursome gravy with sev.",
                                imageId: "nrh9rxpds5clwqogvm0u",
                                inStock: 1,
                                isVeg: 1,
                                price: 10000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742230",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  spiceLevel: "MEDIUMSPICY",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "693 ratings",
                                    ratingCountV2: "693",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787021",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391999",
                                name: "Dal Tadka",
                                category: "Punjabi Dishes",
                                description:
                                  "Dal Tadka, which is prepared by adding a tadka on top of the dal",
                                imageId: "turhtlx3f7vftv0jmobo",
                                inStock: 1,
                                isVeg: 1,
                                price: 13000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742030",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "79 ratings",
                                    ratingCountV2: "79",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786985",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391985",
                                name: "Paneer Tikka Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer tikka masala is an Indian dish of marinated paneer served in a spiced gravy",
                                imageId: "kgdu8oso2rc22hbtmyud",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742232",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "84 ratings",
                                    ratingCountV2: "84",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787017",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391984",
                                name: "Paneer Bhurji",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer bhurji is made with freshly grated or crumbled paneer, tomatoes, onions fried to perfection",
                                imageId: "daq7zz0lg7zotnylxuzn",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742225",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "48 ratings",
                                    ratingCountV2: "48",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787010",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391990",
                                name: "Veg Kolhapuri",
                                category: "Punjabi Dishes",
                                description:
                                  "Veg Kolhapuri, a mixed vegetable curry with thick and spicy coconut based gravy, is a popular dish of Maharashtrian cuisine and is often found in almost all north Indian restaurant menus",
                                imageId: "hhrji03rkqy1mbdvtggt",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742219",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "115 ratings",
                                    ratingCountV2: "115",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787035",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391987",
                                name: "Kaju Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A fragrant and flavorful medley of green vegetables and cashews.",
                                imageId: "lo2votvpi1ht7mdxqptg",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742248",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "30 ratings",
                                    ratingCountV2: "30",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786995",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391986",
                                name: "Paneer Butter Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A creamy and flavorful vegetarian dish that will tantalize your taste buds.",
                                imageId: "tbeaxmjwuzzops4qv8bk",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742240",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "32 ratings",
                                    ratingCountV2: "32",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787011",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391983",
                                name: "Paneer Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer butter masala, also known as butter paneer is a rich & creamy curry made with paneer, spices, onions, tomatoes, cashews and butter",
                                imageId: "d3lzrsyhantaiaohrfue",
                                inStock: 1,
                                isVeg: 1,
                                price: 18000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742249",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "42 ratings",
                                    ratingCountV2: "42",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787015",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391978",
                                name: "Chana Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A tasty and savory gravy made from cooking chickepeas in a flavorful gravy, seasoned with Indian spices.",
                                imageId: "inugdwtulkr4lk78i4ml",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742218",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "76 ratings",
                                    ratingCountV2: "76",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786960",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391989",
                                name: "Mix Veg",
                                category: "Punjabi Dishes",
                                description:
                                  "Mix veg curry is made by cooking a mixture of vegetables together in a traditional Indian onion-tomato gravy",
                                imageId: "yxv9xztqeqd7axpa7lg9",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742207",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                showImage: true,
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "23 ratings",
                                    ratingCountV2: "23",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787002",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                        type: "CATEGORY_TYPE_RECOMMENDED",
                        subtitleSuffix: {},
                        categoryId: "-1",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                        title: "Punjabi Dishes",
                        itemCards: [
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391988",
                                name: "Shev Bhaji",
                                category: "Punjabi Dishes",
                                description:
                                  "Medium Spicy | Serves 1 | Sev marinated in a seasoned masala which serves the flavoursome gravy with sev.",
                                imageId: "nrh9rxpds5clwqogvm0u",
                                inStock: 1,
                                isVeg: 1,
                                price: 10000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742230",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  spiceLevel: "MEDIUMSPICY",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "693 ratings",
                                    ratingCountV2: "693",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787021",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391999",
                                name: "Dal Tadka",
                                category: "Punjabi Dishes",
                                description:
                                  "Dal Tadka, which is prepared by adding a tadka on top of the dal",
                                imageId: "turhtlx3f7vftv0jmobo",
                                inStock: 1,
                                isVeg: 1,
                                price: 13000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742030",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "79 ratings",
                                    ratingCountV2: "79",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786985",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391985",
                                name: "Paneer Tikka Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer tikka masala is an Indian dish of marinated paneer served in a spiced gravy",
                                imageId: "kgdu8oso2rc22hbtmyud",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742232",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "84 ratings",
                                    ratingCountV2: "84",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787017",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391984",
                                name: "Paneer Bhurji",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer bhurji is made with freshly grated or crumbled paneer, tomatoes, onions fried to perfection",
                                imageId: "daq7zz0lg7zotnylxuzn",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742225",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "48 ratings",
                                    ratingCountV2: "48",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787010",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391990",
                                name: "Veg Kolhapuri",
                                category: "Punjabi Dishes",
                                description:
                                  "Veg Kolhapuri, a mixed vegetable curry with thick and spicy coconut based gravy, is a popular dish of Maharashtrian cuisine and is often found in almost all north Indian restaurant menus",
                                imageId: "hhrji03rkqy1mbdvtggt",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742219",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "115 ratings",
                                    ratingCountV2: "115",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787035",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391987",
                                name: "Kaju Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A fragrant and flavorful medley of green vegetables and cashews.",
                                imageId: "lo2votvpi1ht7mdxqptg",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742248",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "30 ratings",
                                    ratingCountV2: "30",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786995",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391986",
                                name: "Paneer Butter Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A creamy and flavorful vegetarian dish that will tantalize your taste buds.",
                                imageId: "tbeaxmjwuzzops4qv8bk",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742240",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "32 ratings",
                                    ratingCountV2: "32",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787011",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661243",
                                name: "Kaju Paneer",
                                category: "Punjabi Dishes",
                                description:
                                  "A creamy and flavorful vegetarian special.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/6/24/654633e4-d9a7-44c5-9edd-4dc8b123db80_51dcd2cc-d256-459b-b1d5-de68c931b7b0.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 21000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742014",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "8 ratings",
                                    ratingCountV2: "8",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823252",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391983",
                                name: "Paneer Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "Paneer butter masala, also known as butter paneer is a rich & creamy curry made with paneer, spices, onions, tomatoes, cashews and butter",
                                imageId: "d3lzrsyhantaiaohrfue",
                                inStock: 1,
                                isVeg: 1,
                                price: 18000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742249",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "42 ratings",
                                    ratingCountV2: "42",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787015",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391982",
                                name: "Mutter Paneer",
                                category: "Punjabi Dishes",
                                description:
                                  "A creamy and flavorful vegetarian dish perfect for any Punjabi food lover.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/3/14/53111108-eef4-4298-a04e-60eb2ec8a8eb_16615e9b-3b44-4b74-a820-a319f4eb35d4.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 15000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742213",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.2",
                                    ratingCount: "42 ratings",
                                    ratingCountV2: "42",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787003",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391978",
                                name: "Chana Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "A tasty and savory gravy made from cooking chickepeas in a flavorful gravy, seasoned with Indian spices.",
                                imageId: "inugdwtulkr4lk78i4ml",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742218",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.6",
                                    ratingCount: "76 ratings",
                                    ratingCountV2: "76",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786960",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391979",
                                name: "Aloo Mutter",
                                category: "Punjabi Dishes",
                                description:
                                  "Aloo Matar is a mouth watering Indian curry of potato and green peas that tastes delicious when served with phulka roti, chapati or paratha in lunch or dinner",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/6/24/0f12666b-40e4-410e-ad1f-db53f943b7a9_2921567e-4283-4ff2-85bc-db3ba02a068e.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742224",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "30 ratings",
                                    ratingCountV2: "30",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786953",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391989",
                                name: "Mix Veg",
                                category: "Punjabi Dishes",
                                description:
                                  "Mix veg curry is made by cooking a mixture of vegetables together in a traditional Indian onion-tomato gravy",
                                imageId: "yxv9xztqeqd7axpa7lg9",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742207",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "23 ratings",
                                    ratingCountV2: "23",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787002",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391998",
                                name: "Dal Fry",
                                category: "Punjabi Dishes",
                                description:
                                  "A comforting and flavorful Punjabi dish made with lentils.",
                                imageId: "c5b547785d2a5c91fe0ee76619f8ed71",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742024",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.8",
                                    ratingCount: "22 ratings",
                                    ratingCountV2: "22",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786983",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661249",
                                name: "Chana Paneer",
                                category: "Punjabi Dishes",
                                description:
                                  "A rich and flavorful Punjabi delight, combining tender paneer with hearty chana for a satisfying and exotic vegetarian dish.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2025/1/23/20c2593c-cc3e-489a-80bd-53d6286abeba_7d8dad58-0246-484b-a507-cbd695968eee.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 15000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742040",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {},
                                },
                                parentId: "38823247",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391980",
                                name: "Aloo Jeera",
                                category: "Punjabi Dishes",
                                description:
                                  "Jeera aloo, a flavourful & delicious North Indian side dish made with potatoes, spices and herbs",
                                imageId: "njil6f8qqz1nktqa27fx",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742239",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "35 ratings",
                                    ratingCountV2: "35",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786952",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56391981",
                                name: "Green Peas Masala",
                                category: "Punjabi Dishes",
                                description:
                                  "This hearty vegetarian main course bursts with flavor and satisfying texture.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/6/25/159a38ea-d6f2-4538-a921-c741fd9dbd2c_13e532e8-509b-4214-871d-c25b9aecfc13.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                addons: [
                                  {
                                    groupId: "80742202",
                                    groupName: "Rice",
                                    choices: [
                                      {
                                        id: "65312417",
                                        name: "Jeera Rice",
                                        price: 9000,
                                        inStock: 1,
                                        isVeg: 1,
                                        isEnabled: 1,
                                      },
                                    ],
                                    maxAddons: -1,
                                    maxFreeAddons: -1,
                                  },
                                ],
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.8",
                                    ratingCount: "21 ratings",
                                    ratingCountV2: "21",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786993",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                        subtitleSuffix: {},
                        image: "nrh9rxpds5clwqogvm0u",
                        categoryId: "17532778",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                        title: "Shamsundar Special",
                        itemCards: [
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240247",
                                name: "Misal Pav",
                                category: "Shamsundar Special",
                                description:
                                  "Serves 1 | A popular Maharashtrian delicacy with sprouts topped with flavorsome gravy served with soft pav, and onion",
                                imageId: "n4aciwbgyrg9eo5xvs5c",
                                inStock: 1,
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "4294 ratings",
                                    ratingCountV2: "4.3K+",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787001",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661227",
                                name: "Extra Pav",
                                category: "Shamsundar Special",
                                description:
                                  "Soft bread with an irresistibly delicious filling.",
                                inStock: 1,
                                isVeg: 1,
                                price: 1000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "1872 ratings",
                                    ratingCountV2: "1.9K+",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823251",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240250",
                                name: "Pav Bhaji",
                                category: "Shamsundar Special",
                                description:
                                  "Serves 1 | Two butter-laden pav accompanied by a delicious and healthy gravy of smashed vegetables and topped with dollops of butter, extra onion and piece of lemon.",
                                imageId: "gq5au322tlbzies6fsoi",
                                inStock: 1,
                                isVeg: 1,
                                price: 10000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.2",
                                    ratingCount: "358 ratings",
                                    ratingCountV2: "358",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787018",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661231",
                                name: "Mataki Plate",
                                category: "Shamsundar Special",
                                description:
                                  "A delightful and flavorsome dish filled with the essence of rich and vibrant vegetarian flavors.",
                                imageId: "tqeownzuulqeoaiatvld",
                                inStock: 1,
                                isVeg: 1,
                                price: 8000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "226 ratings",
                                    ratingCountV2: "226",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823256",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661230",
                                name: "Shev Plate",
                                category: "Shamsundar Special",
                                description:
                                  "A mouthwatering specialty featuring a flavorful combination of textures and aromas, perfect for veggie lovers.",
                                imageId: "rn3co4fam0b5q5owpkl3",
                                inStock: 1,
                                isVeg: 1,
                                price: 5000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "391 ratings",
                                    ratingCountV2: "391",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823259",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240249",
                                name: "Shev Rassa",
                                category: "Shamsundar Special",
                                description:
                                  "A delectable and flavorful vegetarian specialty offering the perfect blend of textures in every mouthful.",
                                imageId: "hkevxk53d5me6wboo5q4",
                                inStock: 1,
                                isVeg: 1,
                                price: 11000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "3.8",
                                    ratingCount: "61 ratings",
                                    ratingCountV2: "61",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#D9EFEC", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_medium",
                                    ratingTextColor: "rating_medium",
                                    ratingCountTextColor: "rating_medium",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787022",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "55240248",
                                name: "Batata Wada Rassa Pav",
                                category: "Shamsundar Special",
                                description:
                                  "Medium Spicy | Serves 1 | A popular Maharashtrian delicacy with batata vada with flavorsome gravy served with soft pav and onion.",
                                imageId: "57732a65f2ceca145d4de31e777df0f8",
                                isVeg: 1,
                                price: 12000,
                                variants: {},
                                variantsV2: {},
                                nextAvailableAtMessage:
                                  "Next available at 8 am, tomorrow",
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                  spiceLevel: "MEDIUMSPICY",
                                  portionSize: "Serves 1",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "677 ratings",
                                    ratingCountV2: "677",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786955",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                        subtitleSuffix: {},
                        image: "n4aciwbgyrg9eo5xvs5c",
                        categoryId: "10640661",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                        title: "Rice",
                        itemCards: [
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661242",
                                name: "Paneer Biryani",
                                category: "Rice",
                                description:
                                  "Soft paneer cubes and flavored rice slow cooked in a delicious mix of Indian masala flavored with aromatic spices.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/6/24/db58f860-55d3-442e-bd5a-821fafb6b690_bbcfc682-8354-463d-b250-c5a4ca7fd138.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.3",
                                    ratingCount: "28 ratings",
                                    ratingCountV2: "28",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823257",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392005",
                                name: "Veg. Biryani",
                                category: "Rice",
                                description:
                                  "Veg biryani is an aromatic rice dish made with rice, veggies & spices",
                                imageId: "zedrowwtzjaj7gr4urcs",
                                inStock: 1,
                                isVeg: 1,
                                price: 17000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "130 ratings",
                                    ratingCountV2: "130",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787031",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392009",
                                name: "Tawa Pulao",
                                category: "Rice",
                                description:
                                  "A tawa fried dish containing ghee-roasted veggies and flavourful rice with an undertone of aromatic spices.",
                                imageId: "imnvmpmhyahbfqfjeupf",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.2",
                                    ratingCount: "89 ratings",
                                    ratingCountV2: "89",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787028",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392002",
                                name: "Jeera Rice",
                                category: "Rice",
                                description:
                                  "Aromatic rice cooked in a tempering of cumin and whole spices.",
                                imageId: "ajmlkpzkswmojxz3hp7q",
                                inStock: 1,
                                isVeg: 1,
                                price: 10000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "130 ratings",
                                    ratingCountV2: "130",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786994",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392007",
                                name: "Dal Khichada",
                                category: "Rice",
                                description:
                                  "A comforting and flavorful Basmathi Rice dish with warming spices and lentils.",
                                imageId: "t8eejlumb89filmqj4t7",
                                inStock: 1,
                                isVeg: 1,
                                price: 14000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {
                                  text: "Bestseller",
                                  textColor: "#ffffff",
                                  topBackgroundColor: "#d53d4c",
                                  bottomBackgroundColor: "#b02331",
                                },
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                isBestseller: true,
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "127 ratings",
                                    ratingCountV2: "127",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786984",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392006",
                                name: "Veg. Pulao",
                                category: "Rice",
                                description:
                                  "Flavorful Basmati rice with a medley of vegetables.",
                                imageId: "708c540a95005685d1f4e88f3a05ad78",
                                inStock: 1,
                                isVeg: 1,
                                price: 17000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.7",
                                    ratingCount: "12 ratings",
                                    ratingCountV2: "12",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12787038",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392003",
                                name: "Masala Rice",
                                category: "Rice",
                                description:
                                  "Aromatic Basmati rice infused with warm Indian spices.",
                                imageId: "c078034710932f5c0890639d8b60bca3",
                                inStock: 1,
                                isVeg: 1,
                                price: 11000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "57 ratings",
                                    ratingCountV2: "57",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786999",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "77661241",
                                name: "Paneer Pulao",
                                category: "Rice",
                                description:
                                  "Simple, aromatic, and healthy meal of paneer stir fried with rice.",
                                inStock: 1,
                                isVeg: 1,
                                price: 20000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "3.4",
                                    ratingCount: "3 ratings",
                                    ratingCountV2: "3",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#D9EFEC", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_medium",
                                    ratingTextColor: "rating_medium",
                                    ratingCountTextColor: "rating_medium",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "38823258",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392004",
                                name: "Curd Rice",
                                category: "Rice",
                                description:
                                  "A creamy and savory rice dish that melts in your mouth.",
                                imageId:
                                  "FOOD_CATALOG/IMAGES/CMS/2024/6/25/6aabe606-79a7-4844-8c6b-277cee8a6308_c4c49de5-bf78-4d6b-ad2b-5c24f2e3ec48.JPG",
                                inStock: 1,
                                isVeg: 1,
                                price: 13000,
                                variants: {},
                                variantsV2: {},
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "3.9",
                                    ratingCount: "11 ratings",
                                    ratingCountV2: "11",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#D9EFEC", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_medium",
                                    ratingTextColor: "rating_medium",
                                    ratingCountTextColor: "rating_medium",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786982",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                        subtitleSuffix: {},
                        image:
                          "FOOD_CATALOG/IMAGES/CMS/2024/6/24/db58f860-55d3-442e-bd5a-821fafb6b690_bbcfc682-8354-463d-b250-c5a4ca7fd138.JPG",
                        categoryId: "17532777",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                        title: "Chapatti",
                        itemCards: [
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392010",
                                name: "Chapati",
                                category: "Chapatti",
                                description:
                                  "A satisfying main course filled with savory flavors.",
                                imageId: "jgpjpwqjtl5qyvsmlghj",
                                isVeg: 1,
                                price: 1500,
                                variants: {},
                                variantsV2: {},
                                nextAvailableAtMessage:
                                  "Next available at 8 am, tomorrow",
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.4",
                                    ratingCount: "522 ratings",
                                    ratingCountV2: "522",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786961",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                          {
                            card: {
                              "@type":
                                "type.googleapis.com/swiggy.presentation.food.v2.Dish",
                              info: {
                                id: "56392011",
                                name: "Butter Chapati",
                                category: "Chapatti",
                                description:
                                  "Flaky, warm, and golden-brown, this buttery roti is irresistible.",
                                imageId: "98dae9ecaa19f6befb4a26b2fb862ea9",
                                isVeg: 1,
                                price: 2500,
                                variants: {},
                                variantsV2: {},
                                nextAvailableAtMessage:
                                  "Next available at 8 am, tomorrow",
                                itemAttribute: {
                                  vegClassifier: "VEG",
                                },
                                ribbon: {},
                                type: "ITEM",
                                itemBadge: {},
                                badgesV2: {},
                                ratings: {
                                  aggregatedRating: {
                                    rating: "4.5",
                                    ratingCount: "46 ratings",
                                    ratingCountV2: "46",
                                  },
                                  ratingsPresentationConfig: {
                                    bgGradient: {
                                      colours: ["#C8F9E5", "#00FFFFFF"],
                                      gradientDirection:
                                        "GRADIENT_DIRECTION_LEFT_TO_RIGHT",
                                    },
                                    ratingIconColor: "rating_very_good",
                                    ratingTextColor: "rating_very_good",
                                    ratingCountTextColor: "rating_very_good",
                                    ratingFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                    ratingCountFontName:
                                      "FONT_NAME_V2_OVERLINE_NEUTRAL_BOLD",
                                  },
                                },
                                parentId: "12786958",
                              },
                              analytics: {},
                              hideRestaurantDetails: true,
                            },
                          },
                        ],
                        subtitleSuffix: {},
                        image: "jgpjpwqjtl5qyvsmlghj",
                        categoryId: "17532779",
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.RestaurantLicenseInfo",
                        type: "FSSAI",
                        imageId: "fssai_final_edss9i",
                        text: ["License No. 11517027000604"],
                      },
                    },
                  },
                  {
                    card: {
                      card: {
                        "@type":
                          "type.googleapis.com/swiggy.presentation.food.v2.RestaurantAddress",
                        name: "Shamsundar Misal",
                        area: "Satpur MIDC",
                        completeAddress:
                          "P 17, Road C MIDC Area, Satpur Colony, Nashik, Maharashtra 422007",
                      },
                    },
                  },
                ],
              },
            },
          },
        },
      ],
      firstOffsetRequest: true,
      isQCLink: false,
    },
    tid: "38b84c07-0e9b-4374-ba0c-7d5c1f100aeb",
    sid: "oj7cf188-e6b6-448a-86ee-8ce518922570",
    deviceId: "03e0df3d-a425-0710-1329-545875989809",
    csrfToken: "1efhWqQQnMH0-grpmn_NtptLdOORMDTQGvHoMq6A",
  },
];
export default MOCK_MENU_DATA;
