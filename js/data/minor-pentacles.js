(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var MINOR_PENTACLES = [
    {
      id: 'pentacles-01', number: 1, roman: 'Ace', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Khởi nguồn nguyên tố Đất',
      nameEn: 'Ace of Pentacles', nameVi: 'Át Tiền', image: 'assets/cards/pentacles-01.jpg',
      archetype: 'Hạt giống thịnh vượng & cơ hội chạm tay vào thực tế',
      symbolism: 'Bàn tay từ đám mây trao đồng tiền vàng rực rỡ phía trên khu vườn hoa bách hợp và cổng vòm xanh dẫn ra núi xa.',
      upright: {
        keywords: ['Cơ hội thực tế', 'Nền tảng vững', 'Tài lộc mới', 'Sức khỏe'],
        summary: 'Một cánh cửa mang tính thực tế cao — có thể là công việc, tài chính, thói quen sống hoặc dự án có thể cầm nắm thành quả.',
        message: 'Hãy đón lấy cơ hội này bằng sự chăm chỉ từng ngày. Hạt giống đang nằm ngay trong tay bạn; việc gieo và tưới đều đặn sẽ sinh trái ngọt.',
        reflection: 'Cơ hội hoặc thói quen thực tế nào đáng để bạn gieo hạt ngay tuần này?'
      },
      reversed: {
        keywords: ['Trễ nhịp tài chính', 'Bỏ lỡ cơ hội thực', 'Nền tảng chưa vững', 'Tính toán lại'],
        summary: 'Ý định tốt nhưng bước triển khai thực tế chưa khớp hoặc nguồn lực chưa sẵn sàng.',
        message: 'Chưa cần vội đầu tư lớn về sức lực hay tiền bạc khi nền đất chưa phẳng. Rà soát lại ngân sách và bước đầu tiên thật gọn gàng.',
        reflection: 'Bước chuẩn bị thực tế nào cần củng cố trước khi bạn bắt đầu?'
      }
    },
    {
      id: 'pentacles-02', number: 2, roman: 'II', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Mộc Tinh tại Ma Kết',
      nameEn: 'Two of Pentacles', nameVi: 'Hai Tiền', image: 'assets/cards/pentacles-02.jpg',
      archetype: 'Tung hứng linh hoạt giữa những con sóng đời thường',
      symbolism: 'Người trẻ vừa giữ thăng bằng trên một chân vừa xoay vòng hai đồng tiền trong dải vô cực xanh trước hai con tàu nhấp nhô.',
      upright: {
        keywords: ['Linh hoạt', 'Xoay xở khéo', 'Cân bằng nhiều việc', 'Thích nghi'],
        summary: 'Bạn đang phải chia sức cho hai hoặc nhiều đầu việc cùng lúc, và sự uyển chuyển giúp bạn giữ được nhịp.',
        message: 'Sóng có lên xuống thì vẫn giữ nụ cười nhẹ nhàng và điều chỉnh nhịp tay theo từng ngày. Đừng đóng khung quá cứng nhắc.',
        reflection: 'Bạn đang xoay xở những ưu tiên nào và đâu là cách phân chia thời gian nhẹ nhàng hơn?'
      },
      reversed: {
        keywords: ['Rối nhịp', 'Quá nhiều đầu việc', 'Mất thăng bằng', 'Chi tiêu cần chú ý'],
        summary: 'Tung hứng quá nhiều thứ khiến một quả bóng sắp rơi hoặc bạn thấy đầu óc quay cuồng.',
        message: 'Đã đến lúc đặt bớt một việc xuống bàn thay vì cố giữ cả hai trên không bằng mọi giá.',
        reflection: 'Đầu việc nào có thể tạm dời sang tuần sau để bạn lấy lại thăng bằng hôm nay?'
      }
    },
    {
      id: 'pentacles-03', number: 3, roman: 'III', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Hỏa Tinh tại Ma Kết',
      nameEn: 'Three of Pentacles', nameVi: 'Ba Tiền', image: 'assets/cards/pentacles-03.jpg',
      archetype: 'Bàn tay thợ lành nghề hợp tác dựng nên công trình bền vững',
      symbolism: 'Người thợ điêu khắc trẻ đứng trao đổi bản vẽ với hai cộng sự dưới mái vòm nhà thờ đá đang hoàn thiện.',
      upright: {
        keywords: ['Hợp tác ăn ý', 'Tay nghề', 'Học hỏi thực tế', 'Xây nền móng'],
        summary: 'Công việc tiến triển tốt nhờ sự tỉ mỉ, tinh thần cầu thị và phối hợp đúng người.',
        message: 'Đừng ngại hỏi ý kiến người có chuyên môn hoặc chia sẻ bản nháp sớm. Một công trình đẹp luôn cần những góc nhìn bổ sung cho nhau.',
        reflection: 'Sự đồng hành hay góp ý của ai đang giúp công việc của bạn chắc chắn hơn?'
      },
      reversed: {
        keywords: ['Lệch nhịp nhóm', 'Thiếu trau chuốt', 'Làm vội', 'Chưa lắng nghe nhau'],
        summary: 'Có sự rời rạc giữa các vai trò hoặc bạn đang thấy công sức chuyên môn chưa khớp kỳ vọng.',
        message: 'Quay lại nhìn bản vẽ chung trước khi tiếp tục đục đá riêng lẻ. Một buổi trao đổi rõ ràng sẽ tiết kiệm nhiều công sửa lại.',
        reflection: 'Khâu nào trong quá trình làm việc cần được thống nhất lại cho gọn?'
      }
    },
    {
      id: 'pentacles-04', number: 4, roman: 'IV', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Mặt Trời tại Ma Kết',
      nameEn: 'Four of Pentacles', nameVi: 'Bốn Tiền', image: 'assets/cards/pentacles-04.jpg',
      archetype: 'Ôm chặt bốn đồng tiền để giữ cảm giác an toàn',
      symbolism: 'Người đàn ông ngồi giữ một đồng tiền trên đầu, một đồng trước ngực và hai đồng dưới chân trước khung cảnh thành phố.',
      upright: {
        keywords: ['Giữ gìn', 'Tiết kiệm', 'Tìm an toàn', 'Khó buông tay'],
        summary: 'Nhu cầu bảo vệ tài nguyên, thời gian hoặc cảm xúc khiến bạn co mình giữ chặt những gì đang có.',
        message: 'Biết tích lũy và giữ ranh giới là tốt, nhưng nếu tay ôm chặt quá thì cũng không còn chỗ đón điều mới vào. Giữ vừa đủ vững, đừng giữ thành cứng nhắc.',
        reflection: 'Bạn đang giữ chặt điều gì vì trân trọng giá trị của nó, hay vì sợ cảm giác thiếu thốn?'
      },
      reversed: {
        keywords: ['Nới lỏng', 'Bắt đầu chia sẻ', 'Lo âu vật chất', 'Chi tiêu thiếu kiểm soát'],
        summary: 'Một sự mở tay ra — có thể là sẵn sàng đầu tư/chia sẻ hơn, hoặc ngược lại là cần để ý lại túi tiền.',
        message: 'Tiền bạc hay năng lượng cũng giống hơi thở: có vào có ra mới khỏe. Cân bằng giữa hào phóng và tỉnh táo.',
        reflection: 'Nơi nào bạn cần mở lòng hơn một chút, và nơi nào cần giữ kỷ luật hơn?'
      }
    },
    {
      id: 'pentacles-05', number: 5, roman: 'V', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Thủy Tinh tại Kim Ngưu',
      nameEn: 'Five of Pentacles', nameVi: 'Năm Tiền', image: 'assets/cards/pentacles-05.jpg',
      archetype: 'Bước qua đêm tuyết lạnh ngay cạnh ô cửa sổ ấm sáng đèn',
      symbolism: 'Hai người đi giữa đêm tuyết bên ngoài ô cửa kính màu rực sáng của nhà thờ nhỏ — nơi luôn mở nếu họ ngẩng đầu nhìn lên.',
      upright: {
        keywords: ['Thiếu thốn tạm thời', 'Tủi thân', 'Cần nương tựa', 'Ánh ấm ở rất gần'],
        summary: 'Một giai đoạn hơi chật vật về tài chính, sức khỏe hoặc cảm giác lạc lõng không được hiểu.',
        message: 'Đừng cúi đầu bước qua giá lạnh một mình vì tự ái. Ô cửa ấm áp và sự hỗ trợ thực tế đang ở gần hơn bạn nghĩ — chỉ cần ngẩng lên và mở lời.',
        reflection: 'Bạn có đang ngại nhờ giúp đỡ ở nơi thực ra luôn sẵn lòng chìa tay với mình?'
      },
      reversed: {
        keywords: ['Qua cơn lạnh', 'Hồi phục dần', 'Tìm thấy điểm tựa', 'Cải thiện thực tế'],
        summary: 'Giai đoạn chật vật đang bắt đầu nới lỏng, ánh sáng ấm áp dần chiếu vào cuộc sống thường nhật.',
        message: 'Tiếp tục từng bước nhỏ chăm lại sức khỏe, tài chính và kết nối thân thiết. Mùa đông đang lùi lại phía sau.',
        reflection: 'Dấu hiệu cải thiện nhỏ nào gần đây cho bạn thấy mình đang bước ra khỏi vùng khó khăn?'
      }
    },
    {
      id: 'pentacles-06', number: 6, roman: 'VI', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Mặt Trăng tại Kim Ngưu',
      nameEn: 'Six of Pentacles', nameVi: 'Sáu Tiền', image: 'assets/cards/pentacles-06.jpg',
      archetype: 'Cán cân cho và nhận công bằng giữa đời thường',
      symbolism: 'Người thương nhân áo đỏ cầm chiếc cân thăng bằng, chia đồng tiền vàng cho hai người đang quỳ đón nhận.',
      upright: {
        keywords: ['Hào phóng', 'Cho-nhận hài hòa', 'Được nâng đỡ', 'Sòng phẳng'],
        summary: 'Một dòng chảy trao đổi lành mạnh về tiền bạc, thời gian hoặc sự giúp đỡ tử tế.',
        message: 'Nếu bạn đang ở vị thế đủ đầy để giúp, hãy trao đi không kèm điều kiện ngầm. Nếu bạn là người đang cần nhận, hãy nhận với lòng biết ơn và tự trọng.',
        reflection: 'Trong các mối quan hệ quanh bạn, dòng chảy cho và nhận có đang cân bằng không?'
      },
      reversed: {
        keywords: ['Mất cân bằng cho-nhận', 'Điều kiện ẩn', 'Cho quá sức', 'Nợ ân tình'],
        summary: 'Có thể bạn đang cho đi nhiều hơn phần mình có, hoặc nhận một sự giúp đỡ đi kèm cảm giác gò bó.',
        message: 'Sự hào phóng lành mạnh không làm người cho kiệt quệ và không làm người nhận thấy mắc nợ. Chỉnh lại cán cân cho rõ ràng.',
        reflection: 'Ở đâu bạn đang cho đi chỉ để mong được đáp lại hoặc sợ mất lòng?'
      }
    },
    {
      id: 'pentacles-07', number: 7, roman: 'VII', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Thổ Tinh tại Kim Ngưu',
      nameEn: 'Seven of Pentacles', nameVi: 'Bảy Tiền', image: 'assets/cards/pentacles-07.jpg',
      archetype: 'Tựa cuốc đứng ngắm bụi cây đang kết trái dần theo mùa',
      symbolism: 'Người nông dân đứng nghỉ tựa cằm lên cán cuốc, lặng lẽ quan sát bảy đồng tiền mọc trên bụi cây xanh rậm.',
      upright: {
        keywords: ['Kiên nhẫn gieo trồng', 'Đánh giá tiến độ', 'Đầu tư dài hạn', 'Chờ chín mùa'],
        summary: 'Bạn đã bỏ nhiều công sức vun xới; giờ là lúc tạm đứng lại quan sát thành quả đang hình thành dần.',
        message: 'Cây không lớn nhanh hơn chỉ vì ta kéo ngọn nó mỗi sáng. Kiểm tra xem đất có đủ ẩm, tỉa bớt cành thừa rồi tin vào nhịp lớn tự nhiên.',
        reflection: 'Hạt giống dài hạn nào của bạn đang lớn âm thầm dù chưa tới ngày hái rộ?'
      },
      reversed: {
        keywords: ['Nản vì chậm thấy kết quả', 'Lãng phí công sức', 'Cần đổi cách chăm', 'Thiếu kiên nhẫn'],
        summary: 'Bạn tự hỏi liệu công sức bỏ ra có đang đi đúng chỗ hay chỉ đang làm theo thói quen.',
        message: 'Đánh giá lại cách làm không phải là bỏ cuộc. Nếu mảnh đất này không hợp giống cây đó, hãy dũng cảm điều chỉnh hướng chăm bón.',
        reflection: 'Nỗ lực nào đang ngốn nhiều thời gian nhưng mang lại rất ít niềm vui hay tiến triển?'
      }
    },
    {
      id: 'pentacles-08', number: 8, roman: 'VIII', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Mặt Trời tại Xử Nữ',
      nameEn: 'Eight of Pentacles', nameVi: 'Tám Tiền', image: 'assets/cards/pentacles-08.jpg',
      archetype: 'Niềm vui tĩnh tại của người thợ mài giũa từng chi tiết',
      symbolism: 'Người thợ ngồi chăm chú chạm khắc từng đồng tiền bên bàn gỗ giản dị, phía xa là thị trấn yên bình.',
      upright: {
        keywords: ['Chuyên cần', 'Rèn kỹ năng', 'Tỉ mỉ', 'Tập trung hiện tại'],
        summary: 'Không có đường tắt hào nhoáng; sức mạnh lúc này nằm ở việc đều đặn làm tốt công việc trước mặt.',
        message: 'Mỗi giờ bạn kiên nhẫn trau dồi hôm nay đều âm thầm nâng tay nghề và sự tự tin của bạn lên một bậc. Hãy tìm bình yên trong sự chăm chú giản dị ấy.',
        reflection: 'Kỹ năng hay thói quen nhỏ nào bạn muốn mài giũa đều đặn hơn mỗi tuần?'
      },
      reversed: {
        keywords: ['Chán việc lặp lại', 'Cầu toàn quá mức', 'Làm qua loa', 'Mất hứng thú nghề'],
        summary: 'Công việc đều đều dễ trở nên máy móc, hoặc ngược lại bạn đang soi tiểu tiết đến mức không xong việc.',
        message: 'Nếu thấy ngột ngạt vì lặp lại, hãy tìm một góc sáng tạo nhỏ trong việc cũ hoặc tạm nghỉ để nhớ lại lý do mình bắt đầu.',
        reflection: 'Bạn đang làm với tâm thế chăm chút hay chỉ đang chạy cho xong danh sách việc?'
      }
    },
    {
      id: 'pentacles-09', number: 9, roman: 'IX', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Kim Tinh tại Xử Nữ',
      nameEn: 'Nine of Pentacles', nameVi: 'Chín Tiền', image: 'assets/cards/pentacles-09.jpg',
      archetype: 'Khu vườn tự chủ thanh tao được dựng bằng đôi tay mình',
      symbolism: 'Người phụ nữ mặc áo dài thanh lịch đứng giữa vườn nho chín mọng với chú chim ưng đậu bình yên trên tay.',
      upright: {
        keywords: ['Độc lập', 'Tự chủ', 'Tận hưởng thành quả', 'Phẩm vị thanh lịch'],
        summary: 'Cảm giác tự hào êm dịu khi bạn tự đứng vững trên đôi chân mình và biết thưởng thức thành quả lao động.',
        message: 'Bạn xứng đáng có một khu vườn bình yên mang dấu ấn của riêng mình — không cần dựa dẫm, cũng không cần khoe khoang ồn ào.',
        reflection: 'Điều gì khiến bạn cảm thấy tự lập và tự trọng nhất trong cuộc sống hiện tại?'
      },
      reversed: {
        keywords: ['Phụ thuộc bề ngoài', 'Làm việc quên hưởng', 'Bất an tài chính nhỏ', 'Cô đơn trong vỏ bọc'],
        summary: 'Bạn có thể đang mải chạy theo vẻ ngoài chỉn chu mà quên mất cảm giác thư thái thật bên trong.',
        message: 'Tự chủ không có nghĩa là không bao giờ được tựa vào ai, và thành quả cũng chẳng có nghĩa lý nếu bạn không cho phép mình nghỉ ngơi.',
        reflection: 'Bạn đang giữ chuẩn mực quá cao nào khiến mình khó thả lỏng?'
      }
    },
    {
      id: 'pentacles-10', number: 10, roman: 'X', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Thủy Tinh tại Xử Nữ',
      nameEn: 'Ten of Pentacles', nameVi: 'Mười Tiền', image: 'assets/cards/pentacles-10.jpg',
      archetype: 'Di sản bền vững qua nhiều thế hệ & sự sung túc có gốc rễ',
      symbolism: 'Ông lão ngồi trước cổng thành cổ ngắm con cháu trò chuyện vui vẻ bên hai chú chó trắng giữa mười đồng tiền xếp thành cây sự sống.',
      upright: {
        keywords: ['Bền vững lâu dài', 'Gia đình vững chãi', 'Di sản', 'Ổn định vật chất'],
        summary: 'Năng lượng của những gì được xây dựng để ở lại lâu dài — nền tảng gia đình, tài sản, uy tín và nếp nhà.',
        message: 'Hãy nhìn mọi quyết định hôm nay dưới góc độ dài hạn: điều gì sẽ còn nuôi dưỡng bạn và những người thương yêu nhiều năm sau nữa?',
        reflection: 'Nền tảng hay giá trị lâu dài nào bạn đang muốn xây đắp cho tương lai?'
      },
      reversed: {
        keywords: ['Lung lay nền tảng nhỏ', 'Khác biệt thế hệ', 'Lo chuyện gia đình/tài sản', 'Chưa ổn định hẳn'],
        summary: 'Có vài vướng mắc liên quan đến nếp nghĩ truyền thống trong gia đình hoặc kế hoạch tài chính dài hạn.',
        message: 'Giữ phần gốc rễ tốt đẹp của truyền thống nhưng linh hoạt cập nhật cách sống sao cho phù hợp với thế hệ hiện tại.',
        reflection: 'Chuyện chung nào về tiền bạc hay gia đình cần được bàn bạc bình tĩnh và minh bạch?'
      }
    },
    {
      id: 'pentacles-11', number: 11, roman: 'Page', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Đất của Đất',
      nameEn: 'Page of Pentacles', nameVi: 'Thị Đồng Tiền', image: 'assets/cards/pentacles-11.jpg',
      archetype: 'Ánh mắt chăm chú nâng niu đồng tiền mới trên cánh đồng xanh',
      symbolism: 'Người học trò đứng giữa đồng hoa nở, hai tay nâng niu ngắm đồng tiền vàng như đang tìm hiểu một môn học quý.',
      upright: {
        keywords: ['Chăm học hỏi', 'Thực tế', 'Kế hoạch cụ thể', 'Chắc chắn từng bước'],
        summary: 'Tâm thế sẵn sàng bắt đầu học một kỹ năng thiết thực, quản lý tốt hơn hoặc lập kế hoạch nghiêm túc.',
        message: 'Bước đầu không cần hoành tráng; chính thái độ tôn trọng việc nhỏ và ham học hỏi sẽ mở ra con đường bền chắc.',
        reflection: 'Kiến thức hay thói quen thực tế nào bạn muốn bắt đầu học nghiêm túc từ hôm nay?'
      },
      reversed: {
        keywords: ['Mất tập trung', 'Trì hoãn việc thực tế', 'Thiếu kiên nhẫn học', 'Chưa chạm đất'],
        summary: 'Ý tưởng nhiều nhưng chưa chịu ngồi xuống làm những bước cơ bản đầu tiên.',
        message: 'Chia mục tiêu lớn thành một việc mất mười lăm phút hôm nay. Hành động nhỏ phá tan sự trì hoãn tốt hơn mọi kế hoạch dài.',
        reflection: 'Bước thực tế nhỏ nhất mà bạn có thể làm trong hôm nay là gì?'
      }
    },
    {
      id: 'pentacles-12', number: 12, roman: 'Knight', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Lửa của Đất',
      nameEn: 'Knight of Pentacles', nameVi: 'Kỵ Sĩ Tiền', image: 'assets/cards/pentacles-12.jpg',
      archetype: 'Con ngựa đen đứng vững trên luống cày — chậm nhưng không bao giờ bỏ dở',
      symbolism: 'Hiệp sĩ mặc giáp cưỡi ngựa đen đứng yên quan sát cánh đồng mới cày xong, tay cầm chắc đồng tiền vàng.',
      upright: {
        keywords: ['Bền bỉ', 'Đáng tin cậy', 'Kiên trì', 'Chắc chắn'],
        summary: 'Tốc độ có thể chậm rãi nhưng mỗi bước đi đều vững chắc, giữ chữ tín và đi đến nơi đến chốn.',
        message: 'Trong một thế giới thích làm nhanh, sự bền bỉ điềm tĩnh của bạn lại là lợi thế lớn nhất. Cứ giữ nhịp đều đặn, bạn sẽ tới đích rất chắc tay.',
        reflection: 'Ở đâu sự đều đặn mỗi ngày sẽ thắng được những cơn hứng khởi nhất thời?'
      },
      reversed: {
        keywords: ['Ì ạch', 'Cứng nhắc thói quen', 'Quá an toàn', 'Chán nản vì lặp'],
        summary: 'Sự cẩn trọng đang biến thành lối mòn khiến mọi thứ chậm chạp và thiếu sức sống.',
        message: 'Giữ nếp tốt là quý, nhưng đôi khi cần thêm một chút linh hoạt để không tự đóng khung mình vào lịch trình khô cứng.',
        reflection: 'Thói quen cũ nào đang cần được làm mới một chút để đỡ nhàm chán?'
      }
    },
    {
      id: 'pentacles-13', number: 13, roman: 'Queen', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Nước của Đất',
      nameEn: 'Queen of Pentacles', nameVi: 'Hoàng Hậu Tiền', image: 'assets/cards/pentacles-13.jpg',
      archetype: 'Bàn tay ấm áp biến đời sống thường nhật thành chốn an lành',
      symbolism: 'Nữ hoàng ngồi trên ngai chạm hoa trái giữa khu vườn xanh rợp bóng, nâng đồng tiền bằng hai tay hiền hòa bên chú thỏ nhỏ.',
      upright: {
        keywords: ['Chăm chút thiết thực', 'Ấm áp', 'Khéo thu vén', 'Vững vàng'],
        summary: 'Sự quan tâm thể hiện qua hành động thực tế: một bữa ăn ngon, không gian gọn gàng, tài chính ổn thỏa.',
        message: 'Hãy chăm sóc cơ thể và ngôi nhà của bạn như cách bạn chăm một khu vườn quý. Khi đời sống thường nhật êm ái, tinh thần cũng tự nhiên vững vàng.',
        reflection: 'Hành động chăm sóc bản thân giản dị nào bạn có thể làm cho mình tối nay?'
      },
      reversed: {
        keywords: ['Quá tải lo toan', 'Quên chăm mình', 'Bừa bộn nhịp sống', 'Lo lắng vật chất'],
        summary: 'Bạn lo cho mọi người và công việc chu toàn nhưng lại đẩy sức khỏe hay sự thư giãn của mình xuống cuối danh sách.',
        message: 'Bạn không thể chăm tốt cho khu vườn nào nếu người làm vườn kiệt sức. Dọn gọn lại không gian và ưu tiên nghỉ ngơi.',
        reflection: 'Nhu cầu cơ bản nào của cơ thể bạn đang bị bỏ quên mấy ngày qua?'
      }
    },
    {
      id: 'pentacles-14', number: 14, roman: 'King', arcana: 'minor', suit: 'pentacles',
      element: 'earth', astrology: 'Khí của Đất',
      nameEn: 'King of Pentacles', nameVi: 'Quốc Vương Tiền', image: 'assets/cards/pentacles-14.jpg',
      archetype: 'Sự thịnh vượng chín muồi, điềm đạm & đáng tin cậy',
      symbolism: 'Vị vua ngồi trên ngai chạm đầu bò tót giữa vườn nho trĩu quả, một tay giữ quyền trượng, tay kia đặt yên trên đồng tiền vàng.',
      upright: {
        keywords: ['Vững chãi', 'Quản lý khéo', 'Thành quả chín muồi', 'Bảo chứng'],
        summary: 'Năng lượng của sự đủ đầy chín chắn: biết tạo ra giá trị thực, giữ gìn nó bền lâu và nâng đỡ người khác.',
        message: 'Hãy tin vào kinh nghiệm thực tế và sự điềm tĩnh của bạn. Giữ lời hứa, quản lý nguồn lực khôn ngoan và tận hưởng sự ổn định bằng lòng biết ơn.',
        reflection: 'Bạn muốn xây dựng sự ổn định và uy tín của mình vững hơn ở khía cạnh nào?'
      },
      reversed: {
        keywords: ['Quá đặt nặng vật chất', 'Cứng nhắc kiểm soát', 'Làm việc quá sức', 'Sợ mất ổn định'],
        summary: 'Sự an toàn tài chính hoặc danh vọng đang chiếm quá nhiều chỗ khiến tâm trí khó buông lỏng.',
        message: 'Tiền bạc và thành tựu là phương tiện phục vụ cuộc sống, đừng để chúng trở thành ông chủ chi phối giấc ngủ và niềm vui của bạn.',
        reflection: 'Giá trị nào ngoài công việc và tiền bạc đang cần bạn dành thêm thời gian?'
      }
    }
  ];

  app._MINOR_PENTACLES = MINOR_PENTACLES;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MINOR_PENTACLES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
