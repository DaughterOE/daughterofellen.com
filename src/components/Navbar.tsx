import { useState, useEffect, useRef, forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
const logo = "/images/doe-horizontal.png";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { navigation } from "@/lib/institutionalContent";
import { Moon, Sun } from "lucide-react";
import type { ComponentProps } from "react";

const MenuLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(({ to, children, ...props }, ref) => {
  const path = typeof to === "string" ? to : "";
  if (path.startsWith("https://")) return <a {...props} ref={ref} href={path} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Link ref={ref} to={to} {...props}>{children}</Link>;
});
MenuLink.displayName = "MenuLink";

const navItem = (active: boolean) => active ? "text-authority-foreground hover:bg-authority-foreground/10 hover:text-authority-foreground underline decoration-accent decoration-2 underline-offset-8" : "text-authority-foreground hover:bg-authority-foreground/10 hover:text-authority-foreground";

const Navbar = () => {
  const menuButton = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const [dark, setDark] = useState(() => localStorage.getItem("doe-theme") === "dark");
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("doe-theme", dark ? "dark" : "light"); }, [dark]);
  useEffect(() => { setMobileOpen(false); }, [location.pathname, location.hash]);
  const activeMenu = navigation.find(menu => menu.links.some(item => item.path.split("#")[0] === location.pathname))
    ?? navigation.find(menu => location.pathname === menu.path || location.pathname.startsWith(`${menu.path}/`));
  const isActive = (menu: (typeof navigation)[number]) => activeMenu === menu;
  return <>
    <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-32 rounded-md bg-authority p-3 text-authority-foreground focus:translate-y-0">Skip to content</a>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-authority-foreground/20 bg-authority text-authority-foreground">
      <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-2 px-4 lg:px-5 xl:gap-4 xl:px-6">
        <Link to="/" aria-label="Daughter of Ellen, home" className="min-w-[80px] shrink-0"><img src={logo} alt="" className="h-auto w-[130px] lg:w-[135px] xl:w-[180px] max-w-full" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <Button asChild variant="ghost" className={`shrink-0 whitespace-nowrap px-2 text-sm xl:px-3 xl:text-base ${navItem(location.pathname === "/")}`}><Link to="/" aria-current={location.pathname === "/" ? "page" : undefined}>Home</Link></Button>
          {navigation.map(menu => <DropdownMenu key={menu.label}>
            <DropdownMenuTrigger asChild><Button variant="ghost" className={`shrink-0 whitespace-nowrap px-2 text-sm xl:px-3 xl:text-base ${navItem(isActive(menu))}`}>{menu.label}<span aria-hidden="true" className="ml-1 inline-block h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent border-t-current" /></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="max-h-[70vh] max-w-[90vw] overflow-y-auto p-2">
              {menu.links.map(item => <DropdownMenuItem asChild key={item.path}><MenuLink to={item.path} aria-current={item.path === `${location.pathname}${location.hash}` ? "page" : undefined} className="min-h-11 whitespace-normal">{item.label}</MenuLink></DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>)}
          <Button asChild variant="ghost" className={`shrink-0 whitespace-nowrap px-2 text-sm xl:px-3 xl:text-base ${navItem(location.pathname === "/contact")}`}><Link to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined}>Contact</Link></Button>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark} className="h-11 w-11 text-authority-foreground hover:bg-authority-foreground/10 hover:text-authority-foreground">{dark ? <Sun aria-hidden="true" className="h-5 w-5" /> : <Moon aria-hidden="true" className="h-5 w-5" />}</Button>
          <Button asChild className="hidden shrink-0 whitespace-nowrap sm:inline-flex px-3 text-sm xl:px-4 xl:text-base"><Link to="/get-support">Get Support</Link></Button>
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild><Button ref={menuButton} className="lg:hidden font-semibold px-[12px] text-authority-foreground hover:bg-authority-foreground/10 hover:text-authority-foreground" variant="ghost" aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label={mobileOpen ? "Close" : "Menu"}>Menu</Button></DialogTrigger>
            <DialogContent onCloseAutoFocus={event => { event.preventDefault(); menuButton.current?.focus(); }} id="mobile-menu" className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto">
              <DialogTitle>Menu</DialogTitle><DialogDescription className="sr-only">Daughter of Ellen navigation</DialogDescription>
              <div className="flex flex-wrap gap-3"><DialogClose asChild><Button asChild><Link to="/get-support">Get Support</Link></Button></DialogClose><DialogClose asChild><Button asChild variant="outline"><Link to="/partner">Partner With Us</Link></Button></DialogClose></div>
              <nav aria-label="Mobile navigation"><DialogClose asChild><Link to="/" aria-current={location.pathname === "/" ? "page" : undefined} className={`block border-b border-border py-4 font-semibold ${location.pathname === "/" ? "text-primary" : ""}`}>Home</Link></DialogClose>{navigation.map(menu => <details key={menu.label} className="border-b border-border py-3"><summary className={`cursor-pointer py-1 font-semibold ${isActive(menu) ? "text-primary" : ""}`}>{menu.label}</summary><div className="flex flex-col py-2">{menu.links.map(item => <DialogClose asChild key={item.path}><Button asChild variant="ghost" className={`min-h-11 justify-start whitespace-normal text-left ${item.path === location.pathname ? "text-primary" : ""}`}><MenuLink to={item.path} aria-current={item.path === `${location.pathname}${location.hash}` ? "page" : undefined}>{item.label}</MenuLink></Button></DialogClose>)}</div></details>)}<DialogClose asChild><Link to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined} className={`block border-b border-border py-4 font-semibold ${location.pathname === "/contact" ? "text-primary" : ""}`}>Contact</Link></DialogClose></nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  </>;
};
export default Navbar;
