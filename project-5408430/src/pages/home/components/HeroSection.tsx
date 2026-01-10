import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://readdy.ai/api/search-image?query=Warm%20collaborative%20workspace%20with%20natural%20wood%20elements%2C%20soft%20ambient%20lighting%2C%20comfortable%20lounge%20seating%2C%20indoor%20plants%2C%20earth%20tone%20colors%20including%20terracotta%20orange%2C%20warm%20beige%2C%20sage%20green%2C%20people%20connecting%20and%20collaborating%20in%20modern%20innovation%20space%2C%20inviting%20atmosphere%20with%20natural%20materials%20and%20organic%20textures%20creating%20sense%20of%20community%20and%20creativity&width=1920&height=1080&seq=heromain002&orientation=landscape"
          alt="CROSS LAB Background"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/40 via-orange-900/30 to-amber-900/40"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className={`font-bold text-base sm:text-lg ${scrolled ? 'text-white' : 'text-white'}`}>
                  C
                </span>
              </div>
              <span className={`text-lg sm:text-xl font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                CROSS LAB
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#domains"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                特徴
              </a>
              <a
                href="#community"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                コミュニティ
              </a>
              <Link
                to="/access"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                アクセス
              </Link>
              <Link
                to="/floor-map"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                フロアマップ
              </Link>
              <Link
                to="/company"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                会社情報
              </Link>
              <a
                href="#contact"
                className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg transition-all hover:scale-105 text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                お問い合わせ
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="メニュー"
            >
              <i className="ri-menu-line text-2xl"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center w-full pt-20">
        <div className="observe-fade opacity-0">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8">
            <span className="text-white text-xs sm:text-sm font-medium">
              東京・麹町のインキュベーション施設
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4">
            24時間利用可能な<br className="hidden sm:block" />
            シェアオフィス
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            cross labは、出会いから価値を生み、アイデアを実現するシェアオフィスです。
          </p>
          
          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-white/85 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            挑戦する個人やチームが互いに触発し合い、可能性を加速させるコミュニティ。<br className="hidden sm:block" />
            出会いが創造を呼び、未来を動かすきっかけを作る場を提供します
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-gray-900 px-8 sm:px-10 py-4 sm:py-5 rounded-full hover:bg-gray-100 transition-all hover:scale-105 group text-base sm:text-lg font-medium whitespace-nowrap cursor-pointer"
            >
              無料見学を申し込む
              <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
            </a>
            <a
              href="#facilities"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full hover:bg-white/20 transition-all hover:scale-105 text-base sm:text-lg font-medium whitespace-nowrap cursor-pointer"
            >
              詳しく見る
            </a>
          </div>

          {/* Keywords */}
          <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-4">
            <span className="text-white/80 text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              cross hub
            </span>
            <span className="text-white/80 text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              cross one
            </span>
            <span className="text-white/80 text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              シェアオフィス
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-white/70 text-xs mb-2">SCROLL</span>
          <i className="ri-arrow-down-line text-white/70 text-xl"></i>
        </div>
      </div>
    </section>
  );
}
