import { useState, useEffect } from "react";
import { Calendar, Home, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import FeatureSection from "../components/FeatureSection";
import CategorySection from "../components/CategorySection";
import TestimonialCarousel from "../components/Testimonial";
import FeaturedProperties from "../components/FeaturedProperties";
import { Search } from "lucide-react";
import CommunityImg from "/public/img2.png";
import LuxuryCoastalImg from "/public/img3.png";

const Hero = () => {
  const navigate = useNavigate();
  const [selectedAmenity, setSelectedAmenity] = useState(null);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [bedrooms, setBedrooms] = useState("");
  const [location, setLocation] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [isMobiles, setIsMobiles] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobiles(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      alert("Please select arrival and departure dates");
      return;
    }

    const params = new URLSearchParams({
      checkIn: checkIn.toISOString().split("T")[0],
      checkOut: checkOut.toISOString().split("T")[0],
      bedrooms,
      location,
    });

    navigate(`/results?${params.toString()}`);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
    
<section className="relative min-h-[100vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden">

  {/* Background Video */}
  <video
    className="absolute inset-0 w-full h-full object-cover"
    src="/heroVideo.mp4"
    autoPlay
    muted
    loop
    playsInline
  />

  {/* Dark Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/35 to-black/65" />

  {/* Hero Content */}
  <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 text-center text-white pt-24 md:pt26">

    {/* Small Label */}
    <p className="text-sm md:text-base uppercase tracking-[0.35em] font-medium text-white/90 mb-5">
      Your Gulf Coast Getaway Starts Here
    </p>

    {/* Main Heading */}
    <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-semibold leading-tight mb-5">
      Find Your Perfect
      <span className="block text-[#e4c27a] italic">
        Vacation Escape
      </span>
    </h1>

    {/* Subtitle */}
    <p className="max-w-2xl mx-auto text-base md:text-xl text-white/90 leading-relaxed mb-10">
      Discover beautiful vacation rentals, unwind in comfort, and create
      unforgettable memories along the Gulf Coast.
    </p>

    {/* Search Panel */}
    <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl md:rounded-3xl shadow-2xl p-4 md:p-5">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

        {/* Arrival */}
        <div className="flex items-center border border-gray-200 rounded-xl px-4 py-4 hover:border-[#3c8a8c] transition bg-white text-left">
          <Calendar className="w-5 h-5 text-[#3c8a8c] mr-3 shrink-0" />

          <DatePicker
            selected={checkIn}
            onChange={(date) => {
              setCheckIn(date);

              if (checkOut && date >= checkOut) {
                setCheckOut(null);
              }
            }}
            minDate={new Date()}
            placeholderText="Arrival Date"
            dateFormat="MMM dd, yyyy"
            monthsShown={isMobile ? 1 : 2}
            showPopperArrow={false}
            onKeyDown={(e) => e.preventDefault()}
            onPaste={(e) => e.preventDefault()}
            className="w-full outline-none bg-transparent text-gray-800 text-sm"
          />
        </div>

        {/* Departure */}
        <div className="flex items-center border border-gray-200 rounded-xl px-4 py-4 hover:border-[#3c8a8c] transition bg-white text-left">
          <Calendar className="w-5 h-5 text-[#3c8a8c] mr-3 shrink-0" />

          <DatePicker
            selected={checkOut}
            onChange={(date) => setCheckOut(date)}
            minDate={
              checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()
            }
            disabled={!checkIn}
            placeholderText="Departure Date"
            dateFormat="MMM dd, yyyy"
            monthsShown={isMobile ? 1 : 2}
            showPopperArrow={false}
            onKeyDown={(e) => e.preventDefault()}
            onPaste={(e) => e.preventDefault()}
            className="w-full outline-none bg-transparent text-gray-800 text-sm"
          />
        </div>

        {/* Bedrooms */}
        <div className="flex items-center border border-gray-200 rounded-xl px-4 py-4 hover:border-[#3c8a8c] transition bg-white">
          <Home className="w-5 h-5 text-[#3c8a8c] mr-3 shrink-0" />

          <select
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full bg-transparent outline-none text-gray-800 text-sm"
          >
            <option value="">Bedrooms</option>
            <option value="1">1 Bedroom</option>
            <option value="2">2 Bedrooms</option>
            <option value="3">3 Bedrooms</option>
            <option value="4">4 Bedrooms</option>
            <option value="5">5+ Bedrooms</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="bg-[#3c8a8c] text-white font-semibold tracking-wide rounded-xl py-4 px-6 hover:bg-[#2f7071] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          FIND YOUR STAY
        </button>

      </div>

      <p className="text-xs text-gray-500 mt-4">
        Explore comfortable stays and make your next getaway memorable.
      </p>

    </div>
  </div>
</section>

      <FeatureSection />

      <section className="w-full flex justify-center py-12 md:py-24 px-4 sm:px-6 lg:px-8 ">
        <div className="max-w-7xl w-full flex flex-col md:flex-row shadow-lg rounded-xl overflow-hidden bg-white pt-40">
          {/* Left Side (Image) */}
          <div
            className="relative w-full h-96 md:w-1/2 md:h-auto bg-cover bg-center"
            style={{
              backgroundImage: `url(${CommunityImg})`,
              backgroundAttachment: isMobiles ? "scroll" : "fixed",
            }}
          >
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* Right Side (Text Content) */}
          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 tracking-wide mb-6">
              More Than a Stay, A Place to Feel at Home
            </h2>
            <p className="text-lg leading-relaxed mb-8">
              Every getaway has its own story. Sometimes it's waking up to
              beautiful coastal views, sometimes it's enjoying a quiet morning
              in your own private backyard, and sometimes it's simply finding a
              comfortable space where everything feels just right.
            </p>

            <p className="text-lg leading-relaxed mb-8">
              Our collection brings together different ways to experience the
              Gulf Coast. Enjoy the charm of a beachside home, the privacy of a
              peaceful duplex, or the comfort of a stylish retreat. Each space
              has its own character, offering room to slow down, spend quality
              time together, and make memories beyond the ordinary.
            </p>
            <p className="text-lg leading-relaxed mb-8">
              Whether your days are filled with beach adventures, exploring
              nearby destinations, or relaxing in your own little corner of the
              coast, we're here to make your stay feel special from the moment
              you arrive.
            </p>

            <Link
              to={"/contact"}
              className="inline-block px-8 py-3 bg-gray-700 text-white font-medium rounded hover:bg-gray-800 transition-colors duration-300"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center py-12 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full flex flex-col md:flex-row shadow-lg rounded-xl overflow-hidden bg-white">
          {/* Left Side (Text Content) */}
          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 tracking-wide mb-6">
              Your Own Space, Your Own Kind of Escape
            </h2>
            <p className="text-lg leading-relaxed mb-8">
              Not every vacation looks the same, and that's what makes finding
              the right place so special. Some stays are made for enjoying
              beautiful waterfront surroundings, while others offer the quiet,
              privacy, and comfort of a home away from home.
            </p>

            <p className="text-lg leading-relaxed mb-8">
              Our vacation homes bring together thoughtful spaces, welcoming
              interiors, and convenient locations across the Gulf Coast. Enjoy
              peaceful mornings, spend time with family and friends, explore
              nearby beaches, or simply take a break from your everyday routine.
            </p>
            <p className="text-lg leading-relaxed mb-8">
              From relaxing coastal surroundings to private outdoor spaces and
              easy access to local attractions, discover a stay that gives you
              the freedom to enjoy your vacation your way.
            </p>
            {/* <button
            className="px-8 py-3 bg-[#3c8a8c] text-white font-medium rounded hover:bg-teal-700 transition-colors duration-300"
          >
            FIND YOUR RENTAL
          </button> */}
          </div>

          {/* Right Side (Image) */}
          <div
            className="relative w-full h-80 md:w-1/2 md:h-auto bg-cover bg-center order-1 md:order-2"
            style={{
              backgroundImage: `url(${LuxuryCoastalImg})`,
              backgroundAttachment: isMobiles ? "scroll" : "fixed",
            }}
          >
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      </section>
      <CategorySection />
      <TestimonialCarousel />
      {/* <FeaturedProperties /> */}
    </>
  );
};

export default Hero;
