import { Outlet } from "react-router-dom";
import Sidebar from "../component/Dashboard/Sidebar/Sidebar";
import Header from "../component/Dashboard/Header/Header";

const AdminLayout = () => {
  return (
    <div className="flex bg-neutral-150 h-full">
      <Sidebar />
      <div className="w-full flex flex-col h-full">
        <Header/>
        <div className="px-5 py-4">
            <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
