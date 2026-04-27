import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 flex-col">
      <div className="bg-green-500">
        <NavLink to="/" className="text-xl font-bold hover:text-green-100">
          My shop
        </NavLink>
        <NavLink
          to="/about"
          className={
            ({ isActive }) =>
              isActive
                ? "bg-teal-500 text-white px-4 py-2 rounded-md" // สีตอนที่เรา "อยู่" หน้านี้
                : "text-gray-600 hover:text-teal-500 px-4 py-2" // สีตอนที่เรา "ไม่ได้อยู่" หน้านี้
          }
        >
          About Us
        </NavLink>
        <NavLink
          to="/Products"
          className={
            ({ isActive }) =>
              isActive
                ? "bg-teal-500 text-white px-4 py-2 rounded-md" // สีตอนที่เรา "อยู่" หน้านี้
                : "text-gray-600 hover:text-teal-500 px-4 py-2" // สีตอนที่เรา "ไม่ได้อยู่" หน้านี้
          }
        >
          Products
        </NavLink>
        <div className="bg-purple-500">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
