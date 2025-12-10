import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-primary flex items-center justify-center text-white font-bold rounded-sm">
                TN
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-none text-white">THUAN NHAT</span>
                <span className="text-[10px] tracking-wider text-slate-400">AUTOMATION</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Cung cấp giải pháp tự động hóa toàn diện, hệ thống điện công nghiệp và phần mềm quản lý sản xuất hiện đại.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Liên kết nhanh</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/gioi-thieu"><a className="hover:text-primary transition-colors">Về chúng tôi</a></Link></li>
              <li><Link href="/linh-vuc"><a className="hover:text-primary transition-colors">Lĩnh vực hoạt động</a></Link></li>
              <li><Link href="/san-pham"><a className="hover:text-primary transition-colors">Sản phẩm & Giải pháp</a></Link></li>
              <li><Link href="/du-an"><a className="hover:text-primary transition-colors">Dự án tiêu biểu</a></Link></li>
              <li><Link href="/tuyen-dung"><a className="hover:text-primary transition-colors">Tuyển dụng</a></Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Giải pháp</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="#"><a className="hover:text-primary transition-colors">Hệ thống MES - SCADA</a></Link></li>
              <li><Link href="#"><a className="hover:text-primary transition-colors">Robot xếp bao tự động</a></Link></li>
              <li><Link href="#"><a className="hover:text-primary transition-colors">Cân đóng bao điện tử</a></Link></li>
              <li><Link href="#"><a className="hover:text-primary transition-colors">Tủ điện công nghiệp</a></Link></li>
              <li><Link href="#"><a className="hover:text-primary transition-colors">Smart Factory</a></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Liên hệ</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>KCN Sóng Thần 3, Phường Phú Tân, TP. Thủ Dầu Một, Bình Dương</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>0274.387.9145</span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>hr@solutionias.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 bg-slate-950 py-6">
        <div className="container mx-auto px-4 text-center text-xs text-slate-500">
          <p>© 2024 CÔNG TY TNHH ĐIỆN TỰ ĐỘNG THUẬN NHẬT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
