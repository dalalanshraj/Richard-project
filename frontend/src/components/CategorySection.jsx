
import React, { useState } from "react";
import CategoryCard from "./CategoryCard";

const CategorySection = () => {
  const [selectedAmenity, setSelectedAmenity] = useState(null);

  const amenities = [
    {
      id: 1,
      title: "Fully Equipped Kitchen",
      imageSrc: "/amenitiesImg/Kitchen.png",
      description:
        "Enjoy the convenience of a fully equipped kitchen with everything you need to prepare your favorite meals. From modern appliances and cookware to everyday dining essentials, you have the freedom to cook, dine, and enjoy meals just the way you like.",
    },

    {
      id: 2,
      title: "Comfortable Bedrooms",
      imageSrc: "/amenitiesImg/Bedroom.jpg",
      description:
        "Settle into inviting bedrooms designed to make you feel at home. Enjoy comfortable bedding, fresh linens, extra pillows, and thoughtfully arranged spaces that help you unwind and recharge after a day of coastal adventures.",
    },

    {
      id: 3,
      title: "Private Outdoor Spaces",
      imageSrc: "/amenitiesImg/Outdoor.png",
      description:
        "Step outside and enjoy your own relaxing outdoor space. Whether it's spending time in a private backyard, enjoying fresh air on the patio, or gathering around the outdoor grill, there's room to make every moment memorable.",
    },

    {
      id: 4,
      title: "Bathroom Essentials",
      imageSrc: "/amenitiesImg/Bathroom.png",
      description:
        "Enjoy the everyday comforts that make getting ready effortless. Our properties provide essential bathroom conveniences, including hairdryers, shampoo, body soap, hot water, and fresh towels for a comfortable stay.",
    },

    {
      id: 5,
      title: "Washer & Dryer",
      imageSrc: "/amenitiesImg/Laundry.png",
      description:
        "Keep your clothes fresh throughout your vacation with convenient in-home laundry facilities. Having access to a washing machine and dryer makes longer stays, family trips, and beach days even more convenient.",
    },

    {
      id: 6,
      title: "Convenient Free Parking",
      imageSrc: "/amenitiesImg/Parking.png",
      description:
        "Enjoy the convenience of complimentary parking during your stay. With parking available on the premises, arriving, unloading your luggage, and heading out to explore nearby beaches and attractions is simple and stress-free.",
    },
  ];

  return (
    <>
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <h2 className="text-4xl md:text-5xl font-serif text-[#1d2b44] mb-4">
            EVERYTHING YOU NEED FOR A RELAXING STAY
          </h2>

          <p className="max-w-3xl mx-auto text-gray-600 mb-12 text-lg">
            From thoughtfully equipped kitchens and inviting bedrooms
            to convenient everyday essentials, enjoy the little comforts
            that make every getaway feel like home.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedAmenity(item)}
                className="cursor-pointer"
              >
                <CategoryCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedAmenity && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAmenity(null)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedAmenity.imageSrc}
              alt={selectedAmenity.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">
              <h3 className="text-3xl font-bold mb-4">
                {selectedAmenity.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {selectedAmenity.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategorySection;
