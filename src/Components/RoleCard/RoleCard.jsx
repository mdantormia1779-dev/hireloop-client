import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineWork } from "react-icons/md";
import { CiDollar } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";

const RoleCard = ({ post }) => {
  return (
    <div className="bg-[#0F172A] text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-700 hover:border-blue-500">

      {/* Title */}
      <h1 className="text-2xl font-semibold mb-2">
        {post.role}
      </h1>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4">
        {post.description}
      </p>

      {/* Info Section */}
      <div className="space-y-2 mb-5">

        <div className="flex items-center gap-2 text-gray-300">
          <FaLocationDot className="text-blue-400" />
          <p>{post.location}</p>
        </div>

        <div className="flex items-center gap-2 text-gray-300">
          <MdOutlineWork className="text-green-400" />
          <p>{post.workType}</p>
        </div>

        <div className="flex items-center gap-2 text-gray-300">
          <CiDollar className="text-yellow-400" />
          <p>{post.salary}</p>
        </div>

      </div>

      {/* Button */}
      <button className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 transition duration-300 py-2 rounded-lg font-medium">
        Apply Now
        <FaArrowRight />
      </button>

    </div>
  );
};

export default RoleCard;