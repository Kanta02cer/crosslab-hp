// フロアマップ専用JavaScript

// フロア詳細データ
const floorData = {
    7: {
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
    6: {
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
    5: {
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
    3: {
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

// モーダル要素
const modal = document.getElementById('floorModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// フロアアイテムにクリックイベントを追加
document.querySelectorAll('.floor-item[data-floor]').forEach(item => {
    const floorNum = item.dataset.floor;
    
    // 空のフロアや外部テナントはクリック不可
    if (item.classList.contains('floor-item--empty') || 
        item.classList.contains('floor-item--external')) {
        return;
    }
    
    item.addEventListener('click', () => {
        openModal(floorNum);
    });
    
    // ホバーエフェクト
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(8px) translateY(-4px)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = '';
    });
});

// モーダルを開く
function openModal(floorNum) {
    const data = floorData[floorNum];
    if (!data) return;
    
    const badgeClass = `floor-badge--${data.badgeType}`;
    
    modalBody.innerHTML = `
        <h2>${data.title}</h2>
        <div class="floor-badge ${badgeClass}">${data.badge}</div>
        <p class="floor-description">${data.description}</p>
        <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 1.5rem;">${data.details}</p>
        <h3 style="font-size: 1.3rem; font-weight: 700; margin-bottom: 1rem; color: var(--text-dark);">主な特徴</h3>
        <ul class="floor-features">
            ${data.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // アニメーション
    setTimeout(() => {
        modalBody.style.opacity = '1';
        modalBody.style.transform = 'translateY(0)';
    }, 10);
}

// モーダルを閉じる
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// モーダルを閉じるイベント
modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

// ESCキーでモーダルを閉じる
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// スクロールアニメーション
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// フロアアイテムを監視
document.querySelectorAll('.floor-item').forEach(item => {
    observer.observe(item);
});

// スムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

