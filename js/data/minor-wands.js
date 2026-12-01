(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var MINOR_WANDS = [
    {
      id: 'wands-01', number: 1, roman: 'Ace', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Khởi nguồn nguyên tố Lửa',
      nameEn: 'Ace of Wands', nameVi: 'Át Gậy', image: 'assets/cards/wands-01.jpg',
      archetype: 'Tia lửa cảm hứng nguyên sơ',
      symbolism: 'Bàn tay vươn từ đám mây nắm chặt nhánh cây đang đâm chồi lá non giữa khung cảnh đồi xanh và lâu đài xa.',
      upright: {
        keywords: ['Cảm hứng mới', 'Nhiệt huyết', 'Động lực', 'Khởi xướng'],
        summary: 'Một đốm lửa sáng vừa nhen lên, thôi thúc bạn bắt tay vào điều mình ấp ủ.',
        message: 'Đừng chờ đợi sự hoàn hảo mới giữ lấy tia lửa này. Hãy bảo vệ sự hào hứng ban đầu bằng một hành động nhỏ ngay khi ý tưởng còn ấm.',
        reflection: 'Ý tưởng nào gần đây khiến tim bạn đập nhanh hơn khi nghĩ tới?'
      },
      reversed: {
        keywords: ['Chậm bén lửa', 'Chần chừ', 'Thiếu hứng khởi', 'Cần ủ lại'],
        summary: 'Ý muốn thì có nhưng ngọn lửa hành động chưa thật sự bùng lên.',
        message: 'Có thể năng lượng của bạn đang bị chia nhỏ hoặc bạn sợ bắt đầu không như ý. Hãy dọn bớt tạp niệm và thử thắp lại từ điều đơn giản nhất.',
        reflection: 'Điều gì đang làm tắt bớt sự háo hức tự nhiên trong bạn?'
      }
    },
    {
      id: 'wands-02', number: 2, roman: 'II', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Hỏa Tinh tại Bạch Dương',
      nameEn: 'Two of Wands', nameVi: 'Hai Gậy', image: 'assets/cards/wands-02.jpg',
      archetype: 'Đứng trên thành cao phóng tầm mắt ra biển lớn',
      symbolism: 'Người đàn ông đứng trên pháo đài tay cầm quả địa cầu nhỏ, lưng tựa vào cây gậy gắn cố định, mắt hướng về đại dương.',
      upright: {
        keywords: ['Tầm nhìn xa', 'Lên kế hoạch', 'Mở rộng', 'Cân nhắc bước đi'],
        summary: 'Bạn đã qua bước ý tưởng và đang đứng trước ngưỡng cửa lựa chọn hướng mở rộng tiếp theo.',
        message: 'Thế giới rộng hơn vùng an toàn hiện tại, nhưng bạn hoàn toàn có quyền phác thảo lộ trình trước khi bước ra khỏi cổng thành.',
        reflection: 'Nếu nhìn xa hơn sáu tháng nữa, bạn muốn mình đang hướng về chân trời nào?'
      },
      reversed: {
        keywords: ['Ngại rời vùng quen', 'Sợ rủi ro', 'Kế hoạch mơ hồ', 'Chùn bước'],
        summary: 'Bạn muốn thay đổi nhưng vẫn còn giữ một chân quá chặt ở nơi quen thuộc.',
        message: 'Mọi bản kế hoạch đều có phần chưa biết trước. Hãy kiểm tra lại điều gì thật sự cần thiết để giữ an toàn, và điều gì chỉ là thói quen giữ chân.',
        reflection: 'Nỗi e ngại nào đang giữ bạn đứng mãi trên ban công mà chưa xuống đường?'
      }
    },
    {
      id: 'wands-03', number: 3, roman: 'III', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Mặt Trời tại Bạch Dương',
      nameEn: 'Three of Wands', nameVi: 'Ba Gậy', image: 'assets/cards/wands-03.jpg',
      archetype: 'Những con tàu đã ra khơi và chờ tin hồi đáp',
      symbolism: 'Người lữ khách đứng trên vách đá vàng nhìn ba con tàu giương buồm tiến ra vùng biển rộng.',
      upright: {
        keywords: ['Tiến triển', 'Chờ hồi âm tốt', 'Mở tầm vóc', 'Kiên tâm'],
        summary: 'Những hạt giống bạn gieo và con tàu bạn thả ra khơi đang bắt đầu đi vào guồng.',
        message: 'Khi đã làm xong phần việc của mình, tin tưởng vào độ trễ tự nhiên của thời gian cũng là một phần của bản lĩnh. Cánh cửa mở rộng đang ở phía trước.',
        reflection: 'Bạn đang kiên nhẫn chờ đợi kết quả nào từ những nỗ lực đã gửi đi?'
      },
      reversed: {
        keywords: ['Chậm tiến độ', 'Trở ngại đường xa', 'Thu hẹp tầm nhìn', 'Sốt ruột'],
        summary: 'Con tàu hồi âm về chậm hơn dự tính khiến bạn dễ nản lòng.',
        message: 'Đừng vội bỏ cuộc chỉ vì phản hồi chưa đến đúng ngày bạn hẹn. Hãy xem lại xem mình cần điều chỉnh đường đi hay chỉ cần thêm chút kiên nhẫn.',
        reflection: 'Sự sốt ruột hiện tại có đang che khuất những tiến bộ nhỏ bạn đã đạt được?'
      }
    },
    {
      id: 'wands-04', number: 4, roman: 'IV', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Kim Tinh tại Bạch Dương',
      nameEn: 'Four of Wands', nameVi: 'Bốn Gậy', image: 'assets/cards/wands-04.jpg',
      archetype: 'Cổng hoa chúc mừng & cảm giác thuộc về',
      symbolism: 'Bốn cây gậy dựng thành cổng kết vòng hoa trái, phía sau có hai người giơ tay vui mừng trước ngôi nhà ấm áp.',
      upright: {
        keywords: ['Ăn mừng cột mốc', 'Sum vầy', 'Bình yên', 'Nền tảng vui'],
        summary: 'Một cột mốc đáng quý đã thành hình, mang theo cảm giác ấm áp và được chào đón.',
        message: 'Hãy cho phép mình ăn mừng một chặng vừa xong cùng những người thân thuộc thay vì lập tức chạy sang việc khác. Niềm vui chia sẻ sẽ nạp đầy pin cho bạn.',
        reflection: 'Cột mốc nhỏ nào gần đây xứng đáng được bạn trân trọng và mỉm cười?'
      },
      reversed: {
        keywords: ['Bình yên chao nhẹ', 'Chưa kịp nghỉ', 'Lệch nhịp gia đình', 'Trì hoãn lễ kỷ niệm'],
        summary: 'Cảm giác ấm cúng hoặc ổn định tạm thời bị xao động bởi những việc lặt vặt chưa xong.',
        message: 'Niềm vui không nhất thiết phải đợi một buổi tiệc lớn. Ngay cả trong nhịp sống bận rộn, bạn vẫn có thể tự tạo một góc nhỏ bình yên cho riêng mình.',
        reflection: 'Điều gì đang ngăn bạn cảm thấy thư thái ngay trong không gian quen thuộc của mình?'
      }
    },
    {
      id: 'wands-05', number: 5, roman: 'V', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Thổ Tinh tại Sư Tử',
      nameEn: 'Five of Wands', nameVi: 'Năm Gậy', image: 'assets/cards/wands-05.jpg',
      archetype: 'Va chạm ý kiến & cọ xát để rõ mình muốn gì',
      symbolism: 'Năm thanh niên cầm gậy đan xen nhau giữa bãi đất trống — giống một cuộc tập dượt ồn ào hơn là trận chiến sinh tử.',
      upright: {
        keywords: ['Tranh luận', 'Cạnh tranh lành mạnh', 'Nhiều tiếng nói', 'Rèn sắc'],
        summary: 'Môi trường đang có nhiều luồng ý kiến hoặc sự cọ xát khiến không khí hơi ồn ào.',
        message: 'Không phải sự bất đồng nào cũng mang ác ý; đôi khi va chạm giúp ý tưởng bộc lộ góc khuất. Hãy lắng nghe cốt lõi thay vì để cái tôi bị cuốn vào tiếng ồn.',
        reflection: 'Bạn muốn góp tiếng nói rõ ràng ở đâu, và đâu là cuộc tranh luận nên mỉm cười bước qua?'
      },
      reversed: {
        keywords: ['Né va chạm', 'Hạ nhiệt', 'Mâu thuẫn âm ỉ', 'Tìm đồng thuận'],
        summary: 'Căng thẳng bên ngoài đang lắng xuống hoặc bạn đang chọn tránh đối đầu trực tiếp.',
        message: 'Tránh ồn ào có thể giúp lòng yên hơn, nhưng đừng để những điều cần thống nhất bị dồn nén thành khó chịu ngầm.',
        reflection: 'Cuộc trao đổi nào cần sự bình tĩnh thẳng thắn thay vì tiếp tục né tránh?'
      }
    },
    {
      id: 'wands-06', number: 6, roman: 'VI', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Mộc Tinh tại Sư Tử',
      nameEn: 'Six of Wands', nameVi: 'Sáu Gậy', image: 'assets/cards/wands-06.jpg',
      archetype: 'Bước qua thử thách với vòng nguyệt quế khiêm nhường',
      symbolism: 'Người cưỡi ngựa trắng đội vòng nguyệt quế trên đầu, tay cầm cây gậy kết vòng lá giữa đám đông cổ vũ.',
      upright: {
        keywords: ['Được ghi nhận', 'Tự tin', 'Vượt qua chặng khó', 'Lan tỏa'],
        summary: 'Nỗ lực bền bỉ của bạn đang được nhìn thấy và mang lại cảm giác tự hào lành mạnh.',
        message: 'Hãy đón nhận lời khen và thành quả một cách đàng hoàng mà không tự hạ thấp mình. Khi bạn đứng vững trong sự ghi nhận, bạn cũng truyền cảm hứng cho người khác.',
        reflection: 'Bạn đã sẵn sàng tự công nhận nỗ lực của chính mình đến mức nào?'
      },
      reversed: {
        keywords: ['Thiếu công nhận', 'Nghi ngờ bản thân', 'Tụt tự tin', 'Kỳ vọng hào quang'],
        summary: 'Bạn có thể đang thấy công sức bỏ ra chưa được đáp lại tương xứng, hoặc đang tự so sánh mình với người khác.',
        message: 'Giá trị của việc bạn làm không biến mất chỉ vì tiếng vỗ tay đến muộn. Hãy tách lòng tự trọng của mình khỏi số lượng lời khen bên ngoài.',
        reflection: 'Nếu không có ai chứng kiến lúc này, điều gì vẫn khiến bạn thấy việc mình làm có ý nghĩa?'
      }
    },
    {
      id: 'wands-07', number: 7, roman: 'VII', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Hỏa Tinh tại Sư Tử',
      nameEn: 'Seven of Wands', nameVi: 'Bảy Gậy', image: 'assets/cards/wands-07.jpg',
      archetype: 'Giữ vững lập trường trên vị trí cao',
      symbolism: 'Người đứng trên mô đất cao nắm chặt cây gậy đối diện sáu cây gậy khác đang dâng lên từ phía dưới.',
      upright: {
        keywords: ['Kiên định', 'Bảo vệ ranh giới', 'Lợi thế vị trí', 'Can đảm'],
        summary: 'Dù có nhiều áp lực dồn tới, bạn vẫn đang đứng ở vị thế có thể giữ vững giá trị của mình.',
        message: 'Không cần phải chiều lòng tất cả mọi phía. Chỉ cần bạn chắc chắn về điều mình đang bảo vệ, sự kiên quyết điềm tĩnh sẽ giữ bạn đứng vững.',
        reflection: 'Điều gì xứng đáng để bạn giữ vững lập trường ngay lúc này?'
      },
      reversed: {
        keywords: ['Quá tải phòng thủ', 'Mệt vì chống đỡ', 'Nhượng bộ', 'Nghi ngờ chính kiến'],
        summary: 'Cảm giác lúc nào cũng phải gồng mình tự vệ đang làm bạn kiệt sức.',
        message: 'Hãy phân biệt đâu là trận chiến thật sự cần giữ, và đâu là lúc có thể hạ gậy xuống để nghỉ ngơi hoặc tìm đồng minh.',
        reflection: 'Bạn có đang phòng thủ quá mức ở một nơi thực ra khá an toàn không?'
      }
    },
    {
      id: 'wands-08', number: 8, roman: 'VIII', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Thủy Tinh tại Nhân Mã',
      nameEn: 'Eight of Wands', nameVi: 'Tám Gậy', image: 'assets/cards/wands-08.jpg',
      archetype: 'Dòng chảy thông suốt & tin tức bay nhanh',
      symbolism: 'Tám cây gậy lao xéo cùng một hướng qua bầu trời quang đãng phía trên cánh đồng xanh và dòng sông êm.',
      upright: {
        keywords: ['Nhịp độ nhanh', 'Thông tin tới', 'Thông suốt', 'Chuyển động'],
        summary: 'Những nút thắt chậm chạp vừa qua đang mở ra, nhường chỗ cho dòng chảy nhanh và rõ ràng hơn.',
        message: 'Thời cơ đang chuyển động mượt mà. Hãy phản hồi gọn gàng, giữ mọi thứ đơn giản và nương theo đà tiến sẵn có.',
        reflection: 'Khi mọi thứ tăng tốc, bạn muốn ưu tiên nắm lấy tín hiệu nào trước tiên?'
      },
      reversed: {
        keywords: ['Trì trệ bất ngờ', 'Lệch thông tin', 'Hấp tấp', 'Chậm nhịp'],
        summary: 'Có chút nhiễu sóng hoặc chậm trễ nhỏ khiến mọi việc chưa khớp nhịp như mong muốn.',
        message: 'Vội vã gửi đi một quyết định khi đầu óc còn rối chỉ khiến phải sửa lại sau. Hãy kiểm tra kỹ lại thông tin và thở chậm lại một nhịp.',
        reflection: 'Việc gì cần được xác nhận lại rõ ràng trước khi bạn nhấn nút tiếp tục?'
      }
    },
    {
      id: 'wands-09', number: 9, roman: 'IX', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Mặt Trăng tại Nhân Mã',
      nameEn: 'Nine of Wands', nameVi: 'Chín Gậy', image: 'assets/cards/wands-09.jpg',
      archetype: 'Người gác thành bền bỉ ở chặng áp chót',
      symbolism: 'Người đàn ông đầu quấn băng trắng tựa vào cây gậy, phía sau là hàng tám cây gậy dựng thành rào chắn vững chắc.',
      upright: {
        keywords: ['Sức bền', 'Thận trọng', 'Gần đích', 'Kinh nghiệm từ vết xước'],
        summary: 'Bạn đã đi qua không ít va vấp nên giờ cẩn trọng hơn — nhưng nội lực của bạn vẫn còn rất dồi dào.',
        message: 'Chỉ còn một đoạn ngắn nữa thôi. Hãy tận dụng sự khôn ngoan từ những lần trước để giữ sức, đừng để nỗi cảnh giác khiến bạn kiệt quệ trước vạch đích.',
        reflection: 'Bài học từ những lần vấp trước đang giúp bạn vững vàng hơn thế nào hôm nay?'
      },
      reversed: {
        keywords: ['Kiệt sức', 'Cảnh giác quá mức', 'Muốn buông tay', 'Chưa chịu mở lòng'],
        summary: 'Những vết mệt tích tụ khiến bạn thấy bất kỳ động tĩnh nhỏ nào cũng là gánh nặng.',
        message: 'Bạn không phải một mình gánh cả bức tường thành mãi. Nếu cần nghỉ hoặc nhờ san sẻ ở chặng cuối, hãy cho phép mình hạ bớt giáp xuống.',
        reflection: 'Gánh nặng nào bạn có thể đặt xuống một chút ngay hôm nay?'
      }
    },
    {
      id: 'wands-10', number: 10, roman: 'X', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Thổ Tinh tại Nhân Mã',
      nameEn: 'Ten of Wands', nameVi: 'Mười Gậy', image: 'assets/cards/wands-10.jpg',
      archetype: 'Ôm trọn bó gậy nặng bước về phía mái nhà',
      symbolism: 'Người đàn ông cúi gập người ôm cả mười cây gậy che khuất tầm nhìn phía trước khi bước về thị trấn.',
      upright: {
        keywords: ['Gánh vác nhiều', 'Trách nhiệm nặng', 'Quá tải', 'Gần tới nơi'],
        summary: 'Bạn đang ôm quá nhiều việc cùng lúc vì muốn làm tròn trách nhiệm bằng mọi giá.',
        message: 'Khi bó gậy che khuất cả tầm nhìn, rất dễ mất niềm vui ngay cả khi sắp về tới đích. Hãy xem bó gậy nào không thực sự thuộc về bạn để đặt bớt xuống.',
        reflection: 'Trách nhiệm nào bạn đang tự nhận về mình mà hoàn toàn có thể chia sẻ hoặc buông bớt?'
      },
      reversed: {
        keywords: ['Bắt đầu buông gánh', 'Ủy thác', 'Kiệt lực', 'Sắp xếp lại'],
        summary: 'Đã đến lúc thừa nhận sức người có hạn và chọn lọc lại những gì thật sự quan trọng.',
        message: 'Đặt bớt gánh nặng không phải là vô trách nhiệm, mà là cách để bạn đi đường dài lành mạnh hơn. Hãy giữ lại việc cốt lõi nhất.',
        reflection: 'Bạn cảm thấy nhẹ đi phần nào nếu hôm nay cho phép mình nói "tôi không làm hết tất cả được"?'
      }
    },
    {
      id: 'wands-11', number: 11, roman: 'Page', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Đất của Lửa',
      nameEn: 'Page of Wands', nameVi: 'Thị Đồng Gậy', image: 'assets/cards/wands-11.jpg',
      archetype: 'Người đưa tin hào hứng trước chân trời mới',
      symbolism: 'Chàng trai trẻ mặc áo họa tiết kỳ nhông đứng giữa sa mạc, tò mò ngắm cây gậy đang nảy mầm trên tay.',
      upright: {
        keywords: ['Tò mò', 'Tin vui mới', 'Thử nghiệm', 'Nhiệt thành trẻ trung'],
        summary: 'Một luồng gió mới mang theo ý tưởng lạ hoặc lời rủ rê đầy hứng thú.',
        message: 'Hãy giữ ánh mắt học hỏi và sẵn sàng thử nghiệm mà không tự ép mình phải thành thạo ngay từ ngày đầu.',
        reflection: 'Điều mới mẻ nào bạn muốn chạm thử với tâm thế của một người mới bắt đầu?'
      },
      reversed: {
        keywords: ['Cả thèm chóng chán', 'Tin bị trễ', 'Thiếu định hướng', 'Chưa dám thử'],
        summary: 'Sự háo hức lúc đầu dễ nguội nhanh nếu thiếu một bước neo nhỏ hoặc kế hoạch rõ ràng.',
        message: 'Đừng vội trách mình thiếu kiên trì; hãy chọn một mầm ý tưởng duy nhất thật sự làm bạn rung động để chăm trước.',
        reflection: 'Điều gì đang làm bạn phân tâm khỏi điều mình thực sự muốn khám phá?'
      }
    },
    {
      id: 'wands-12', number: 12, roman: 'Knight', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Lửa của Lửa',
      nameEn: 'Knight of Wands', nameVi: 'Kỵ Sĩ Gậy', image: 'assets/cards/wands-12.jpg',
      archetype: 'Ngọn lửa phiêu lưu lao nhanh về phía trước',
      symbolism: 'Hiệp sĩ mặc giáp khoác áo vàng kỳ nhông cưỡi tuấn mã tung vó giữa vùng đất khô ráo đầy năng lượng.',
      upright: {
        keywords: ['Hành động dứt khoát', 'Phiêu lưu', 'Đam mê', 'Dám làm'],
        summary: 'Năng lượng bùng nổ, thôi thúc bạn bước ra khỏi sự chờ đợi và xông xáo hành động.',
        message: 'Sức nóng của bạn lúc này có thể phá tan sự trì trệ rất nhanh. Chỉ cần giữ một mắt nhìn đường phía trước để nhiệt huyết không biến thành vội vàng.',
        reflection: 'Nơi nào trong cuộc sống đang cần một cú hích can đảm từ bạn?'
      },
      reversed: {
        keywords: ['Nóng vội', 'Bốc đồng', 'Dễ đổi hướng', 'Cháy nhanh tàn sớm'],
        summary: 'Tốc độ cao nhưng thiếu điểm đáp khiến bạn dễ mệt hoặc làm dở chừng.',
        message: 'Chậm lại vài nhịp để kiểm tra xem động lực của bạn đang xuất phát từ đam mê thật sự hay chỉ là cảm giác bồn chồn muốn thay đổi ngay lập tức.',
        reflection: 'Điều gì giúp ngọn lửa nhiệt huyết của bạn cháy đều hơn thay vì bùng rồi tắt?'
      }
    },
    {
      id: 'wands-13', number: 13, roman: 'Queen', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Nước của Lửa',
      nameEn: 'Queen of Wands', nameVi: 'Hoàng Hậu Gậy', image: 'assets/cards/wands-13.jpg',
      archetype: 'Sức hút tự nhiên từ sự tự tin ấm áp',
      symbolism: 'Nữ hoàng ngồi trên ngai vàng sư tử, tay cầm hoa hướng dương, dưới chân là chú mèo đen biểu trưng cho trực giác.',
      upright: {
        keywords: ['Tự tin rạng rỡ', 'Sức hút', 'Độc lập', 'Ấm áp chân thành'],
        summary: 'Khi bạn tin vào bản sắc riêng của mình, sức lan tỏa đến tự nhiên mà không cần phô trương.',
        message: 'Hãy hiện diện trọn vẹn với nét cá tính vốn có. Sự hào phóng, lạc quan và bản lĩnh của bạn đang tạo ra bầu không khí rất dễ chịu cho những người xung quanh.',
        reflection: 'Khi nào bạn cảm thấy mình tỏa sáng tự nhiên và chân thật nhất?'
      },
      reversed: {
        keywords: ['Thu mình', 'Tự ti ngầm', 'Ghen tị nhẹ', 'Cạn sức hút'],
        summary: 'Ngọn lửa tự tin tạm thời dịu xuống do mệt mỏi hoặc do quá để tâm tới ánh nhìn bên ngoài.',
        message: 'Không cần phải gồng lên làm tâm điểm mọi lúc. Hãy quay về sưởi ấm thế giới bên trong mình trước, ánh sáng tự khắc trở lại.',
        reflection: 'Bạn đang so sánh mình với ai khiến niềm vui bên trong bị lu mờ?'
      }
    },
    {
      id: 'wands-14', number: 14, roman: 'King', arcana: 'minor', suit: 'wands',
      element: 'fire', astrology: 'Khí của Lửa',
      nameEn: 'King of Wands', nameVi: 'Quốc Vương Gậy', image: 'assets/cards/wands-14.jpg',
      archetype: 'Người dẫn đường có tầm nhìn & lòng quả cảm',
      symbolism: 'Vị vua áo choàng đỏ cam ngồi trên ngai khắc sư tử và kỳ nhông, tay giữ gậy nảy mầm vững chãi.',
      upright: {
        keywords: ['Tầm nhìn lớn', 'Dẫn dắt', 'Quyết đoán', 'Truyền cảm hứng'],
        summary: 'Năng lượng của người nhìn thấy bức tranh toàn cảnh và đủ dũng khí đứng mũi chịu sào.',
        message: 'Hãy dẫn dắt bằng tầm nhìn rõ ràng và lòng tin vào tập thể, thay vì ôm hết tiểu tiết. Sự hào sảng và nhất quán của bạn sẽ tạo điểm tựa cho mọi người.',
        reflection: 'Bạn sẵn sàng nhận vai trò dẫn dắt chính mình trong lĩnh vực nào?'
      },
      reversed: {
        keywords: ['Độc đoán nhẹ', 'Nóng tính', 'Áp đặt kỳ vọng', 'Mất kiên nhẫn'],
        summary: 'Áp lực phải thành công nhanh có thể khiến bạn trở nên khắt khe với mình hoặc với người xung quanh.',
        message: 'Lãnh đạo giỏi không phải người nói to nhất, mà là người giữ được cái đầu mát khi ngọn lửa đang cao. Hãy lắng nghe thêm một nhịp trước khi quyết định.',
        reflection: 'Ở đâu bạn cần thêm sự mềm dẻo để tầm nhìn của mình không trở thành áp lực?'
      }
    }
  ];

  app._MINOR_WANDS = MINOR_WANDS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MINOR_WANDS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
