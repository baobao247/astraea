(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var MINOR_SWORDS = [
    {
      id: 'swords-01', number: 1, roman: 'Ace', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Khởi nguồn nguyên tố Khí',
      nameEn: 'Ace of Swords', nameVi: 'Át Kiếm', image: 'assets/cards/swords-01.jpg',
      archetype: 'Lưỡi kiếm sáng rõ cắt qua màn sương mù',
      symbolism: 'Bàn tay từ đám mây giơ cao thanh kiếm xuyên qua chiếc vương miện mang nhành ô liu hòa bình và lá cọ chiến thắng.',
      upright: {
        keywords: ['Minh triết', 'Sáng tỏ', 'Quyết đoán', 'Sự thật'],
        summary: 'Một khoảnh khắc đầu óc sáng suốt bất ngờ giúp bạn cắt gọn sự rối rắm và nhìn thẳng vào cốt lõi.',
        message: 'Sự thật không cần phải cay nghiệt; nó chỉ cần rõ ràng. Đây là lúc nói điều cần nói bằng lý trí tỉnh táo và lòng ngay thẳng.',
        reflection: 'Khi gạt bớt suy đoán sang một bên, sự thật giản dị nhất hiện ra trước mắt bạn là gì?'
      },
      reversed: {
        keywords: ['Rối suy nghĩ', 'Chưa thông suốt', 'Lời nói sắc quá mức', 'Mù mờ'],
        summary: 'Tâm trí đang bị phủ bởi quá nhiều giả thuyết hoặc cảm xúc chưa lắng để nhìn rõ vấn đề.',
        message: 'Đừng vội cắt đứt hay đưa ra tuyên bố cuối cùng khi đầu óc còn nóng hoặc nhiễu thông tin. Chờ sương tan thêm một chút đã.',
        reflection: 'Bạn đang cần làm rõ điều gì trong suy nghĩ trước khi nói hoặc quyết định?'
      }
    },
    {
      id: 'swords-02', number: 2, roman: 'II', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Mặt Trăng tại Thiên Bình',
      nameEn: 'Two of Swords', nameVi: 'Hai Kiếm', image: 'assets/cards/swords-02.jpg',
      archetype: 'Ngồi yên bịt mắt giữ cân bằng giữa hai thanh kiếm',
      symbolism: 'Người phụ nữ mặc áo trắng ngồi quay lưng ra mặt biển đêm có sóng nhỏ dưới ánh trăng khuyết, hai tay bắt chéo hai thanh kiếm.',
      upright: {
        keywords: ['Bế tắc nhẹ', 'Giữ thế cân bằng', 'Chưa muốn chọn', 'Đình chiến nội tâm'],
        summary: 'Bạn đang tạm đóng mắt trước một lựa chọn khó để giữ cho mặt hồ bên trong không dậy sóng.',
        message: 'Tạm hoãn quyết định để lấy lại bình tĩnh là điều dễ hiểu, nhưng giữ thế giằng co quá lâu cũng làm mỏi tay. Dần dần hãy mở băng bịt mắt để nhìn hai lựa chọn rõ hơn.',
        reflection: 'Bạn đang né nhìn vào điều gì vì sợ rằng khi nhìn rõ rồi sẽ phải chọn?'
      },
      reversed: {
        keywords: ['Tháo băng bịt mắt', 'Quá tải thông tin', 'Phá thế giằng co', 'Nghiêng cán cân'],
        summary: 'Trạng thái đứng yên đã chạm giới hạn; sự thật hoặc cảm xúc đang buộc lựa chọn phải nghiêng về một phía.',
        message: 'Căng thẳng ban đầu khi phải chọn sẽ nhanh chóng qua đi khi bạn bắt đầu hành động rõ ràng. Hãy chọn hướng ít làm bạn áy náy với lương tâm nhất.',
        reflection: 'Thế giằng co nào đã đến lúc cần được giải tỏa?'
      }
    },
    {
      id: 'swords-03', number: 3, roman: 'III', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Thổ Tinh tại Thiên Bình',
      nameEn: 'Three of Swords', nameVi: 'Ba Kiếm', image: 'assets/cards/swords-03.jpg',
      archetype: 'Cơn mưa rửa trôi ảo tưởng dù làm tim nhói nhẹ',
      symbolism: 'Trái tim đỏ bị ba thanh kiếm xuyên qua giữa bầu trời xám có những hạt mưa rơi thẳng đứng.',
      upright: {
        keywords: ['Tổn thương thật', 'Nhói lòng', 'Sự thật phũ phàng', 'Giải tỏa qua nước mắt'],
        summary: 'Một sự thật khó nghe, lời từ chối hoặc nỗi buồn cần được thừa nhận thay vì giấu dưới lớp cười gượng.',
        message: 'Mưa rơi là để không khí sau đó trong lành lại. Khi bạn dám thừa nhận chỗ đang đau, vết thương mới bắt đầu lành đúng cách thay vì âm ỉ mãi.',
        reflection: 'Nỗi buồn nào cần được bạn dịu dàng gọi tên thay vì cố tỏ ra không sao?'
      },
      reversed: {
        keywords: ['Đang lành lại', 'Tha thứ', 'Rút kiếm ra', 'Bớt tự trách'],
        summary: 'Cơn mưa đang ngớt dần; bạn bắt đầu bước ra khỏi giai đoạn đau nhói nhất.',
        message: 'Đừng dùng lại những suy nghĩ cũ để tự cứa vào vết thương đang kéo da non. Hãy cho lòng mình thời gian hồi phục tử tế.',
        reflection: 'Bạn nhận ra mình đã nhẹ lòng hơn ở điểm nào so với thời gian trước?'
      }
    },
    {
      id: 'swords-04', number: 4, roman: 'IV', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Mộc Tinh tại Thiên Bình',
      nameEn: 'Four of Swords', nameVi: 'Bốn Kiếm', image: 'assets/cards/swords-04.jpg',
      archetype: 'Khoảng nghỉ tĩnh lặng trong thánh đường tâm trí',
      symbolism: 'Bức tượng hiệp sĩ nằm nghỉ thanh thản dưới ô cửa kính màu ấm áp, ba thanh kiếm treo trên tường và một thanh đặt yên dưới chân.',
      upright: {
        keywords: ['Nghỉ ngơi', 'Hồi sức', 'Tĩnh tâm', 'Tạm ngắt kết nối'],
        summary: 'Tâm trí và cơ thể đều cần một khoảng lặng thực sự để hạ nhiệt sau những suy nghĩ dồn dập.',
        message: 'Nghỉ ngơi không phải là lười biếng, mà là bảo dưỡng phần sắc bén của trí óc. Tắt bớt tiếng ồn tin tức, ngủ sâu hơn và để mọi việc chờ đến ngày mai.',
        reflection: 'Hình thức nghỉ ngơi yên tĩnh nào sẽ thực sự trả lại sự trong trẻo cho đầu óc bạn?'
      },
      reversed: {
        keywords: ['Mệt nhưng không chịu nghỉ', 'Quay lại nhịp sống', 'Bồn chồn', 'Kiệt sức thầm'],
        summary: 'Bạn có thể vừa nghỉ chưa đủ sâu đã vội bật dậy, hoặc đầu óc vẫn chạy suốt ngay cả khi nằm xuống.',
        message: 'Nếu cơ thể phát tín hiệu mỏi, đừng cố chạy nốt trên bình xăng cạn. Còn nếu đã nghỉ đủ lâu, hãy bước trở lại từng bước nhẹ.',
        reflection: 'Điều gì vẫn cứ xoay vòng trong đầu bạn ngay cả vào lúc lẽ ra phải được nghỉ?'
      }
    },
    {
      id: 'swords-05', number: 5, roman: 'V', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Kim Tinh tại Bảo Bình',
      nameEn: 'Five of Swords', nameVi: 'Năm Kiếm', image: 'assets/cards/swords-05.jpg',
      archetype: 'Chiến thắng trống rỗng khi cả hai phía đều mệt',
      symbolism: 'Một người đứng gom các thanh kiếm dưới bầu trời lởm chởm mây, phía xa hai người kia lặng lẽ quay lưng bước đi.',
      upright: {
        keywords: ['Thắng-thua vô ích', 'Cái tôi', 'Xung đột ngôn từ', 'Chọn trận đánh'],
        summary: 'Một cuộc tranh cãi có thể giúp bạn giành phần đúng trên lý lẽ, nhưng lại làm sứt mẻ sự bình yên.',
        message: 'Hãy tự hỏi: thắng cuộc tranh luận này có mang lại điều mình thật sự cần không, hay chỉ để lại sự xa cách? Đôi khi buông kiếm trước lại là người trưởng thành hơn.',
        reflection: 'Bạn có đang cố chứng minh mình đúng ở nơi điều quan trọng hơn là giữ hòa khí hoặc giữ sức?'
      },
      reversed: {
        keywords: ['Hạ vũ khí', 'Muốn làm hòa', 'Rời cuộc cãi vã', 'Hàn gắn'],
        summary: 'Căng thẳng đã đạt đỉnh và cả hai phía đều cảm thấy đã đến lúc dừng lại.',
        message: 'Bước ra khỏi một cuộc đối đầu không mang lại giá trị là quyết định sáng suốt. Mở lời hòa giải hoặc nhẹ nhàng đóng lại mâu thuẫn sẽ trả lại sự nhẹ nhõm.',
        reflection: 'Chuyện cũ nào bạn sẵn sàng thôi không nhắc lại để cả hai cùng bước tiếp?'
      }
    },
    {
      id: 'swords-06', number: 6, roman: 'VI', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Thủy Tinh tại Bảo Bình',
      nameEn: 'Six of Swords', nameVi: 'Sáu Kiếm', image: 'assets/cards/swords-06.jpg',
      archetype: 'Con thuyền lặng lẽ rời vùng nước động sang bờ bình yên hơn',
      symbolism: 'Người lái đò chèo thuyền chở hai mẹ con qua mặt nước chuyển từ gợn sóng bên phải sang phẳng lặng bên trái.',
      upright: {
        keywords: ['Chuyển tiếp êm', 'Rời vùng sóng gió', 'Hồi phục dần', 'Hướng mới'],
        summary: 'Bạn đang dần rời xa một giai đoạn rối ren để tiến về phía bờ nước lặng hơn.',
        message: 'Chuyến đò không nhất thiết phải rộn ràng; có thể lòng vẫn còn chút bùi ngùi với bờ cũ, nhưng hướng đi hiện tại đang đưa bạn về nơi an toàn và sáng rõ hơn.',
        reflection: 'Vùng nước động nào bạn đang từng bước rời lại phía sau?'
      },
      reversed: {
        keywords: ['Chuyến đi chậm lại', 'Chưa rời hẳn chuyện cũ', 'Ngần ngại chuyển mình', 'Hành lý nặng'],
        summary: 'Bạn muốn sang bờ mới nhưng vẫn mang theo quá nhiều kỷ niệm hoặc thói quen nặng trĩu lên thuyền.',
        message: 'Không thể chèo thuyền nhẹ nếu cứ ngoái đầu giữ mãi neo cũ. Bỏ lại bớt những suy nghĩ làm mình mệt để thuyền dễ lướt hơn.',
        reflection: 'Gánh suy nghĩ nào đang làm hành trình bước tiếp của bạn chậm lại?'
      }
    },
    {
      id: 'swords-07', number: 7, roman: 'VII', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Mặt Trăng tại Bảo Bình',
      nameEn: 'Seven of Swords', nameVi: 'Bảy Kiếm', image: 'assets/cards/swords-07.jpg',
      archetype: 'Bước đi lặng lẽ & sự khéo léo cần đi cùng trung thực',
      symbolism: 'Người đàn ông nhón chân ôm năm thanh kiếm bước ra khỏi trại lính, ngoái nhìn lại hai thanh còn cắm dưới đất.',
      upright: {
        keywords: ['Chiến lược khéo', 'Làm việc riêng', 'Cảnh giác', 'Thành thật với mình'],
        summary: 'Tình huống cần sự khôn khéo, kín đáo hoặc tự lực — nhưng cũng nhắc bạn kiểm tra xem có điều gì đang bị né tránh.',
        message: 'Khôn ngoan khác với lắt léo. Nếu bạn cần giữ kín kế hoạch để bảo vệ ý tưởng hay ranh giới, hãy giữ; nhưng đừng tự lừa dối cảm xúc thật của chính mình.',
        reflection: 'Bạn đang đi đường vòng ở đâu vì ngại nói thẳng hoặc ngại đối diện?'
      },
      reversed: {
        keywords: ['Thú nhận', 'Phơi bày sự thật', 'Thay đổi chiến thuật', 'Nhẹ lòng vì thẳng thắn'],
        summary: 'Những gì giấu kín hoặc cách đi đường vòng không còn hiệu quả nữa.',
        message: 'Đặt bài ngửa lên bàn đôi khi hơi ngại lúc đầu, nhưng nó giải phóng bạn khỏi áp lực phải giữ kẽ mãi.',
        reflection: 'Điều gì nếu được nói thật một lần sẽ khiến bạn đỡ phải suy tính nhiều nhất?'
      }
    },
    {
      id: 'swords-08', number: 8, roman: 'VIII', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Mộc Tinh tại Song Tử',
      nameEn: 'Eight of Swords', nameVi: 'Tám Kiếm', image: 'assets/cards/swords-08.jpg',
      archetype: 'Hàng rào kiếm không khóa — lối ra nằm ngay dưới chân',
      symbolism: 'Người phụ nữ bịt mắt bị quấn vải đứng giữa vòng tám thanh kiếm cắm lỏng lẻo trên vũng nước nông, phía xa là tòa lâu đài.',
      upright: {
        keywords: ['Tự giới hạn', 'Cảm giác mắc kẹt', 'Suy nghĩ bi quan', 'Lối ra có sẵn'],
        summary: 'Cảm giác bị trói buộc lúc này phần nhiều đến từ nỗi sợ trong suy nghĩ hơn là bức tường không thể vượt ngoài đời.',
        message: 'Để ý kỹ mà xem: đôi chân trên lá bài không hề bị trói và hàng rào kiếm trước mặt vẫn còn khe hở. Chỉ cần tháo băng suy nghĩ "mình không làm được", bạn sẽ bước ra được.',
        reflection: 'Niềm tin giới hạn nào đang khiến bạn nghĩ mình không còn lựa chọn?'
      },
      reversed: {
        keywords: ['Tự tháo dây', 'Thoát kẹt tâm trí', 'Thấy lối mở', 'Lấy lại tự chủ'],
        summary: 'Bạn đang nhận ra những kịch bản lo âu trong đầu không đáng sợ như mình tưởng.',
        message: 'Từng sợi dây tự ti đang nới lỏng. Bước ra khỏi vùng bế tắc bằng một hành động thực tế nhỏ hôm nay.',
        reflection: 'Cánh cửa tự do nào vừa hé mở khi bạn đổi cách nghĩ về vấn đề này?'
      }
    },
    {
      id: 'swords-09', number: 9, roman: 'IX', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Hỏa Tinh tại Song Tử',
      nameEn: 'Nine of Swords', nameVi: 'Chín Kiếm', image: 'assets/cards/swords-09.jpg',
      archetype: 'Nỗi lo lúc nửa đêm luôn lớn hơn ánh sáng ban ngày',
      symbolism: 'Người ngồi bật dậy trên giường ôm mặt trong đêm tối, phía trên treo chín thanh kiếm ngang song song.',
      upright: {
        keywords: ['Lo âu đêm khuya', 'Suy nghĩ quá mức', 'Trằn trọc', 'Nỗi sợ phóng đại'],
        summary: 'Đầu óc đang lặp đi lặp lại những kịch bản xấu nhất khiến bạn mệt mỏi hơn cả thực tế sự việc.',
        message: 'Những thanh kiếm treo trên tường không chạm vào bạn — chính suy nghĩ dằn vặt mới làm đêm dài ra. Viết nỗi lo ra giấy hoặc chia sẻ với người tin cậy sẽ thu nhỏ chúng lại ngay.',
        reflection: 'Trong những điều bạn đang lo, điều nào thật sự đang xảy ra và điều nào chỉ là giả định "nhỡ đâu"?'
      },
      reversed: {
        keywords: ['Dịu cơn lo', 'Trời sáng dần', 'Tìm được hỗ trợ', 'Nhẹ đầu hơn'],
        summary: 'Áp lực tinh thần lúc đêm khuya đang bắt đầu nhường chỗ cho góc nhìn thực tế của ban mai.',
        message: 'Bạn không phải tự chịu đựng vòng lặp suy nghĩ này một mình. Tiếp tục giữ nếp ngủ nghỉ và nói ra điều làm bạn bất an.',
        reflection: 'Điều gì giúp tâm trí bạn dịu xuống nhanh nhất mỗi khi bị suy nghĩ cuốn đi?'
      }
    },
    {
      id: 'swords-10', number: 10, roman: 'X', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Mặt Trời tại Song Tử',
      nameEn: 'Ten of Swords', nameVi: 'Mười Kiếm', image: 'assets/cards/swords-10.jpg',
      archetype: 'Điểm tận cùng của đêm tối — nơi chân trời đã bắt đầu hửng vàng',
      symbolism: 'Hình người nằm sấp bên bờ nước lặng với mười thanh kiếm, nhưng phía đường chân trời ánh nắng vàng rực đã bắt đầu mọc lên.',
      upright: {
        keywords: ['Chạm đáy chu kỳ', 'Kết thúc dứt khoát', 'Không tệ hơn được nữa', 'Bình minh sau đêm'],
        summary: 'Một giai đoạn căng thẳng hoặc kỳ vọng cũ đã khép lại hoàn toàn — dù khá nặng nề, điều tệ nhất đã ở lại phía sau.',
        message: 'Khi chạm đáy thì hướng duy nhất còn lại là đi lên. Nhìn ra đường chân trời trên lá bài: bầu trời đã sáng lên rồi. Hãy cho mình quyền đứng dậy nhẹ nhàng từ đầu.',
        reflection: 'Chuyện gì đã thực sự kết thúc để bạn không cần tiếp tục nuôi hy vọng mệt mỏi nữa?'
      },
      reversed: {
        keywords: ['Hồi sinh chậm', 'Thoát khỏi đáy sâu', 'Chưa chịu dứt hẳn', 'Vượt qua cú sốc'],
        summary: 'Bạn đang dần hồi phục sau một cú chao đảo, hoặc đang ngăn mình không lặp lại sự quá tải cũ.',
        message: 'Hãy coi trọng những dấu hiệu hồi sức nhỏ mỗi ngày. Quá khứ đã xong, phần phía trước là trang mới do bạn viết.',
        reflection: 'Bạn học được cách bảo vệ năng lượng của mình ra sao sau giai đoạn mệt vừa qua?'
      }
    },
    {
      id: 'swords-11', number: 11, roman: 'Page', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Đất của Khí',
      nameEn: 'Page of Swords', nameVi: 'Thị Đồng Kiếm', image: 'assets/cards/swords-11.jpg',
      archetype: 'Đầu óc lanh lợi, tò mò & cảnh giác giữa gió lộng',
      symbolism: 'Chàng trai đứng trên mô đất cao tóc bay trong gió, hai tay nắm kiếm nhìn về phía trước đầy tinh anh.',
      upright: {
        keywords: ['Tò mò trí tuệ', 'Quan sát nhanh', 'Học hỏi mới', 'Thẳng thắn'],
        summary: 'Tâm trí đang rất nhạy bén, ham tìm hiểu thông tin, đặt câu hỏi hay và cập nhật góc nhìn mới.',
        message: 'Sự nhanh trí là lợi thế lớn hôm nay — chỉ nhớ giữ thêm chút dịu dàng khi diễn đạt để sự thẳng thắn không vô tình làm người đối diện phòng thủ.',
        reflection: 'Chủ đề hoặc kỹ năng mới nào đang khơi dậy sự tò mò của bạn?'
      },
      reversed: {
        keywords: ['Nói vội chưa nghĩ kỹ', 'Tin đồn nhiễu', 'Phòng thủ bằng lời', 'Phân tán'],
        summary: 'Quá nhiều thông tin rời rạc hoặc lời nói hơi sắc cạnh khi chưa nắm hết ngữ cảnh.',
        message: 'Kiểm chứng thông tin trước khi phản ứng và lắng nghe trọn vẹn trước khi đáp lời.',
        reflection: 'Ở đâu bạn cần nghe nhiều hơn nói trong vài ngày tới?'
      }
    },
    {
      id: 'swords-12', number: 12, roman: 'Knight', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Lửa của Khí',
      nameEn: 'Knight of Swords', nameVi: 'Kỵ Sĩ Kiếm', image: 'assets/cards/swords-12.jpg',
      archetype: 'Cơn gió tốc độ lao thẳng vào mục tiêu bằng lý trí',
      symbolism: 'Hiệp sĩ cưỡi ngựa trắng phi nước đại ngược chiều gió bão, giơ cao thanh kiếm tiến thẳng về phía trước.',
      upright: {
        keywords: ['Quyết liệt', 'Tốc độ cao', 'Tập trung mục tiêu', 'Không vòng vo'],
        summary: 'Nguồn năng lượng trí tuệ cực mạnh giúp bạn giải quyết nhanh gọn điều đang trì trệ.',
        message: 'Khi đã thấy rõ hướng, bạn tiến rất nhanh. Chỉ cần nhớ để ý cảm xúc của những người đồng hành kẻo cơn gió mạnh quá làm họ không theo kịp.',
        reflection: 'Việc gì đang cần sự quyết đoán dứt khoát từ bạn thay vì bàn đi tính lại?'
      },
      reversed: {
        keywords: ['Hấp tấp', 'Tranh cãi gay gắt', 'Đâm đầu thiếu quan sát', 'Căng đầu'],
        summary: 'Tốc độ suy nghĩ và hành động đang nhanh hơn khả năng kiểm soát thực tế.',
        message: 'Phanh lại một nhịp trước khi gửi tin nhắn dài hay đưa ra quyết định cắt ngang mọi thứ.',
        reflection: 'Điều gì xảy ra nếu bạn cho mình thêm mười phút bình tĩnh trước khi phản hồi?'
      }
    },
    {
      id: 'swords-13', number: 13, roman: 'Queen', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Nước của Khí',
      nameEn: 'Queen of Swords', nameVi: 'Hoàng Hậu Kiếm', image: 'assets/cards/swords-13.jpg',
      archetype: 'Ranh giới sắc nét nhưng đi cùng sự từng trải thấu suốt',
      symbolism: 'Nữ hoàng ngồi trên ngai đá giữa tầng mây cao, tay phải cầm kiếm thẳng đứng, tay trái đưa ra mời đối thoại minh bạch.',
      upright: {
        keywords: ['Độc lập', 'Sáng suốt', 'Ranh giới lành mạnh', 'Chân thật'],
        summary: 'Bạn nhìn sự việc không qua lăng kính tô hồng, giữ ranh giới văn minh và nói rõ điều mình cần.',
        message: 'Sự từng trải giúp bạn nhận ra điều gì đáng giữ, điều gì nên từ chối nhẹ nhàng. Bạn có thể vừa thẳng thắn vừa tử tế cùng một lúc.',
        reflection: 'Bạn cần nói "có" hoặc "không" rõ ràng ở đâu để giữ sự tôn trọng cho cả hai phía?'
      },
      reversed: {
        keywords: ['Lạnh lùng tự vệ', 'Cay đắng ngầm', 'Phán xét khắt khe', 'Khép cửa vì sợ đau'],
        summary: 'Những vết xước cũ có thể đang khiến bạn dựng rào chắn quá lạnh với người xung quanh.',
        message: 'Minh bạch không đồng nghĩa với khép tim hoàn toàn. Giữ sự sáng suốt của trí óc nhưng đừng quên chút ấm áp cho chính mình.',
        reflection: 'Bạn đang dùng sự cứng rắn để che chắn cho nỗi tổn thương nào bên dưới?'
      }
    },
    {
      id: 'swords-14', number: 14, roman: 'King', arcana: 'minor', suit: 'swords',
      element: 'air', astrology: 'Khí của Khí',
      nameEn: 'King of Swords', nameVi: 'Quốc Vương Kiếm', image: 'assets/cards/swords-14.jpg',
      archetype: 'Trí tuệ công tâm, điềm tĩnh & tầm nhìn chiến lược',
      symbolism: 'Vị vua ngồi thẳng lưng trên ngai đá chạm bướm và trăng non, giữ thanh kiếm hơi nghiêng trong sự tỉnh táo tuyệt đối.',
      upright: {
        keywords: ['Lý trí sáng', 'Công tâm', 'Chiến lược', 'Chuẩn mực đạo đức'],
        summary: 'Tình huống đòi hỏi một cái đầu lạnh, phân tích khách quan và nguyên tắc nhất quán.',
        message: 'Tách dữ kiện khỏi cảm xúc nhất thời sẽ giúp bạn tìm ra phương án công bằng và bền vững nhất.',
        reflection: 'Nếu đứng ở vị trí một người quan sát công tâm, bạn sẽ khuyên mình làm gì lúc này?'
      },
      reversed: {
        keywords: ['Cứng nhắc lý thuyết', 'Lạnh lẽo', 'Lạm dụng lý lẽ', 'Thiếu lắng nghe cảm xúc'],
        summary: 'Lý lẽ đúng nhưng cách truyền đạt khô khan hoặc quá khắt khe có thể khiến vấn đề thêm căng.',
        message: 'Một quyết định khôn ngoan luôn tính đến cả yếu tố con người chứ không chỉ đúng trên giấy.',
        reflection: 'Đâu là khoảng trống giữa "đúng lý" và "hợp tình" mà bạn cần lưu tâm?'
      }
    }
  ];

  app._MINOR_SWORDS = MINOR_SWORDS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MINOR_SWORDS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
