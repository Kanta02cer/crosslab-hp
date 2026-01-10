import { Link } from 'react-router-dom';

export default function FacilitiesSection() {
  const facilities = [
    {
      name: 'cross hub',
      floor: '6F / 7F',
      description: '24時間利用可能なシェアオフィス。起業家が集まり、アイデアを実現する場として機能します。',
      features: ['24時間365日利用可能（会員制）', '自由席エリア', '個室・共有スペース', '会議室完備', 'コワーキングエリア', '高速Wi-Fi完備'],
      image: 'https://readdy.ai/api/search-image?query=Modern%20warm%20coworking%20space%20with%20natural%20wood%20furniture%2C%20earth%20tone%20colors%20including%20terracotta%20and%20beige%2C%20comfortable%20ergonomic%20chairs%2C%20large%20windows%20with%20natural%20light%2C%20indoor%20plants%2C%20collaborative%20work%20areas%20with%20warm%20ambient%20lighting%2C%20inviting%20professional%20atmosphere%20with%20organic%20textures%20and%20materials%20creating%20sense%20of%20community%20and%20innovation&width=800&height=600&seq=crosshub002&orientation=landscape',
      link: '/floor-map',
      isExternal: false,
      color: 'from-orange-500 to-amber-600'
    },
    {
      name: 'CROSS LAB イベント会場',
      floor: '5F',
      description: 'セミナー・勉強会・ピッチイベントなど、様々なイベントにご利用いただける多目的スペースです。',
      features: ['多目的イベントスペース', '音響設備完備', 'プロジェクター対応', '可動式机・椅子', 'フレキシブルレイアウト', '最大50名収容'],
      image: 'https://readdy.ai/api/search-image?query=Professional%20modern%20event%20space%20with%20warm%20earth%20tone%20colors%2C%20natural%20wood%20accents%2C%20presentation%20equipment%2C%20projector%20screen%2C%20flexible%20seating%20arrangement%2C%20warm%20ambient%20lighting%2C%20terracotta%20and%20beige%20color%20palette%2C%20sophisticated%20business%20atmosphere%20with%20natural%20materials%2C%20contemporary%20conference%20room%20setup%20with%20technology%20integration%20and%20elegant%20organic%20interior%20design&width=800&height=600&seq=eventspace002&orientation=landscape',
      link: '/floor-map',
      isExternal: false,
      color: 'from-amber-600 to-yellow-600'
    },
    {
      name: 'cross one',
      floor: '3F',
      description: '学生が無料で利用できるラウンジスペース。自習やグループワーク、交流の場としてご利用いただけます。',
      features: ['学生無料利用', '自習スペース', 'グループワーク対応', '交流・イベント開催可能', 'Wi-Fi完備', '飲食可能エリア'],
      image: 'https://readdy.ai/api/search-image?query=Vibrant%20student%20lounge%20space%20with%20comfortable%20warm-toned%20furniture%2C%20earth%20colors%20including%20terracotta%20orange%2C%20sage%20green%2C%20natural%20wood%20elements%2C%20cozy%20seating%20areas%2C%20natural%20lighting%2C%20creative%20atmosphere%20with%20plants%2C%20casual%20meeting%20spaces%2C%20youth-friendly%20workspace%20with%20energetic%20inspiring%20environment%20for%20innovation%20and%20networking%2C%20organic%20textures%20and%20inviting%20collaborative%20areas&width=800&height=600&seq=crossone002&orientation=landscape',
      link: '/floor-map',
      isExternal: false,
      color: 'from-yellow-600 to-orange-600'
    }
  ];

  return (
    <section id="facilities" className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 observe-fade opacity-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-orange-600 text-xs sm:text-sm font-bold tracking-widest uppercase">
            FACILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 sm:mt-4 mb-4 sm:mb-6 px-4">
            3つの施設
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
            麹町サイトビルの3F/5F/6F/7Fの4フロア500㎡の広々空間で<br className="hidden sm:block" />
            3つの施設を運営しています
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="space-y-8 sm:space-y-12">
          {facilities.map((facility, index) => (
            <div
              key={facility.name}
              className={`grid lg:grid-cols-2 gap-6 sm:gap-8 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                  <div className="aspect-[4/3] w-full h-full">
                    <img
                      src={facility.image}
                      alt={facility.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className={`absolute top-4 left-4 sm:top-6 sm:left-6 bg-gradient-to-r ${facility.color} text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold`}>
                    {facility.floor}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {facility.name}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  {facility.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  {facility.features.map((feature) => (
                    <div key={feature} className="flex items-center text-xs sm:text-sm text-gray-700">
                      <i className="ri-check-line text-orange-600 mr-2 text-base sm:text-lg flex-shrink-0"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                {facility.isExternal ? (
                  <a
                    href={facility.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center bg-gradient-to-r ${facility.color} text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transition-all hover:scale-105 group/btn text-sm sm:text-base font-medium whitespace-nowrap cursor-pointer`}
                  >
                    詳細を見る
                    <i className="ri-arrow-right-line ml-2 group-hover/btn:translate-x-1 transition-transform"></i>
                  </a>
                ) : (
                  <Link
                    to={facility.link}
                    className={`inline-flex items-center bg-gradient-to-r ${facility.color} text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:shadow-xl transition-all hover:scale-105 group/btn text-sm sm:text-base font-medium whitespace-nowrap cursor-pointer`}
                  >
                    詳細を見る
                    <i className="ri-arrow-right-line ml-2 group-hover/btn:translate-x-1 transition-transform"></i>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
