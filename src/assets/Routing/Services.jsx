import { NavLink, Outlet } from "react-router-dom";

export default function Services() {
  return (
    <div className ="page">
      <h1>Services</h1>
      <div className="service-links">
        <NavLink to ="web-development">Web Development</NavLink>
        <NavLink to ="app-development">App Development</NavLink>
        <NavLink to ="uiux-design">UI/UX Design</NavLink>
      </div>
      <div className="nested-content">
        <Outlet/>
      </div>
    </div>
  )
}
