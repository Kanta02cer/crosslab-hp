import { useEffect } from 'react';
import Footer from '../home/components/Footer';

export default function CompanyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 text-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">会社情報</h1>
          <p className="text-lg sm:text-xl text-white/90">CROSS LABについて</p>
        </div>
      </section>

      {/* Company Content */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Mission */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 rounded-3xl p-8 sm:p-12 text-white text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">私たちのミッション</h2>
              <p className="text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto">
                株式会社CROSS LABは、24時間利用可能なシェアオフィス「cross lab」を運営する会社です。<br />
                挑戦する個人やチームが互いに触発し合い、可能性を加速させるコミュニティ。<br />
                出会いが創造を呼び、未来を動かすきっかけを生み出す場を提供します。
              </p>
            </div>
          </div>

          {/* Company Info */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              会社概要
            </h2>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900 w-1/3 sm:w-1/4">会社名</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">株式会社CROSS LAB</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">設立</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">2025年12月</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">所在地</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">
                      〒102-0083<br />
                      東京都千代田区麹町６丁目２−１<br />
                      麹町サイトビル 6F / 7F
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">代表者</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">代表取締役 山野 礼真（Yamano Masachika）</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">事業内容</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">
                      シェアオフィス運営<br />
                      学生ラウンジ運営
                    </td>
                  </tr>
                  <tr>
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">資本金</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">100万円</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* History */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              沿革
            </h2>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900 w-1/3">2025年12月</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">株式会社CROSS LAB 設立</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">2025年</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">24時間利用可能なシェアオフィス「cross lab」運営開始</td>
                  </tr>
                  <tr>
                    <th className="py-4 px-4 sm:px-6 text-left font-bold text-gray-900">2025年</th>
                    <td className="py-4 px-4 sm:px-6 text-gray-600">学生向けラウンジ「cross one」運営開始（学生が無料で利用できるラウンジとしてスタート）</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* cross one Info */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              学生ラウンジ「cross one」について
            </h2>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">
                「cross one」は、学生が無料で利用できるラウンジとして運営しているスペースです。<br />
                学生同士や社会人との出会いを通じて、新しいチャレンジやキャリアのきっかけを生み出すことを目的としています。
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                自習やグループワーク、イベント参加など、学びと交流の場としてご利用いただけます。
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              お問い合わせ
            </h2>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">
                ご質問やご相談がございましたら、お気軽にお問い合わせください。
              </p>
              <p className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                Email: info@crosslab.jp
              </p>
              <p className="text-base sm:text-lg font-semibold text-gray-900">
                TEL: 03-XXXX-XXXX（受付時間: 平日 10:00-18:00）
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

