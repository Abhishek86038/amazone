import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-amazon_blue text-white p-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Link href="/">
          <h1 className="text-2xl font-bold cursor-pointer">Amazone</h1>
        </Link>
      </div>

      <div className="flex-grow mx-6 relative">
        <div className="flex items-center bg-white rounded-md overflow-hidden">
          <select className="bg-gray-100 text-gray-700 h-10 px-2 outline-none border-r border-gray-300">
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
          </select>
          <input type="text" className="h-10 flex-grow px-4 text-black outline-none" placeholder="Search Amazone" />
          <button className="bg-amazon_orange hover:bg-amazon_orange-light px-4 h-10 flex items-center justify-center">
            🔍
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-6 text-sm font-semibold">
        <div className="cursor-pointer hover:underline">
          <p className="text-xs font-normal">Hello, sign in</p>
          <p>Account & Lists</p>
        </div>
        <div className="cursor-pointer hover:underline">
          <p className="text-xs font-normal">Returns</p>
          <p>& Orders</p>
        </div>
        <Link href="/cart">
          <div className="flex items-center cursor-pointer hover:underline">
            <span className="text-xl mr-1">🛒</span>
            <span>Cart</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
