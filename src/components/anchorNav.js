import React from "react";

export default function AnchorNav({ items = [] }) {
    if (!items || items.length === 0) return null;
  
    return (
      <div className="col-span-2 py-12">
        <div className="lg:flex sticky top-16">
          <div className="transform -rotate-90">
              <p className="font-medium text-2xl text-gray-800">What we do</p>
              <div className="border-b w-24 absolute"></div>
            </div>
        </div>
      </div>
    );
  }
  