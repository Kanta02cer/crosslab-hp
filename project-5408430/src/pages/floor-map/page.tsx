import { useState, useEffect } from 'react';
import Footer from '../home/components/Footer';

interface FloorData {
  title: string;
  badge: string;
  badgeType: 'primary' | 'secondary' | 'accent' | 'external';
  description: string;
  features: string[];
  details: string;
}

const floorData: Record<string, FloorData> = {
  '7': {
    title: 'cross hub シェアオフィス（7F）',
    badge: 'シェアオフィス',
    badgeType: 'primary',
    description: '自由席・バーチャル対応可能エリアとして、24時間いつでもご利用いただけるシェアオフィススペースです。',
    features: [
      '24時間365日利用可能（会員制）',
      '自由席エリア完備',
      'バーチャル会議対応環境',
      '高速Wi-Fi完備',
      '電源コンセント充実',
      '静かな作業環境'
    ],
    details: '7階は、自由に席を選べる自由席エリアと、オンライン会議やリモートワークにも対応したバーチャル環境を整備しています。個人の作業からチームでの利用まで、柔軟に対応できるスペースです。'
  },
  '6': {
    title: 'cross hub シェアオフィス（6F）',
    badge: 'シェアオフィス',
    badgeType: 'primary',
    description: '24時間利用可能なシェアオフィススペース。個室・共有スペース・会議室を完備しています。',
    features: [
      '24時間365日利用可能（会員制）',
      '個室・共有スペース',
      'コワーキングエリア',
      '会議室完備',
      'ロッカー利用可能',
      'コピー機・プリンター完備'
    ],
    details: '6階は、個室と共有スペースを備えたシェアオフィスエリアです。集中して作業したい方から、チームで利用したい方まで、様々なニーズに対応しています。会議室も完備しており、商談や打ち合わせにもご利用いただけます。'
  },
  '5': {
    title: 'CROSS LAB イベント会場（5F）',
    badge: 'イベント会場',
    badgeType: 'secondary',
    description: 'セミナー・勉強会・ピッチイベントなど、様々なイベントにご利用いただける多目的スペースです。',
    features: [
      '多目的イベントスペース',
      '音響設備完備',
      'プロジェクター対応',
      '可動式机・椅子',
      '詳細は後ほど追加予定'
    ],
    details: '5階は、CROSS LABが運営するイベント会場です。セミナーや勉強会、ピッチイベントなど、コミュニティを広げる様々なイベントにご利用いただけます。音響設備やプロジェクターも完備しており、本格的なイベント開催が可能です。'
  },
  '3f': {
    title: '四谷学生ラウンジ「cross one」（3F）',
    badge: '学生ラウンジ',
    badgeType: 'accent',
    description: '学生が無料で利用できるラウンジスペース。自習やグループワーク、交流の場としてご利用いただけます。',
    features: [
      '学生無料利用',
      '自習スペース',
      'グループワーク対応',
      '交流・イベント開催可能',
      'Wi-Fi完備',
      '飲食可能エリア'
    ],
    details: '3階の「cross one」は、学生が無料で利用できるラウンジスペースです。自習やグループワーク、学生同士や社会人との交流の場として、学びと成長のきっかけを生み出すことを目的としています。イベント開催も可能です。'
  }
};

const floors = [
  { number: '7', name: 'cross hub シェアオフィス', isEmpty: false, isExternal: false },
  { number: '6', name: 'cross hub シェアオフィス', isEmpty: false, isExternal: false },
  { number: '5', name: 'CROSS LAB イベント会場', isEmpty: false, isExternal: false },
  { number: '4', name: '記載なし', isEmpty: true, isExternal: false },
  { number: '3', name: '四谷学生ラウンジ「cross one」', isEmpty: false, isExternal: false },
  { number: '2', name: '堀歯科医院', isEmpty: false, isExternal: true },
  { number: '1', name: '町田商店', isEmpty: false, isExternal: true },
  { number: 'B1', name: '記載なし', isEmpty: true, isExternal: false }
];

