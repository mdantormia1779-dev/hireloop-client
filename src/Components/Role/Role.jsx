"use client";
import React, { useEffect, useState } from "react";
import RoleCard from "../RoleCard/RoleCard";
import { Spinner } from "@heroui/react";


const Role = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/role.json")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <Spinner size="3xl" color="primary" />
      </div>
    );
  }

  return (
    <div className="bg-black">
      <div className="container mx-auto py-10">
        <div className="text-center py-16">
          <p className="text-[#FFFFFF]">Smart job discovery</p>
          <h1 className="text-white text-5xl">
            The roles youd never <br /> find by searching
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <RoleCard key={index} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Role;