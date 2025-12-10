import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "TRANG CHỦ", href: "/" },
    { label: "GIỚI THIỆU", href: "/gioi-thieu" },
    { label: "LĨNH VỰC", href: "/linh-vuc" },
    { label: "SẢN PHẨM", href: "/san-pham" },
    { label: "DỰ ÁN", href: "/du-an" },
    { label: "TIN TỨC", href: "/tin-tuc" },
    { label: "LIÊN HỆ", href: "/lien-he" },
  ];

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs md:text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>0274.387.9145</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>hr@solutionias.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span>Industrial Automation Solutions</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <div className="h-10 w-10 bg-primary flex items-center justify-center text-white font-bold text-xl rounded-sm group-hover:bg-primary/90 transition-colors">
                TN
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-primary">THUAN NHAT</span>
                <span className="text-[10px] tracking-wider text-muted-foreground font-medium">AUTOMATION</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={`px-3 py-2 text-sm font-semibold transition-colors hover:text-primary ${
                    location === item.href ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Button variant="ghost" size="icon" className="ml-2">
              <Search className="h-5 w-5" />
            </Button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        location === item.href ? "text-primary" : "text-foreground/80"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
