import React, { useEffect, useState } from "react";
import FeatureCard from "./FeatureCard";
import api from "../api/axios";

export default function FeatureSection() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await api.get("/listings/public");

        console.log("PROPERTY DATA:", res.data);

        setProperties(res.data || []);
      } catch (err) {
        console.error("FETCH PROPERTIES ERROR:", err);
      }
    };

    fetchProperties();
  }, []);

  const getPhotoUrl = (photos) => {
    if (!photos?.length) return "";

    const sortedPhotos = [...photos].sort(
      (a, b) => (a.order ?? 0) - (b.order ?? 0)
    );

    const photoPath = sortedPhotos[0]?.url;

    if (!photoPath) return "";

    return new URL(photoPath, api.defaults.baseURL).href;
  };

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {properties.map((item) => (
          <FeatureCard
            key={item._id}
            title={item.property?.title || "Property"}
            subtitle="RENTALS"
            imageSrc={getPhotoUrl(item.photos)}
            link={`/property/${item._id}`}
          />
        ))}
      </div>
    </section>
  );
}