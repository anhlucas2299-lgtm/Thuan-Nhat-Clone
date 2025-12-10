import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Factory, Cpu, Settings, Truck, Phone } from "lucide-react";
import heroImage from "@assets/stock_images/factory_production_l_a0779741.jpg";
import autoImage from "@assets/stock_images/industrial_automatio_f934fd6f.jpg";
import elecImage from "@assets/stock_images/industrial_electrica_a4b148b5.jpg";
import engImage from "@assets/stock_images/engineers_working_in_4141788f.jpg";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10 text-center text-white">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-sm font-semibold mb-6 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              INDUSTRIAL AUTOMATION SOLUTIONS
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              GIẢI PHÁP TỰ ĐỘNG HÓA <br/>
              <span className="text-primary">TOÀN DIỆN</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Chúng tôi cung cấp các giải pháp tối ưu hóa quy trình sản xuất, nâng cao hiệu suất và chất lượng sản phẩm cho nhà máy của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <Button size="lg" className="text-base h-12 px-8 font-semibold">
                Xem Giải Pháp
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base h-12 px-8 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm">
                Liên Hệ Ngay
              </Button>
            </div>
          </div>
        </section>

        {/* Fields Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">LĨNH VỰC HOẠT ĐỘNG</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "TỰ ĐỘNG HÓA",
                  desc: "Dây chuyền sản xuất tự động, chuyển đổi nhà máy thông minh.",
                  icon: <Cpu className="h-10 w-10 text-primary" />,
                  image: autoImage
                },
                {
                  title: "MÁY MÓC SẢN XUẤT",
                  desc: "Thiết kế sản xuất và phân phối máy móc chuyên dụng.",
                  icon: <Factory className="h-10 w-10 text-primary" />,
                  image: heroImage
                },
                {
                  title: "PHẦN MỀM QUẢN LÝ",
                  desc: "Tối ưu quản lý MES, SCADA, ERP cho doanh nghiệp.",
                  icon: <Settings className="h-10 w-10 text-primary" />,
                  image: engImage
                },
                {
                  title: "PHÂN PHỐI & LẮP ĐẶT",
                  desc: "Tổng đại lý phân phối và lắp đặt hệ thống điện công nghiệp.",
                  icon: <Truck className="h-10 w-10 text-primary" />,
                  image: elecImage
                }
              ].map((item, index) => (
                <div key={index} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors" />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold font-heading mb-2 text-slate-900 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-2">
                      {item.desc}
                    </p>
                    <a href="#" className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80">
                      Xem chi tiết <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-2xl -z-10 transform -rotate-3" />
                <img 
                  src={engImage} 
                  alt="About Thuan Nhat" 
                  className="rounded-xl shadow-lg w-full object-cover h-[500px]" 
                />
                <div className="absolute bottom-8 right-8 bg-white p-6 rounded-lg shadow-xl max-w-xs hidden md:block">
                  <p className="text-4xl font-bold text-primary font-heading mb-1">15+</p>
                  <p className="text-slate-600 font-medium">Năm kinh nghiệm trong lĩnh vực tự động hóa</p>
                </div>
              </div>
              
              <div>
                <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">Về Chúng Tôi</span>
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-6">
                  Tiên phong trong giải pháp <br/> Công nghiệp 4.0
                </h2>
                <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                  Trải qua hơn 15 năm hoạt động và phát triển, Thuan Nhat IAS tự hào là đơn vị cung cấp đa dạng các giải pháp tự động hóa, điện tự động trong quản lý và sản xuất hàng đầu tại Việt Nam.
                </p>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Với thế mạnh là đáp ứng các giải pháp quản lý sản xuất trong ngành thực phẩm, chế biến sản xuất thức ăn chăn nuôi với các hệ thống quản lý, giám sát và điều khiển sản xuất thông minh.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Giải pháp tùy biến linh hoạt",
                    "Đội ngũ kỹ sư chuyên nghiệp",
                    "Hỗ trợ kỹ thuật 24/7",
                    "Công nghệ hiện đại nhất"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                
                <Button size="lg" className="px-8">
                  Tìm Hiểu Thêm
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">TẠI SAO CHỌN CHÚNG TÔI</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Chúng tôi cam kết mang lại giá trị thực sự cho khách hàng thông qua chất lượng sản phẩm và dịch vụ chuyên nghiệp.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Settings className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-4">Công Nghệ Tiên Tiến</h3>
                <p className="text-slate-400">
                  Luôn cập nhật và ứng dụng những công nghệ mới nhất trong lĩnh vực tự động hóa để tối ưu hiệu quả.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Factory className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-4">Kinh Nghiệm Chuyên Sâu</h3>
                <p className="text-slate-400">
                  Đội ngũ kỹ sư giàu kinh nghiệm, đã triển khai thành công hàng trăm dự án lớn nhỏ.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-4">Cam Kết Chất Lượng</h3>
                <p className="text-slate-400">
                  Quy trình kiểm soát chất lượng nghiêm ngặt, đảm bảo sản phẩm hoạt động ổn định và bền bỉ.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
              Sẵn sàng nâng cấp nhà máy của bạn?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Liên hệ với chúng tôi ngay hôm nay để được tư vấn giải pháp tối ưu nhất cho doanh nghiệp của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="h-14 px-8 text-primary font-bold text-lg shadow-lg">
                <Phone className="mr-2 h-5 w-5" /> 0274.387.9145
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent text-white border-white hover:bg-white/10 font-bold text-lg">
                Yêu Cầu Báo Giá
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
