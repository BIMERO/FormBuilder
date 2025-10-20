import React from "react";
import { CiGrid32 } from "react-icons/ci";
import { FiEye } from "react-icons/fi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const metaTitle = useSelector((state) => state.questions.form.metadata.title);

  return (
    <section className="flex items-center justify-between py-5 px-4 bg-[#FFFFFF] border-b border-[#E4E7EC]">
      <div className="flex items-center gap-3 w-full">
        <img src="/logo.png" alt="logo" className="cursor-pointer w-44 h-16" />
        <h1>{metaTitle}</h1>
      </div>

      <div className="flex items-center gap-3 w-full justify-end">
        {/* <p className="flex items-center gap-1">
          <CiGrid32 />
          Templates
        </p> */}
        <Link to="/preview">
          <p className="flex items-center gap-1 cursor-pointer">
            <FiEye />
            Preview
          </p>
        </Link>
      </div>
    </section>
  );
};

export default Navbar;
