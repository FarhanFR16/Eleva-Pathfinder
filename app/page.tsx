"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen, UserCheck, Building2, Lightbulb, Target, Star, Award, Briefcase, GraduationCap, UserSquare } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthButtons } from "@/components/auth-buttons";

export default function Home() {
  // Stats data
  const stats = [
    { value: "5000+", label: "Pengguna", icon: Users },
    { value: "20+", label: "Kursus", icon: BookOpen },
    { value: "100+", label: "Mentor", icon: UserCheck },
    { value: "15+", label: "Industri", icon: Building2 },
  ];

  // About section data
  const aboutItems = [
    { title: "Visi", description: "Menjadi katalisator bagi talenta digital masa depan.", icon: Lightbulb },
    { title: "Misi", description: "Memberdayakan individu dengan akses mudah ke pendidikan berkualitas dan peluang karir.", icon: Target },
    { title: "Nilai", description: "Inovasi, Kolaborasi, Keunggulan.", icon: Star },
    { title: "Pendekatan", description: "Pembelajaran personal, praktis, dan terhubung.", icon: UserSquare },
  ];

  // Programs data
  const programs = [
    {
      title: "Kursus Interaktif",
      description: "Belajar dari dasar hingga mahir dengan modul interaktif dan proyek nyata.",
      icon: BookOpen,
      color: "from-blue-400 to-cyan-400"
    },
    {
      title: "Mentor 1-on-1",
      description: "Dapatkan bimbingan personal dari ahli industri untuk karir Anda.",
      icon: UserCheck,
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "Sertifikasi Profesi",
      description: "Validasi keterampilan Anda dengan sertifikasi yang diakui industri.",
      icon: Award,
      color: "from-green-400 to-emerald-400"
    },
    {
      title: "Workshop Karir",
      description: "Asah soft skill dan persiapkan diri untuk memasuki dunia kerja.",
      icon: Briefcase,
      color: "from-orange-400 to-red-400"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="px-4 sm:px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-blue-600 rounded-lg w-10 h-10 flex items-center justify-center">
            <Lightbulb className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-100 font-parkinsans">InnovateHub</h1>
        </div>
        <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-sm sm:text-base font-medium">
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Tentang</a>
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Program</a>
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Produk</a>
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Artikel</a>
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Daftar</a>
          <a href="#" className="text-blue-900 dark:text-blue-100 hover:text-blue-700 dark:hover:text-blue-200 transition-colors">Hubungi Kami</a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <AuthButtons />
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative px-4 py-16 sm:py-24 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-blue-100 mb-6 leading-tight font-parkinsans">
            InnovateHub. Tingkatkan Keterampilan Digital, Raih Karir Impian.
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Platform terintegrasi untuk mengembangkan potensi Anda melalui kursus interaktif, bimbingan mentor, dan koneksi industri yang personal.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="text-base px-8 py-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2 min-w-[220px]">
              Mulai Belajar Gratis <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-5 rounded-full border-blue-600 text-blue-700 hover:bg-blue-50 font-medium flex items-center gap-2 min-w-[220px] dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950/50">
              Jadwalkan Demo <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-blue-100/50 dark:border-blue-900/30 shadow-sm">
              <div className="flex justify-center mb-2">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg">
                  <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-100">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-blue-100 mb-4">Tentang InnovateHub</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Mengenal lebih dalam tentang visi, misi, dan nilai yang kami pegang</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {aboutItems.map((item, index) => (
            <Card key={index} className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 border border-blue-200/50 dark:border-blue-700/30 transition-all hover:shadow-lg hover:border-blue-300/50 dark:hover:border-blue-600/30">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
                  <item.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Programs Section */}
      <div className="py-16 px-4 sm:px-6 max-w-7xl mx-auto bg-gradient-to-r from-blue-50/30 to-cyan-50/30 dark:from-gray-800/20 dark:to-gray-900/20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-blue-100 mb-4">Program Kami</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Pilihan program yang dirancang untuk membantu perkembangan keterampilan dan karir Anda</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card key={index} className="p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-blue-100 dark:border-blue-900/50 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-5">
                <div className={`bg-gradient-to-br ${program.color} p-3 rounded-xl w-14 h-14 flex items-center justify-center`}>
                  <program.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-2">{program.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{program.description}</p>
                  <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 dark:border-blue-700/50 dark:text-blue-300 dark:hover:bg-blue-950/30 rounded-full px-4 py-2 text-sm">
                    Pelajari Lebih Lanjut
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 max-w-7xl mx-auto text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 sm:p-12 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Siap untuk memulai perjalanan digital Anda?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">Bergabunglah dengan ribuan pengguna lainnya yang telah mengembangkan keterampilan mereka melalui InnovateHub.</p>
          <Button className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-8 py-5 text-base font-medium" size="lg">
            Daftar Sekarang Gratis <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
