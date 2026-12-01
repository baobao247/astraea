(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var MINOR_CUPS = [
    {
      id: 'cups-01', number: 1, roman: 'Ace', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Khởi nguồn nguyên tố Nước',
      nameEn: 'Ace of Cups', nameVi: 'Át Cốc', image: 'assets/cards/cups-01.jpg',
      archetype: 'Chiếc chén tràn đầy rung động tình cảm thuần khiết',
      symbolism: 'Bàn tay từ đám mây nâng chiếc cốc vàng với năm dòng nước đổ xuống hồ sen nở rộ dưới cánh chim bồ câu trắng.',
      upright: {
        keywords: ['Mở lòng', 'Yêu thương mới', 'Rung cảm sâu', 'An lành'],
        summary: 'Một dòng chảy cảm xúc trong trẻo đang chạm vào tim bạn — có thể là tình cảm, cảm hứng hoặc sự dịu lại sau nhiều ngày khô cứng.',
        message: 'Hãy mở lòng đón nhận sự tử tế và những rung động mới một cách tự nhiên. Khi trái tim mềm lại, mọi kết nối quanh bạn cũng trở nên ấm áp hơn.',
        reflection: 'Điều gì đang nhẹ nhàng gõ cửa trái tim bạn những ngày này?'
      },
      reversed: {
        keywords: ['Khép lòng', 'Cảm xúc bị nén', 'Tự bảo vệ', 'Vơi cạn'],
        summary: 'Chiếc cốc đang nghiêng hoặc được giữ kín vì bạn chưa cảm thấy đủ an toàn để trao ra.',
        message: 'Không có gì sai khi bạn cần bảo vệ trái tim mình sau những lần mỏi mệt. Nhưng hãy dành phần nước ngọt ngào đầu tiên để tự tưới mát cho chính mình.',
        reflection: 'Bạn đang giữ lại cảm xúc nào chưa dám cho phép mình thừa nhận?'
      }
    },
    {
      id: 'cups-02', number: 2, roman: 'II', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Kim Tinh tại Cự Giải',
      nameEn: 'Two of Cups', nameVi: 'Hai Cốc', image: 'assets/cards/cups-02.jpg',
      archetype: 'Sự gặp gỡ bình đẳng giữa hai tâm hồn',
      symbolism: 'Hai người đứng đối diện nhau trao cốc một cách tôn trọng, phía trên là biểu tượng quyền trượng đôi rắn hòa hợp.',
      upright: {
        keywords: ['Đồng điệu', 'Thấu hiểu', 'Kết nối đẹp', 'Hòa giải'],
        summary: 'Một mối quan hệ, cuộc đối thoại hoặc sự hợp tác đang có nền tảng tôn trọng và lắng nghe nhau.',
        message: 'Sự gắn kết bền lâu không đến từ việc cố gắng làm vừa lòng, mà từ hai người đứng ngang hàng và thật lòng nhìn thấy nhau.',
        reflection: 'Mối kết nối nào đang mang lại cho bạn cảm giác được lắng nghe và tôn trọng?'
      },
      reversed: {
        keywords: ['Lệch sóng', 'Ngại mở lời', 'Mất cân bằng cho-nhận', 'Hiểu lầm nhỏ'],
        summary: 'Giữa hai phía đang có một khoảng cách nhẹ do chưa nói đúng điều mình thực sự nghĩ.',
        message: 'Trước khi đòi hỏi sự thấu hiểu từ người khác, hãy thử hòa giải với phần cảm xúc đang gợn sóng bên trong bạn trước.',
        reflection: 'Có điều nhỏ nào bạn đang ngần ngại nói ra một cách nhẹ nhàng không?'
      }
    },
    {
      id: 'cups-03', number: 3, roman: 'III', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Thủy Tinh tại Cự Giải',
      nameEn: 'Three of Cups', nameVi: 'Ba Cốc', image: 'assets/cards/cups-03.jpg',
      archetype: 'Vòng tròn bạn bè & niềm vui sẻ chia',
      symbolism: 'Ba người phụ nữ nâng cao chiếc cốc giữa khu vườn đầy trái ngọt mùa thu.',
      upright: {
        keywords: ['Tình bạn', 'Chung vui', 'Cộng đồng nâng đỡ', 'Nhẹ nhõm'],
        summary: 'Niềm vui được nhân lên khi có những người hợp cạ để cười cùng, chia sẻ câu chuyện đời thường.',
        message: 'Đừng tự nhốt mình trong suy nghĩ quá lâu. Một buổi gặp gỡ ấm áp hoặc vài tin nhắn hỏi thăm chân thành sẽ kéo tinh thần bạn lên rất nhiều.',
        reflection: 'Ai là người bạn cảm thấy dễ thở và được là chính mình nhất khi ở cạnh?'
      },
      reversed: {
        keywords: ['Quá tải xã giao', 'Lạc nhịp đám đông', 'Tin đồn nhỏ', 'Cần không gian riêng'],
        summary: 'Bạn có thể đang thấy hơi mệt với những cuộc vui ồn ào hoặc cảm giác chưa thật hòa nhập.',
        message: 'Không cần có mặt ở mọi cuộc hẹn để giữ kết nối. Chọn chất lượng thay vì số lượng sẽ giúp bạn giữ lại năng lượng tinh khiết hơn.',
        reflection: 'Bạn đang tham gia vì niềm vui thật sự hay chỉ vì ngại từ chối?'
      }
    },
    {
      id: 'cups-04', number: 4, roman: 'IV', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Mặt Trăng tại Cự Giải',
      nameEn: 'Four of Cups', nameVi: 'Bốn Cốc', image: 'assets/cards/cups-04.jpg',
      archetype: 'Chán chường lặng lẽ & chiếc cốc thứ tư bị bỏ lỡ',
      symbolism: 'Người trẻ ngồi khoanh tay dưới gốc cây nhìn chằm chằm ba chiếc cốc trước mặt mà không thấy bàn tay đang đưa chiếc cốc thứ tư.',
      upright: {
        keywords: ['Chán nản nhẹ', 'Thờ ơ', 'Quá quen thuộc', 'Bỏ lỡ cơ hội nhỏ'],
        summary: 'Tâm trạng hơi bão hòa khiến ngay cả những lời đề nghị tốt lành trước mắt cũng khó làm bạn rung động.',
        message: 'Sự lặng xuống này đôi khi là tín hiệu bạn cần thay đổi góc nhìn, chứ không phải vì cuộc sống chẳng còn gì thú vị. Thử ngẩng đầu nhìn chiếc cốc mới đang được đưa tới xem.',
        reflection: 'Có điều tốt đẹp nào quanh bạn đang bị xem là hiển nhiên hoặc bị ngó lơ không?'
      },
      reversed: {
        keywords: ['Tỉnh khỏi uể oải', 'Bắt đầu quan tâm lại', 'Mở mắt đón mới', 'Chuyển tâm trạng'],
        summary: 'Cảm giác trì trệ đang tan dần, nhường chỗ cho sự tò mò và sẵn lòng tham gia trở lại.',
        message: 'Chỉ cần một bước nhỏ bước ra khỏi thói quen cũ, bạn sẽ nhận ra vẫn còn nhiều điều đáng để mỉm cười.',
        reflection: 'Điều nhỏ bé nào hôm nay đủ sức kéo bạn ra khỏi cảm giác nhàm chán?'
      }
    },
    {
      id: 'cups-05', number: 5, roman: 'V', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Hỏa Tinh tại Bọ Cạp',
      nameEn: 'Five of Cups', nameVi: 'Năm Cốc', image: 'assets/cards/cups-05.jpg',
      archetype: 'Nỗi tiếc nuối bên ba chiếc cốc đổ — và hai chiếc vẫn đứng sau lưng',
      symbolism: 'Người mặc áo choàng đen cúi đầu nhìn ba chiếc cốc đổ trên đất, phía sau vẫn còn hai chiếc cốc đứng nguyên và cây cầu dẫn về nhà.',
      upright: {
        keywords: ['Tiếc nuối', 'Buồn bã', 'Chấp nhận mất mát', 'Nhìn lại phần còn lại'],
        summary: 'Một chuyện không như ý đang chiếm nhiều tâm trí khiến bạn tạm thời khó nhìn thấy những điều tốt đẹp vẫn còn ở lại.',
        message: 'Hãy cho phép mình buồn đúng mực vì điều đã đổ vỡ — đừng ép bản thân phải vui giả tạo. Rồi khi sẵn sàng, hãy xoay lưng lại một chút để thấy hai chiếc cốc vẫn còn nguyên vẹn sau lưng bạn.',
        reflection: 'Sau điều vừa tiếc nuối, điều quý giá nào vẫn đang ở lại bên bạn?'
      },
      reversed: {
        keywords: ['Nguôi ngoai', 'Xoay người nhìn tiếp', 'Tha thứ', 'Hồi phục'],
        summary: 'Nỗi buồn đang dần dịu xuống và bạn bắt đầu thấy lối qua cầu sang chặng mới.',
        message: 'Quá khứ không thể rót lại vào cốc cũ, nhưng bạn đã đủ nhẹ lòng để bước qua cây cầu phía trước.',
        reflection: 'Bạn đang sẵn sàng để nỗi tiếc nuối nào khép lại một cách êm ái?'
      }
    },
    {
      id: 'cups-06', number: 6, roman: 'VI', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Mặt Trời tại Bọ Cạp',
      nameEn: 'Six of Cups', nameVi: 'Sáu Cốc', image: 'assets/cards/cups-06.jpg',
      archetype: 'Hơi ấm ký ức & sự chân thành không tính toán',
      symbolism: 'Đứa trẻ trao cho bạn mình chiếc cốc cắm bông hoa trắng tinh khôi giữa khu vườn cổ yên bình.',
      upright: {
        keywords: ['Hoài niệm dịu dàng', 'Chân thành', 'Gặp lại người cũ', 'Đứa trẻ bên trong'],
        summary: 'Một ký ức đẹp, người quen cũ hoặc cảm giác an toàn hồn nhiên đang ghé thăm tâm trí bạn.',
        message: 'Những điều làm bạn thấy bình yên thuở nhỏ vẫn là kim chỉ nam đáng tin cậy hôm nay. Hãy đối xử với bản thân bằng sự đơn giản và tử tế không vụ lợi.',
        reflection: 'Kỷ niệm hay niềm vui thuần khiết nào khiến lòng bạn thấy ấm lại khi nhớ tới?'
      },
      reversed: {
        keywords: ['Mắc kẹt quá khứ', 'Lý tưởng hóa ngày xưa', 'Bước vào hiện tại', 'Trưởng thành'],
        summary: 'Hoài niệm chỉ đẹp khi nó sưởi ấm hiện tại, chứ không phải khiến bạn sợ trưởng thành hay ngại bước tiếp.',
        message: 'Hãy giữ lại phần dịu dàng của quá khứ làm hành trang, rồi mở cửa bước ra sống trọn vẹn trong ngày hôm nay.',
        reflection: 'Bạn đang giữ hình ảnh quá khứ nào khiến hiện tại khó được công bằng?'
      }
    },
    {
      id: 'cups-07', number: 7, roman: 'VII', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Kim Tinh tại Bọ Cạp',
      nameEn: 'Seven of Cups', nameVi: 'Bảy Cốc', image: 'assets/cards/cups-07.jpg',
      archetype: 'Bảy chiếc cốc trên mây — nhiều viễn cảnh mời gọi',
      symbolism: 'Bóng người đứng nhìn bảy chiếc cốc trôi trên đám mây, mỗi cốc chứa một biểu tượng từ châu báu đến rắn và bóng ma.',
      upright: {
        keywords: ['Nhiều lựa chọn', 'Mơ mộng', 'Cần tỉnh táo', 'Định hình ưu tiên'],
        summary: 'Có quá nhiều khả năng, lời hứa hoặc ý tưởng bay lơ lửng khiến bạn vừa hào hứng vừa dễ phân tâm.',
        message: 'Mơ lớn là điều đẹp, nhưng không phải chiếc cốc nào trên mây cũng chạm tay vào được. Hãy chọn một điều thực tế nhất để đưa từ đám mây xuống mặt đất.',
        reflection: 'Giữa nhiều khả năng hiện tại, đâu là lựa chọn bạn sẵn sàng gắn bó lâu dài nhất?'
      },
      reversed: {
        keywords: ['Tỉnh mộng', 'Thu gọn lựa chọn', 'Rõ ràng hơn', 'Chạm đất'],
        summary: 'Lớp sương ảo ảnh đang tan đi, giúp bạn phân biệt đâu là mong muốn thật và đâu là điều chỉ lấp lánh bề ngoài.',
        message: 'Bớt đi vài lựa chọn không phải là mất cơ hội, mà là có đủ rõ ràng để đi tới cùng với điều quan trọng.',
        reflection: 'Ảo ảnh nào vừa tan đi giúp bạn nhìn thẳng vào điều mình thực sự cần?'
      }
    },
    {
      id: 'cups-08', number: 8, roman: 'VIII', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Thổ Tinh tại Song Ngư',
      nameEn: 'Eight of Cups', nameVi: 'Tám Cốc', image: 'assets/cards/cups-08.jpg',
      archetype: 'Lặng lẽ rời bỏ tám chiếc cốc đã xếp ngay ngắn để tìm ý nghĩa sâu hơn',
      symbolism: 'Người mặc áo đỏ chống gậy bước lên triền núi dưới ánh trăng khuyết, bỏ lại hàng tám chiếc cốc phía sau.',
      upright: {
        keywords: ['Rời đi êm ái', 'Tìm chiều sâu mới', 'Không còn hợp nữa', 'Can đảm'],
        summary: 'Mọi thứ bên ngoài có vẻ vẫn ổn, nhưng sâu bên trong bạn cảm nhận đã đến lúc bước tiếp tìm điều có ý nghĩa hơn.',
        message: 'Rời đi không phải vì thất bại hay ghét bỏ, mà vì tâm hồn bạn đã lớn hơn chiếc khung cũ. Bước chân dưới ánh trăng có thể cô đơn lúc đầu nhưng rất chân thật.',
        reflection: 'Điều gì tuy vẫn quen thuộc nhưng không còn làm trái tim bạn thực sự rung động nữa?'
      },
      reversed: {
        keywords: ['Lưỡng lự bước đi', 'Quay lại nhìn', 'Sợ khoảng trống', 'Chưa dứt hẳn'],
        summary: 'Một phần trong bạn biết cần thay đổi, phần khác lại sợ cảm giác trống trải khi rời vùng quen.',
        message: 'Đừng ép mình quyết định trong hoảng loạn. Hãy thành thật xem bạn ở lại vì vẫn còn điều đáng quý, hay chỉ vì ngại bắt đầu lại.',
        reflection: 'Nỗi sợ nào đang kéo áo bạn lại khi lòng đã muốn bước qua ngọn đồi bên kia?'
      }
    },
    {
      id: 'cups-09', number: 9, roman: 'IX', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Mộc Tinh tại Song Ngư',
      nameEn: 'Nine of Cups', nameVi: 'Chín Cốc', image: 'assets/cards/cups-09.jpg',
      archetype: 'Cảm giác hài lòng đủ đầy & nụ cười biết ơn',
      symbolism: 'Người đàn ông ngồi ung dung khoanh tay, phía sau là chín chiếc cốc vàng xếp thành vòng cung vững chãi.',
      upright: {
        keywords: ['Thỏa nguyện', 'Biết ơn', 'Thoải mái', 'Ước muốn thành hình'],
        summary: 'Một giai đoạn dễ chịu khi nhiều điều bạn mong cầu dần ổn định và mang lại cảm giác đủ đầy.',
        message: 'Hạnh phúc lúc này nằm ở sự trân trọng những gì đã có trong tay. Hãy tận hưởng niềm vui này một cách rộng rãi và chân thành.',
        reflection: 'Điều gì trong hiện tại khiến bạn thấy "như vậy là đủ và đáng quý rồi"?'
      },
      reversed: {
        keywords: ['Vẫn thấy thiếu', 'Tìm thỏa mãn bề ngoài', 'Chưa chạm lõi vui', 'Kiêu hãnh nhẹ'],
        summary: 'Mọi thứ nhìn bên ngoài khá ổn nhưng bên trong vẫn có một khoảng hụt nhỏ chưa được lấp đầy.',
        message: 'Đôi khi ta đạt đúng điều mình từng xin nhưng lại nhận ra thứ mình thực sự cần là bình yên nội tâm chứ không phải hình thức bên ngoài.',
        reflection: 'Điều gì khiến bạn vui được lâu hơn là chỉ thỏa mãn trong chốc lát?'
      }
    },
    {
      id: 'cups-10', number: 10, roman: 'X', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Hỏa Tinh tại Song Ngư',
      nameEn: 'Ten of Cups', nameVi: 'Mười Cốc', image: 'assets/cards/cups-10.jpg',
      archetype: 'Cầu vồng mười chiếc cốc & sự bình an có bến đỗ',
      symbolism: 'Gia đình đứng ngắm cầu vồng rực rỡ mang mười chiếc cốc trên bầu trời phía trên mái ấm và dòng sông êm.',
      upright: {
        keywords: ['Hòa hợp lâu dài', 'Bình yên mái ấm', 'Hạnh phúc tinh thần', 'Gắn bó'],
        summary: 'Năng lượng của sự êm ấm, nơi bạn có thể hạ vai xuống và cảm thấy thuộc về.',
        message: 'Bình yên lớn nhất thường đến từ những điều rất đời: một bữa cơm lành, một lời hỏi thăm ấm và cảm giác được yêu thương đúng như con người thật của bạn.',
        reflection: 'Bạn hình dung thế nào về một "mái ấm" khiến tâm hồn mình muốn quay về?'
      },
      reversed: {
        keywords: ['Xáo trộn nhỏ trong nhà', 'Kỳ vọng hoàn hảo', 'Lệch nhịp giá trị', 'Cần đối thoại'],
        summary: 'Có một vài gợn sóng giữa kỳ vọng lý tưởng và thực tế đời sống chung.',
        message: 'Không có mái ấm nào không có ngày mưa gió. Đừng giữ hình ảnh hoàn hảo đến mức ngại nói thật về những điều nhỏ đang làm hai bên mỏi mệt.',
        reflection: 'Điều giản dị nào có thể giúp không khí quanh bạn và người thân dịu lại hôm nay?'
      }
    },
    {
      id: 'cups-11', number: 11, roman: 'Page', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Đất của Nước',
      nameEn: 'Page of Cups', nameVi: 'Thị Đồng Cốc', image: 'assets/cards/cups-11.jpg',
      archetype: 'Chú cá bất ngờ ngó đầu từ chiếc cốc sáng tạo',
      symbolism: 'Chàng trai mặc áo hoa sen đứng bên bờ biển dịu dàng ngắm chú cá nhỏ thò đầu ra từ chiếc cốc vàng.',
      upright: {
        keywords: ['Nhạy cảm dễ thương', 'Cảm hứng nghệ thuật', 'Tin nhắn dịu dàng', 'Trực giác'],
        summary: 'Một bất ngờ nhỏ mang tính cảm xúc, sáng tạo hoặc một lời hỏi thăm khiến lòng mềm lại.',
        message: 'Hãy giữ nét ngây thơ tinh tế để lắng nghe những ý tưởng tưởng chừng vu vơ — chính chúng đôi khi mở ra hướng cảm xúc rất mới.',
        reflection: 'Gần đây tâm hồn bạn đang muốn viết, vẽ, nghe hay bộc lộ điều gì?'
      },
      reversed: {
        keywords: ['Dễ tủi thân', 'Né tránh cảm xúc', 'Sáng tạo bị chặn', 'Mơ mộng quá đà'],
        summary: 'Sự nhạy cảm dễ biến thành nỗi tự ti hoặc phản ứng khép mình khi gặp lời góp ý.',
        message: 'Hãy ôm lấy sự mong manh của mình như một nét dịu dàng chứ không phải điểm yếu. Cho cảm xúc một lối ra lành mạnh thay vì giữ chặt trong bụng.',
        reflection: 'Bạn đang cần tự an ủi mình điều gì mà trước giờ vẫn đợi người khác nói?'
      }
    },
    {
      id: 'cups-12', number: 12, roman: 'Knight', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Lửa của Nước',
      nameEn: 'Knight of Cups', nameVi: 'Kỵ Sĩ Cốc', image: 'assets/cards/cups-12.jpg',
      archetype: 'Người mang lời mời lãng mạn & lý tưởng trái tim',
      symbolism: 'Hiệp sĩ cưỡi ngựa trắng chậm rãi tiến bên dòng suối hiền hòa, tay nâng chiếc cốc như một lời mời chân thành.',
      upright: {
        keywords: ['Lãng mạn', 'Lời mời đẹp', 'Dịu dàng', 'Đi theo lý tưởng'],
        summary: 'Nhịp điệu chậm rãi, tinh tế và giàu chất thơ trong cách bạn tiếp cận vấn đề hoặc con người.',
        message: 'Đừng ngại thể hiện sự quan tâm bằng một cử chỉ chân thành. Khi bạn bước đi theo điều trái tim tin tưởng với thái độ ôn hòa, sức thuyết phục rất tự nhiên.',
        reflection: 'Bạn muốn gửi đi lời mời hay sự tử tế nào từ trái tim trong tuần này?'
      },
      reversed: {
        keywords: ['Thiếu thực tế', 'Thay đổi thất thường', 'Hứa nhiều hơn làm', 'Ảo mộng'],
        summary: 'Cảm xúc có thể đang bay cao hơn nền tảng thực tế, dễ dẫn đến hụt hẫng.',
        message: 'Chất thơ giúp đời đẹp hơn, nhưng vẫn cần đôi chân chạm đất. Hãy kiểm chứng bằng hành động nhỏ thay vì chỉ tin vào lời hứa đẹp.',
        reflection: 'Cảm xúc nào đang cần thêm một chút thực tế để không làm bạn thất vọng?'
      }
    },
    {
      id: 'cups-13', number: 13, roman: 'Queen', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Nước của Nước',
      nameEn: 'Queen of Cups', nameVi: 'Hoàng Hậu Cốc', image: 'assets/cards/cups-13.jpg',
      archetype: 'Trái tim sâu lắng biết lắng nghe mà không đánh mất mình',
      symbolism: 'Nữ hoàng ngồi trên ngai đá sát mép biển, hai tay nâng chiếc cốc có nắp đậy kín như báu vật nội tâm.',
      upright: {
        keywords: ['Thấu cảm sâu', 'Trực giác mạnh', 'Dịu hiền', 'Chữa lành'],
        summary: 'Khả năng cảm nhận tinh tế bầu không khí và lắng nghe người khác bằng sự ấm áp không phán xét.',
        message: 'Sự nhạy cảm của bạn là một món quà quý. Chỉ cần nhớ giữ chiếc nắp cốc cảm xúc cho riêng mình để không hút hết nỗi buồn của cả thế giới vào lòng.',
        reflection: 'Làm sao để bạn vừa thấu cảm người khác vừa giữ được mặt hồ yên của riêng mình?'
      },
      reversed: {
        keywords: ['Thấm mệt cảm xúc', 'Quá nhạy cảm', 'Lệ thuộc tâm trạng', 'Quên chăm mình'],
        summary: 'Bạn có thể đang gánh hộ cảm xúc của quá nhiều người nên thấy lòng chông chênh.',
        message: 'Hãy rút về bờ một chút để phân biệt đâu là nỗi buồn của bạn, đâu là nỗi buồn bạn đang ôm giùm người khác.',
        reflection: 'Lúc này bạn cần khoảng không gian yên tĩnh nào để mặt nước tâm trí lắng xuống?'
      }
    },
    {
      id: 'cups-14', number: 14, roman: 'King', arcana: 'minor', suit: 'cups',
      element: 'water', astrology: 'Khí của Nước',
      nameEn: 'King of Cups', nameVi: 'Quốc Vương Cốc', image: 'assets/cards/cups-14.jpg',
      archetype: 'Điềm tĩnh ngồi trên ngai đá giữa đại dương có sóng',
      symbolism: 'Vị vua ngồi vững trên khối đá giữa biển động với con tàu và chú cá nhảy lên phía sau, tay cầm cốc và quyền trượng.',
      upright: {
        keywords: ['Trưởng thành cảm xúc', 'Điềm đạm', 'Bao dung', 'Cân bằng giữa bão'],
        summary: 'Sóng bên ngoài có thể vẫn vỗ, nhưng nội tâm đủ chín chắn để không bị cuốn trôi.',
        message: 'Sự trưởng thành không phải là hết cảm xúc, mà là biết ôm lấy cảm xúc trong sự điềm tĩnh và đưa ra quyết định tử tế.',
        reflection: 'Bạn có thể giữ sự bình thản ở tình huống nào thay vì phản ứng ngay lập tức?'
      },
      reversed: {
        keywords: ['Nén cảm xúc quá sâu', 'Tâm trạng ngầm', 'Khó đoán', 'Chao đảo bên trong'],
        summary: 'Vẻ ngoài bình thản có thể đang che giấu những cơn sóng ngầm chưa được giải tỏa.',
        message: 'Kiềm chế quá lâu chỉ làm áp lực dâng cao. Tìm một người tin cậy hoặc một trang giấy để giải phóng cảm xúc một cách an toàn.',
        reflection: 'Điều gì bên dưới bề mặt bình tĩnh của bạn đang cần được thừa nhận?'
      }
    }
  ];

  app._MINOR_CUPS = MINOR_CUPS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MINOR_CUPS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
