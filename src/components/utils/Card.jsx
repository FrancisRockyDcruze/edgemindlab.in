export default function Card({ title, description, btnTxt }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
         {btnTxt} {title}
      </button>
    </div>
  );
}