export default function FloorMapPage() {
  const [selectedFloor, setSelectedFloor] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFloorClick = (floorNumber: string) => {
    const dataKey = floorNumber === '3' ? '3f' : floorNumber;
    if (floorData[dataKey] && !floors.find(f => f.number === floorNumber)?.isEmpty) {
      setSelectedFloor(dataKey);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFloor(null);
  };

  const getBadgeColor = (badgeType: string) => {
    switch (badgeType) {
      case 'primary':
        return 'bg-gradient-to-r from-orange-500 to-amber-600';
      case 'secondary':
        return 'bg-gradient-to-r from-amber-600 to-yellow-600';
      case 'accent':
        return 'bg-gradient-to-r from-yellow-600 to-orange-600';
      case 'external':
        return 'bg-gray-300';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 text-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">フロアマップ</h1>
          <p className="text-lg sm:text-xl text-white/90 mb-2">麹町サイトビルの各フロアをご紹介</p>
          <p className="text-base text-white/80">クリックして各フロアの詳細をご確認ください</p>
        </div>
      </section>

      {/* Floor Map Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-4">
            {floors.map((floor, index) => {
              const dataKey = floor.number === '3' ? '3f' : floor.number;
              const floorInfo = floorData[dataKey];
              const isClickable = !floor.isEmpty && !floor.isExternal && floorInfo;

              return (
                <div
                  key={floor.number}
                  className={`bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 transition-all ${
                    isClickable
                      ? 'border-orange-200 hover:border-orange-400 hover:shadow-xl cursor-pointer'
                      : floor.isEmpty
                      ? 'border-gray-200 opacity-60'
                      : 'border-gray-200 opacity-70'
                  }`}
                  onClick={() => isClickable && handleFloorClick(floor.number)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-6">
                    {/* Floor Number */}
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center text-white font-bold text-xl sm:text-2xl ${
                        floor.isExternal
                          ? 'bg-gray-400'
                          : floor.isEmpty
                          ? 'bg-gray-300'
                          : 'bg-gradient-to-r from-orange-500 to-amber-600'
                      }`}>
                        {floor.number}
                      </div>
                    </div>

                    {/* Floor Info */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{floor.name}</h3>
                        {floorInfo && (
                          <span className={`px-4 py-1 rounded-full text-xs sm:text-sm font-bold text-white ${getBadgeColor(floorInfo.badgeType)}`}>
                            {floorInfo.badge}
                          </span>
                        )}
                        {floor.isExternal && (
                          <span className="px-4 py-1 rounded-full text-xs sm:text-sm font-bold bg-gray-300 text-gray-700">
                            外部テナント
                          </span>
                        )}
                      </div>
                      {floorInfo && (
                        <p className="text-sm sm:text-base text-gray-600 mb-4">{floorInfo.description}</p>
                      )}
                      {floor.isEmpty && (
                        <p className="text-sm sm:text-base text-gray-500">現在、記載情報はありません</p>
                      )}

                      {/* Features */}
                      {floorInfo && floorInfo.features && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                          {floorInfo.features.slice(0, 6).map((feature, idx) => (
                            <div key={idx} className="flex items-center text-xs sm:text-sm text-gray-700">
                              <i className="ri-check-line text-orange-600 mr-2 text-base flex-shrink-0"></i>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Arrow for clickable floors */}
                      {isClickable && (
                        <div className="mt-4 flex items-center text-orange-600 font-medium text-sm sm:text-base">
                          <span>詳細を見る</span>
                          <i className="ri-arrow-right-line ml-2"></i>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && selectedFloor && floorData[selectedFloor] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={closeModal}>
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 sm:p-8 md:p-12">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <i className="ri-close-line text-2xl text-gray-700"></i>
              </button>

              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {floorData[selectedFloor].title}
                </h2>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${getBadgeColor(floorData[selectedFloor].badgeType)}`}>
                  {floorData[selectedFloor].badge}
                </span>
              </div>

              <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
                {floorData[selectedFloor].description}
              </p>

              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                {floorData[selectedFloor].details}
              </p>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">主な特徴</h3>
              <div className="space-y-3">
                {floorData[selectedFloor].features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-base sm:text-lg text-gray-700">
                    <i className="ri-check-line text-orange-600 mr-3 text-xl flex-shrink-0"></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">フロアの見学・ご利用について</h2>
          <p className="text-lg sm:text-xl mb-8 text-white/90">
            cross labの各フロアについて、詳しく知りたい方は無料見学にお申し込みください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:scale-105 font-medium"
            >
              無料見学を申し込む
            </a>
            <a
              href="/access"
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all hover:scale-105 font-medium"
            >
              アクセス情報を見る
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

