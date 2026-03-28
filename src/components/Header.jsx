import React from "react";
// import React from "react";

const Header = () => {
  return (
    <div className="bg-purple-600 shadow p-4 flex justify-between items-center">
      <h2 className="text-xl font-semibold">Dashboard</h2>

      <div className="flex items-center gap-3">
        <span className="font-medium">Abdul Wahid</span>
        <img
          src="https://media.licdn.com/dms/image/v2/D5603AQHOvrRXGttfvg/profile-displayphoto-scale_200_200/B56ZtuuJWfJgAc-/0/1767089151060?e=1776297600&v=beta&t=lLZSpZCSWivk5CxD99AQf6kVXaOIBFqwyuZi8jUdfxE"
          alt=""
          className="rounded-full w-22 h-22"
        />
      </div>
    </div>
  );
};

export default Header;
