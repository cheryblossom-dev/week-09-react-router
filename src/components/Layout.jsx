import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 flex-col">
      <div className="bg-green-500">
        Navbar
        <div className="bg-purple-500">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
