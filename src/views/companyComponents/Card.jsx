 import { useNavigate } from "react-router-dom";
 const Card = ({ title, description, Icon, link }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
      <div className="flex items-center space-x-4 mb-4">
        <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
      <button
        onClick={() => navigate(link)}  // ← Navigate programmatically
        className="mt-4 text-sm font-medium text-indigo-500 hover:text-indigo-700 transition"
      >
        Access Panel →
      </button>
    </div>
  );
};


export default Card;
