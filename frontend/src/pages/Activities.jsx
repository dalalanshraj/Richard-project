import React, { useState } from "react";
import heroImage from "../assets/Shores-img/img4.jpeg"

// import ActivitiesHeroImg from "../assets/activities/hero.jpg";

 

const ActivitiesPage = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);


const activities = [
  {
    id: 1,
    title: "Elizabethtown Nature Park",
    imageSrc: "/activities/elizabethtown-nature-park.png",
    description:
      "Enjoy the natural beauty of Elizabethtown Nature Park, a 104-acre outdoor destination featuring scenic walking trails, open green spaces, and beautiful memorials. It's a peaceful place to walk, explore, and spend time surrounded by nature.",
  },
  {
    id: 2,
    title: "Freeman Lake Park",
    imageSrc: "/activities/freeman-lake.png",
    description:
      "Freeman Lake Park is a wonderful destination for outdoor recreation and family time. Enjoy scenic walking trails, fishing, kayaking, paddle boats, picnicking, and beautiful lakeside views.",
  },
  {
    id: 3,
    title: "Hardin County History Museum",
    imageSrc: "/activities/hardin-history-museum.png",
    description:
      "Discover the rich history of Hardin County through fascinating exhibits, historical artifacts, and stories from the region's past. A great stop for visitors interested in local culture and heritage.",
  },
  {
    id: 4,
    title: "Brown-Pusey House",
    imageSrc: "/activities/brown-pusey-house.png",
    description:
      "Step into Elizabethtown's history at the historic Brown-Pusey House, an 1825 Georgian mansion featuring historical exhibits, original furnishings, a genealogy library, and beautiful gardens.",
  },
  {
    id: 5,
    title: "Swope's Cars of Yesteryear Museum",
    imageSrc: "/activities/swopes-car-museum.png",
    description:
      "Explore a fascinating collection of vintage and antique automobiles at Swope's Cars of Yesteryear Museum. Discover classic vehicles from different eras and enjoy a memorable experience for automobile enthusiasts.",
  },
  {
    id: 6,
    title: "Malibu Jack's",
    imageSrc: "/activities/malibu-jacks.png",
    description:
      "Make family memories at Malibu Jack's, an indoor entertainment destination featuring exciting attractions such as go-karts, miniature golf, laser tag, arcade games, and more.",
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
