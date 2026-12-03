import { NavLink, useNavigate } from 'react-router-dom';

function DashboardNav() {
  const userName = localStorage.getItem("SignIn")
  const navigate = useNavigate();
  const dashboardLinks =({ isActive }) =>
            ` text-sm font-semibold px-3 py-1.5 rounded-lg transition duration-150 ${
              isActive
                ? 'bg-white text-indigo-700 shadow'
                : 'text-white hover:bg-indigo-600'
            }`

  const handleLogout = () => {
    localStorage.removeItem("SignIn");
    navigate("/signinform");
  };

  return (
    <nav className=" sticky top-0 z-50 p-4 bg-gray-400 flex items-center justify-between ">
      <div className='flex gap-4'>
        <NavLink to="." end className={dashboardLinks}>Football</NavLink>
        <NavLink to="politics" className={dashboardLinks}>Politics</NavLink>
      </div>
      {userName? (
        <div className='p-2'>
        <h3 className="text-sm font-bold text-gray-900 sm:text-2xl">
          Welcome{userName ? `: ${userName.toUpperCase()}` : ""}!
        </h3>
      </div>) : null}
      <button onClick={handleLogout} className="text-sm font-semibold px-3 py-1.5 rounded-lg bg-red-700 text-white shadow transition duration-150 cursor-pointer">Logout</button>
    </nav>
  );
}


export default DashboardNav;
