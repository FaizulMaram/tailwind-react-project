import Logo from "../assets/logo.png";
const Navbar = () => {
  const navLinks = [
    { label: "Features", href: "#" },
    { label: "Features", href: "#" },
    { label: "Features", href: "#" },
    { label: "Features", href: "#" },
  ];
  return (
    <nav className="sticky top-0 backdrop-blur-lg">
      <div className="">
        <div className="">
          <div className="flex items-center justify-center">
            <img src={Logo} className="h-10 w-10 mr-2" />
            <span className="text-xl tracking-tight">VirtualR</span>
          </div>
          {/* Navbar Links */}
          <ul className="hidden lg:flex">
            <li></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
