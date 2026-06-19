import { Link } from 'react-router';
import { Clock, Heart, BookOpen, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#120e0a] border-t border-[#d4a550]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4a550] to-[#b8860b] flex items-center justify-center shadow-lg">
                <Clock className="w-5 h-5 text-[#1a1510]" />
              </div>
              <span className="text-xl font-bold text-[#f0e6d0]">موسوعة التاريخ</span>
            </Link>
            <p className="text-[#a89a7a] text-sm leading-relaxed">
              نأخذك في رحلة عبر الزمن لاكتشاف أعظم الأحداث والشخصيات التي غيرت مجرى التاريخ البشري.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-[#d4a550] font-bold text-sm uppercase tracking-wider">روابط سريعة</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'الصفحة الرئيسية' },
                { to: '/stories', label: 'جميع القصص' },
                { to: '/categories', label: 'التصنيفات' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[#a89a7a] hover:text-[#d4a550] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-[#d4a550] font-bold text-sm uppercase tracking-wider">التصنيفات</h3>
            <ul className="space-y-2">
              {[
                { slug: 'ancient-civilizations', label: 'الحضارات القديمة' },
                { slug: 'islamic-history', label: 'التاريخ الإسلامي' },
                { slug: 'medieval', label: 'العصور الوسطى' },
                { slug: 'modern-era', label: 'العصر الحديث' },
              ].map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`} className="text-[#a89a7a] hover:text-[#d4a550] transition-colors text-sm">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-[#d4a550] font-bold text-sm uppercase tracking-wider">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[#a89a7a] text-sm">
                <MapPin className="w-4 h-4 text-[#d4a550]" />
                الإنترنت - متاح للجميع
              </li>
              <li className="flex items-center gap-3 text-[#a89a7a] text-sm">
                <Mail className="w-4 h-4 text-[#d4a550]" />
                info@history-encyclopedia.com
              </li>
              <li className="flex items-center gap-3 text-[#a89a7a] text-sm">
                <BookOpen className="w-4 h-4 text-[#d4a550]" />
                +25 قصة تاريخية
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#d4a550]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#8a7a60] text-sm flex items-center gap-1">
            صنع بـ <Heart className="w-4 h-4 text-red-500 fill-red-500" /> لفضول التاريخ © 2024
          </p>
          <p className="text-[#8a7a60] text-xs">
            موسوعة التاريخ - كل الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}