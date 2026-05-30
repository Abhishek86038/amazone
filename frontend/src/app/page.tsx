export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Banner Placeholder */}
      <div className="relative">
        <div className="w-full h-64 md:h-96 bg-gradient-to-b from-amazon_blue-light to-gray-100 flex items-center justify-center">
          <h2 className="text-4xl text-white font-bold">Welcome to Amazone</h2>
        </div>
        <div className="absolute w-full h-32 bg-gradient-to-t from-gray-100 to-transparent bottom-0 z-10" />
      </div>

      {/* Product Categories Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 -mt-16 z-20 relative">
        {/* Category Card 1 */}
        <div className="bg-white p-6 shadow-md cursor-pointer hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-4">Electronics</h3>
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500">Image</span>
          </div>
          <span className="text-blue-600 hover:underline">Shop now</span>
        </div>

        {/* Category Card 2 */}
        <div className="bg-white p-6 shadow-md cursor-pointer hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-4">Fashion</h3>
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500">Image</span>
          </div>
          <span className="text-blue-600 hover:underline">Shop now</span>
        </div>

        {/* Category Card 3 */}
        <div className="bg-white p-6 shadow-md cursor-pointer hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-4">Home & Kitchen</h3>
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500">Image</span>
          </div>
          <span className="text-blue-600 hover:underline">Shop now</span>
        </div>

        {/* Category Card 4 */}
        <div className="bg-white p-6 shadow-md cursor-pointer hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-4">Books</h3>
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center mb-4">
            <span className="text-gray-500">Image</span>
          </div>
          <span className="text-blue-600 hover:underline">Shop now</span>
        </div>
      </div>
    </div>
  );
}
