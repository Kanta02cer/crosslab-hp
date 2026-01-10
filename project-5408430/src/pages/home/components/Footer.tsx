import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: '特徴', href: '/#domains', isExternal: false },
    { name: 'コミュニティ', href: '/#community', isExternal: false },
    { name: 'アクセス', href: '/access', isExternal: false },
    { name: 'フロアマップ', href: '/floor-map', isExternal: false },
    { name: '会社情報', href: '/company', isExternal: false },
    { name: 'お問い合わせ', href: '/#contact', isExternal: false }
  ];

  return (
    <footer className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-lg text-white">C</span>
              </div>
              <span className="text-xl font-bold">CROSS LAB</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              出会いからイノベーションを生み出すインキュベーション施設
            </p>
            <p className="text-white/60 text-xs">
              〒102-0083<br />
              東京都千代田区麹町6丁目2-1<br />
              麹町サイトビル 6F / 7F / 3F
            </p>
            <div className="mt-4">
              <p className="text-white/60 text-xs mb-1">Email: info@crosslab.jp</p>
              <p className="text-white/60 text-xs">Tel: 03-XXXX-XXXX</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">クイックリンク</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  {link.isExternal ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-white transition-colors text-sm inline-flex items-center group"
                    >
                      <i className="ri-arrow-right-s-line mr-1 group-hover:translate-x-1 transition-transform"></i>
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-white/70 hover:text-white transition-colors text-sm inline-flex items-center group"
                    >
                      <i className="ri-arrow-right-s-line mr-1 group-hover:translate-x-1 transition-transform"></i>
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">施設サイト</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://crossoneoffice.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm inline-flex items-center group"
                >
                  <i className="ri-external-link-line mr-2"></i>
                  cross hub
                </a>
              </li>
              <li>
                <a
                  href="https://crossoneoffice.site/plan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm inline-flex items-center group"
                >
                  <i className="ri-external-link-line mr-2"></i>
                  Event Space
                </a>
              </li>
              <li>
                <a
                  href="https://crossoneoffice.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm inline-flex items-center group"
                >
                  <i className="ri-external-link-line mr-2"></i>
                  cross one
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-xs sm:text-sm">
              © {currentYear} CROSS LAB Inc. All rights reserved.
            </p>
            <a
              href="https://readdy.ai/?ref=logo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm"
            >
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
