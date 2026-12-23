import React, { useState } from "react";
import heroImage from "../assets/Shores-img/img4.jpeg"

// import ActivitiesHeroImg from "../assets/activities/hero.jpg";

 

const ActivitiesPage = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);



const activities = [
  {
    id: 1,
    title: "BeachFlight Aviation",
    imageSrc: "/activities/beachflight-aviation.webp",
    description:
      "Experience the beautiful Alabama Gulf Coast from above with BeachFlight Aviation. Enjoy an unforgettable gyroplane flight with stunning aerial views of the beaches, coastline, and surrounding waters. It's a unique adventure for anyone looking to see the Gulf Coast from a different perspective.",
  },
  {
    id: 2,
    title: "Alabama Gulf Coast Zoo",
    imageSrc: "/activities/alabama-gulf-coast-zoo.webp",
    description:
      "Spend a memorable day exploring Alabama Gulf Coast Zoo in Gulf Shores. Discover a variety of fascinating animals, enjoy family-friendly exhibits, and experience exciting animal encounters. It's a wonderful attraction for families and wildlife lovers.",
  },
  {
    id: 3,
    title: "Condor Sailing Adventures",
    imageSrc: "/activities/condor-sailing.webp",
    description:
      "Enjoy a relaxing sailing experience with Condor Sailing Adventures at Pensacola Beach. Cruise along beautiful coastal waters, take in scenic waterfront views, and enjoy the peaceful atmosphere of sailing on the Gulf Coast. Keep an eye out for dolphins along the way.",
  },
  {
    id: 4,
    title: "A.C. Read Golf Course",
    imageSrc: "/activities/ac-read-golf-course.webp",
    description:
      "Enjoy a memorable golf experience at A.C. Read Golf Course in Pensacola. Featuring scenic surroundings, multiple golf course layouts, and beautiful waterfront views, it's a great destination for golf enthusiasts. Please check military installation access requirements before visiting.",
  },
  {
    id: 5,
    title: "Littleheads Kayak Rentals",
    imageSrc: "/activities/littleheads-kayak.webp",
    description:
      "Explore the natural beauty of the Pensacola and Perdido Key waterways with Littleheads Kayak Rentals. Enjoy kayaking or paddleboarding through peaceful waters, discover beautiful coastal scenery, and experience a fun outdoor adventure for beginners and experienced paddlers.",
  },
  {
    id: 6,
    title: "Big Lagoon State Park",
    imageSrc: "/activities/big-lagoon-state-park.webp",
    description:
      "Discover the natural beauty of Big Lagoon State Park in Pensacola. Enjoy scenic nature trails, kayaking, fishing, wildlife watching, and beautiful views of the surrounding coastal landscape. Climb the observation tower for a wonderful view of the lagoon and nearby wetlands.",
  },
];



  return (
    <>
      {/* HERO */}
       <section
              className="
          relative
          h-[550px]
          bg-cover
          bg-center
        "
              style={{
                backgroundImage: `url(${heroImage})`,
              }}
            >
              <div className="absolute inset-0 bg-black/40" />
      
              <div
                className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            text-white
            text-shadow-lg
          "
              >
                <h1
                  className="
              text-4xl
                  md:text-7xl
                  font-serif
            "
                >
                  
                 Activities
                </h1>
              </div>
            </section>
      

      {/* CONTENT */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2
            className="
          text-4xl
          md:text-5xl
          font-serif
          text-[#1d2b44]
          mb-4
        "
          >
            Things To Do
          </h2>

          <p
            className="
          max-w-3xl
          mx-auto
          text-gray-600
          mb-12
          text-lg
        "
          >
            Explore the best experiences, attractions, restaurants and
            adventures near our communities.
          </p>
 
          <div
            className="
    grid
    grid-cols-1
    md:grid-cols-2
    lg:grid-cols-3
    gap-8
  "
          >
            {activities.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedActivity(item)}
                className="
        relative
        h-[260px]
        md:h-[340px]
        overflow-hidden
        cursor-pointer
        group
      "
              >
                {/* Image */}
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="
          w-full
          h-full
          object-cover
          transition-all
          duration-700
          group-hover:scale-110
        "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/25" />

                {/* White Border */}
                <div
                  className="
          absolute
          top-5
          bottom-5
          left-5
          right-5
          border-2
          border-white
          z-10
        "
                />

                {/* Title */}
                <div
                  className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          text-center
          px-6
          z-20
        "
                >
                  <h3
                    className="
            text-white
            text-3xl
            md:text-4xl
            font-serif
            uppercase
            tracking-wider
          "
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedActivity && (
        <div
          className="
        fixed
        inset-0
        bg-black/70
        z-50
        flex
        items-center
        justify-center
        p-4
      "
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="
          bg-white
          max-w-4xl
          w-full
          rounded-2xl
          overflow-hidden
          max-h-[90vh]
          overflow-y-auto
        "
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedActivity.imageSrc}
              alt={selectedActivity.title}
              className="
            w-full
            h-[250px]
            md:h-[450px]
            object-cover
          "
            />

            <div className="p-6 md:p-8">
              <h3
                className="
              text-3xl
              md:text-4xl
              font-serif
              mb-4
            "
              >
                {selectedActivity.title}
              </h3>

              <p
                className="
              text-gray-600
              leading-relaxed
              text-lg
            "
              >
                {selectedActivity.description}
              </p>

              {/* <button
                onClick={() => setSelectedActivity(null)}
                className="
              mt-8
              bg-[#3c8a8c]
              text-white
              px-8
              py-3
              rounded-xl
              hover:bg-[#2f7071]
              transition
            "
              >
                Close
              </button> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ActivitiesPage;
