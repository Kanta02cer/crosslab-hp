import { useEffect } from 'react';
import Footer from '../home/components/Footer';

export default function AccessPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 text-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">アクセス</h1>
          <p className="text-lg sm:text-xl text-white/90">cross labへのアクセス情報</p>
        </div>
      </section>

      {/* Access Content */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Location */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              所在地
            </h2>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line text-white text-xl sm:text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">住所</h3>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                    〒102-0083<br />
                    東京都千代田区麹町６丁目２−１<br />
                    麹町サイトビル 6F / 7F / 3F
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Transportation */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              交通アクセス
            </h2>
            <div className="space-y-6">
              {/* Train */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-train-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">電車でのアクセス</h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      JR中央線・総武線「四ツ谷駅」徒歩約3分<br />
                      東京メトロ南北線「四ツ谷駅」徒歩約3分<br />
                      東京メトロ丸ノ内線「四ツ谷駅」徒歩約3分
                    </p>
                  </div>
                </div>
              </div>

              {/* Car */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-car-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">車でのアクセス</h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      首都高速4号新宿線 外堀通り出口より約10分<br />
                      駐車場：近隣にコインパーキングあり（有料）
                    </p>
                  </div>
                </div>
              </div>

              {/* Bus */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-bus-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">バスでのアクセス</h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      都営バス「四ツ谷駅」周辺バス停 徒歩圏内
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              地図
            </h2>
            <div className="bg-gray-100 rounded-2xl p-8 sm:p-12 shadow-lg border border-gray-200 min-h-[400px] flex items-center justify-center">
              <p className="text-gray-500 text-center">
                地図はこちらに表示されます<br />
                （Google Mapsの埋め込みコードをここに追加してください）
              </p>
            </div>
          </div>

          {/* Hours & Contact */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-orange-500">
              営業時間・お問い合わせ
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">利用可能時間</h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      シェアオフィス：24時間365日利用可能（会員制）
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">お問い合わせ</h3>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                      TEL: 03-XXXX-XXXX<br />
                      Email: info@crosslab.jp<br />
                      受付時間: 平日 10:00-18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

