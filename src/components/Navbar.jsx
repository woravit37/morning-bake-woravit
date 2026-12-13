import { NavLink } from "react-router-dom"

function Navbar() {
  const menus = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
  ]
  return (
    <nav className="bg-amber-900 text-white">
      <div className="mx-auto max-w-6xl px-6
                      flex justify-between items-center">

        <div className="text-xl font-bold">
          🥐 Morning Bake
        </div>

        <ul className="flex flex-wrap gap-2 py-2">
          {menus.map((menu) => (
            <li key={menu.path}>
                <NavLink to={menu.path}>
              <span
                className="block rounded-md px-4 py-2
                           hover:bg-amber-700"
              >
                {menu.name}
              </span>
              </NavLink>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  )
}
export default Navbar
