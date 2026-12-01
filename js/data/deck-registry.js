(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  if (typeof require === 'function' && !app._MAJOR_ARCANA) {
    app._MAJOR_ARCANA = require('./major-arcana.js');
    app._MINOR_WANDS = require('./minor-wands.js');
    app._MINOR_CUPS = require('./minor-cups.js');
    app._MINOR_SWORDS = require('./minor-swords.js');
    app._MINOR_PENTACLES = require('./minor-pentacles.js');
    app._CARD_CONTEXTS = require('./card-contexts.js');
  }

  var RAW_DECK = [].concat(
    app._MAJOR_ARCANA || [],
    app._MINOR_WANDS || [],
    app._MINOR_CUPS || [],
    app._MINOR_SWORDS || [],
    app._MINOR_PENTACLES || []
  );

  var CONTEXT_MAP = app._CARD_CONTEXTS || {};
  var DECK = RAW_DECK.map(function (card) {
    var ctx = CONTEXT_MAP[card.id] || {};
    return Object.assign({}, card, {
      revLens: ctx.revLens || 'internalized',
      contexts: {
        love: ctx.love || '',
        work: ctx.work || '',
        inner: ctx.inner || ''
      }
    });
  });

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

  var REVERSAL_LENSES = {
    blocked: {
      id: 'blocked',
      label: 'Năng lượng đang chững / nghẽn nhịp',
      hint: 'Dòng chảy của lá bài vẫn ở đó nhưng đang tạm vướng một điểm nghẽn hoặc chậm nhịp bên ngoài.'
    },
    internalized: {
      id: 'internalized',
      label: 'Năng lượng quay vào bên trong',
      hint: 'Thay vì bộc lộ ra ngoài, câu chuyện lúc này đang diễn ra lặng lẽ trong tâm trí và cảm xúc riêng của bạn.'
    },
    imbalance: {
      id: 'imbalance',
      label: 'Lệch nhịp thừa – thiếu',
      hint: 'Lá bài nhắc chỉnh lại liều lượng: có thể bạn đang gồng quá mức hoặc ngược lại đang thiếu một chút chăm chút.'
    },
    shadow: {
      id: 'shadow',
      label: 'Góc khuất cần soi sáng',
      hint: 'Một nỗi ngại ngầm, ảo ảnh hoặc thói quen tự vệ vô thức đang cần được nhìn thẳng bằng sự dịu dàng.'
    }
  };

  var FOOL_JOURNEY_ACTS = {
    act1: 'Hồi I (0–VII · Định Hình Bản Thân): Khám phá thế giới, xây dựng bản sắc và học cách làm chủ ý chí.',
    act2: 'Hồi II (VIII–XIV · Soi Sáng Nội Tâm): Lắng vào chiều sâu tâm lý, thử thách kiên nhẫn và buông cái tôi cứng.',
    act3: 'Hồi III (XV–XXI · Chuyển Hóa & Trọn Vẹn): Đối diện bóng tối, thức tỉnh nhận thức và khép vòng trưởng thành.'
  };

  var NUMEROLOGY_MEANINGS = {
    1: 'Số 1 (Át): Hạt giống tiềm năng nguyên sơ vừa chớm mở.',
    2: 'Số 2: Thế đối sánh, lựa chọn hoặc sự kết nối hai chiều.',
    3: 'Số 3: Bước mở rộng đầu tiên, hợp tác và thành quả chớm nở.',
    4: 'Số 4: Nền tảng ổn định, ranh giới an toàn hoặc khoảng nghỉ tĩnh.',
    5: 'Số 5: Cọ xát và thử thách giúp phá vỡ lối mòn cũ.',
    6: 'Số 6: Nhịp hồi phục, sẻ chia và tìm lại cân bằng.',
    7: 'Số 7: Tự đánh giá, kiên trì âm thầm hoặc nhìn xuyên qua ảo ảnh.',
    8: 'Số 8: Chuyển động nhanh, rèn giũa hoặc tháo gỡ ràng buộc.',
    9: 'Số 9: Chặng chín muồi gần đích — soi lại chiều sâu cá nhân.',
    10: 'Số 10: Đỉnh chu kỳ hoặc sự hoàn tất chuẩn bị chuyển sang vòng mới.'
  };

  var COURT_LENSES = {
    11: 'Thị Đồng (Page): Người đưa tin trẻ trung, năng lượng học hỏi mới hoặc một khía cạnh tò mò trong bạn.',
    12: 'Kỵ Sĩ (Knight): Nhịp hành động chuyển động nhanh, sự theo đuổi hết mình hoặc một người mang làn gió mạnh tới.',
    13: 'Hoàng Hậu (Queen): Sự làm chủ từ bên trong — thấu cảm, chín chắn và giữ không gian nuôi dưỡng.',
    14: 'Quốc Vương (King): Sự làm chủ hướng ra ngoài — dẫn dắt, nguyên tắc rõ ràng và tầm nhìn bao quát.'
  };

  var SPREADS = [
    {
      id: 'timeline',
      contextHint: 'general',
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
      contextHint: 'general',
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
      contextHint: 'inner',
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
      contextHint: 'love',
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
      contextHint: 'work',
      name: 'Công Việc · Nút Thắt · Cơ Hội',
      subtitle: 'Sắp xếp lại hướng đi học tập, dự án hoặc sự nghiệp',
      positions: [
        { key: 'work', label: 'Trọng Tâm Hiện Tại', hint: 'Nền tảng công việc đang đứng trên đó' },
        { key: 'knot', label: 'Điểm Cần Tháo Gỡ', hint: 'Điều đang làm chững nhịp hoặc gây mệt' },
        { key: 'opening', label: 'Cánh Cửa Hé Mở', hint: 'Hướng phát triển thuận lợi phía trước' }
      ]
    },
    {
      id: 'healing',
      contextHint: 'inner',
      name: 'Chữa Lành: Vết Xước · Bài Học · Ánh Sáng',
      subtitle: 'Ôm ấp phần mỏi mệt bên trong và tìm lại sự nhẹ nhõm dịu dàng',
      positions: [
        { key: 'wound', label: 'Chỗ Đang Mỏi', hint: 'Điều âm thầm rút sức bạn gần đây' },
        { key: 'lesson', label: 'Điều Cần Thấu Hiểu', hint: 'Lời nhắc dịu dàng ẩn sau trải nghiệm' },
        { key: 'light', label: 'Hướng Hồi Phục', hint: 'Điều giúp lòng bạn sáng và êm trở lại' }
      ]
    },
    {
      id: 'choice',
      contextHint: 'general',
      name: 'Quyết Định: Phương Án A · Phương Án B · Lời Nhắn',
      subtitle: 'Đặt hai lựa chọn lên bàn để cảm nhận nhịp năng lượng của từng hướng',
      positions: [
        { key: 'optA', label: 'Nhịp Của Hướng A', hint: 'Sắc thái nếu bạn chọn đi theo phương án đầu' },
        { key: 'optB', label: 'Nhịp Của Hướng B', hint: 'Sắc thái nếu bạn chọn phương án còn lại' },
        { key: 'anchor', label: 'La Bàn Lựa Chọn', hint: 'Điều cốt lõi giúp bạn tự tin quyết định' }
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
  app.REVERSAL_LENSES = REVERSAL_LENSES;
  app.FOOL_JOURNEY_ACTS = FOOL_JOURNEY_ACTS;
  app.NUMEROLOGY_MEANINGS = NUMEROLOGY_MEANINGS;
  app.COURT_LENSES = COURT_LENSES;
  app.SPREADS = SPREADS;
  app.PILES = PILES;
  app.getCardById = getCardById;
  app.getSpreadById = getSpreadById;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      DECK: DECK,
      ELEMENTS: ELEMENTS,
      SUIT_LABELS: SUIT_LABELS,
      REVERSAL_LENSES: REVERSAL_LENSES,
      FOOL_JOURNEY_ACTS: FOOL_JOURNEY_ACTS,
      NUMEROLOGY_MEANINGS: NUMEROLOGY_MEANINGS,
      COURT_LENSES: COURT_LENSES,
      SPREADS: SPREADS,
      PILES: PILES,
      getCardById: getCardById,
      getSpreadById: getSpreadById
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
