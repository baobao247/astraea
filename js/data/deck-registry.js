(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  if (typeof require === 'function' && !app._MAJOR_ARCANA) {
    app._MAJOR_ARCANA = require('./major-arcana.js');
    app._MINOR_WANDS = require('./minor-wands.js');
    app._MINOR_CUPS = require('./minor-cups.js');
    app._MINOR_SWORDS = require('./minor-swords.js');
    app._MINOR_PENTACLES = require('./minor-pentacles.js');
  }

  var DECK = [].concat(
    app._MAJOR_ARCANA || [],
    app._MINOR_WANDS || [],
    app._MINOR_CUPS || [],
    app._MINOR_SWORDS || [],
    app._MINOR_PENTACLES || []
  );

  var ELEMENTS = {
    fire: {
      id: 'fire',
      nameVi: 'Lửa',
      suitVi: 'Bộ Gậy',
      tone: 'ý chí, nhiệt huyết và động lực hành động',
      color: '#D9885B'
    },
    water: {
      id: 'water',
      nameVi: 'Nước',
      suitVi: 'Bộ Cốc',
      tone: 'cảm xúc, trực giác và sự gắn kết nội tâm',
      color: '#6EA4C8'
    },
    air: {
      id: 'air',
      nameVi: 'Khí',
      suitVi: 'Bộ Kiếm',
      tone: 'suy tư, minh bạch và góc nhìn lý trí',
      color: '#B9C2D9'
    },
    earth: {
      id: 'earth',
      nameVi: 'Đất',
      suitVi: 'Bộ Tiền',
      tone: 'thực tế, nền tảng và nhịp bền bỉ hàng ngày',
      color: '#7EA886'
    }
  };

  var SUIT_LABELS = {
    major: 'Ẩn Chính',
    wands: 'Bộ Gậy (Lửa)',
    cups: 'Bộ Cốc (Nước)',
    swords: 'Bộ Kiếm (Khí)',
    pentacles: 'Bộ Tiền (Đất)'
  };

  var SPREADS = [
    {
      id: 'timeline',
      name: 'Quá Khứ · Hiện Tại · Hướng Mở',
      subtitle: 'Nhìn dòng chảy tự nhiên từ gốc rễ đến chuyển động sắp tới',
      positions: [
        { key: 'past', label: 'Mạch Nguồn', hint: 'Điều đã định hình bối cảnh lúc này' },
        { key: 'present', label: 'Điểm Đứng Hiện Tại', hint: 'Năng lượng cốt lõi đang hiện diện' },
        { key: 'future', label: 'Chân Trời Mở Ra', hint: 'Xu hướng tự nhiên nếu giữ nhịp này' }
      ]
    },
    {
      id: 'guidance',
      name: 'Tình Hình · Lời Nhắn · Kết Quả',
      subtitle: 'Trải bài rõ nét khi bạn cần một góc nhìn cân bằng để bước tiếp',
      positions: [
        { key: 'situation', label: 'Bức Tranh Chung', hint: 'Bản chất điều bạn đang bận tâm' },
        { key: 'advice', label: 'Ánh Đèn Soi Đường', hint: 'Thái độ hoặc cách ứng xử nên giữ' },
        { key: 'outcome', label: 'Dư Âm Phía Trước', hint: 'Trạng thái dễ hình thành sau bước này' }
      ]
    },
    {
      id: 'inner',
      name: 'Tâm Trí · Trái Tim · Hành Động',
      subtitle: 'Lắng nghe sự đồng điệu giữa suy nghĩ, cảm xúc và bước đi thực tế',
      positions: [
        { key: 'mind', label: 'Tâm Trí', hint: 'Điều bạn đang nghĩ và lý giải' },
        { key: 'heart', label: 'Trái Tim', hint: 'Rung động thật sâu bên trong' },
        { key: 'action', label: 'Bước Chân Phù Hợp', hint: 'Cách chuyển hóa nhẹ nhàng ra bên ngoài' }
      ]
    },
    {
      id: 'love',
      name: 'Bạn · Kết Nối · Dòng Chảy',
      subtitle: 'Soi chiếu mối quan hệ bằng sự dịu dàng và tôn trọng đôi bên',
      positions: [
        { key: 'self', label: 'Tâm Thế Của Bạn', hint: 'Điều bạn đang mang vào mối kết nối' },
        { key: 'bond', label: 'Sợi Dây Giữa Hai Phía', hint: 'Nhịp tương tác đang diễn ra' },
        { key: 'flow', label: 'Dòng Chảy Sắp Tới', hint: 'Không gian tình cảm đang hướng về đâu' }
      ]
    },
    {
      id: 'path',
      name: 'Công Việc · Nút Thắt · Cơ Hội',
      subtitle: 'Sắp xếp lại hướng đi học tập, dự án hoặc sự nghiệp',
      positions: [
        { key: 'work', label: 'Trọng Tâm Hiện Tại', hint: 'Nền tảng công việc đang đứng trên đó' },
        { key: 'knot', label: 'Điểm Cần Tháo Gỡ', hint: 'Điều đang làm chững nhịp hoặc gây mệt' },
        { key: 'opening', label: 'Cánh Cửa Hé Mở', hint: 'Hướng phát triển thuận lợi phía trước' }
      ]
    }
  ];

  var PILES = [
    {
      id: 'polaris',
      name: 'Tụ I · Sao Bắc Đẩu',
      subtitle: 'Ánh sáng định hướng tĩnh tại giữa bầu trời đêm',
      emblem: 'polaris'
    },
    {
      id: 'crescent',
      name: 'Tụ II · Trăng Non',
      subtitle: 'Khoảng lặng mềm mại của khởi đầu vừa hé sáng',
      emblem: 'crescent'
    },
    {
      id: 'nebula',
      name: 'Tụ III · Tinh Vân Cổ',
      subtitle: 'Dải bụi sao chuyển mình âm thầm qua thời gian',
      emblem: 'nebula'
    }
  ];

  function getCardById(id) {
    for (var i = 0; i < DECK.length; i++) {
      if (DECK[i].id === id) return DECK[i];
    }
    return null;
  }

  function getSpreadById(id) {
    for (var i = 0; i < SPREADS.length; i++) {
      if (SPREADS[i].id === id) return SPREADS[i];
    }
    return SPREADS[0];
  }

  app.DECK = DECK;
  app.ELEMENTS = ELEMENTS;
  app.SUIT_LABELS = SUIT_LABELS;
  app.SPREADS = SPREADS;
  app.PILES = PILES;
  app.getCardById = getCardById;
  app.getSpreadById = getSpreadById;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      DECK: DECK,
      ELEMENTS: ELEMENTS,
      SUIT_LABELS: SUIT_LABELS,
      SPREADS: SPREADS,
      PILES: PILES,
      getCardById: getCardById,
      getSpreadById: getSpreadById
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
