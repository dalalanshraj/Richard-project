import React from "react";
import { Link } from "react-router-dom";

const FeatureCard = ({ title, subtitle, imageSrc, link }) => {
  return (
    <Link
      to={link}
      className="relative block w-full p-1 h-[70vh] overflow-hidden group"
    >
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-all duration-500" />

      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-white text-center">
        <h2 className="text-2xl lg:text-3xl font-light">
          {title}
        </h2>

        <p className="text-lg mt-2">
          {subtitle}
        </p>
      </div>

      <div className="absolute inset-4 border-2 border-white" />
    </Link>
  );
};

export default FeatureCard;