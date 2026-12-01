(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var MAJOR_ARCANA = [
    {
      id: 'maj-00', number: 0, roman: '0', arcana: 'major', suit: 'major',
      element: 'air', astrology: 'Thiên Vương Tinh (Uranus)',
      nameEn: 'The Fool', nameVi: 'Kẻ Khờ', image: 'assets/cards/maj-00.jpg',
      archetype: 'Trang giấy trắng & bước chân tin tưởng',
      symbolism: 'Chàng lữ khách bước sát mép vực với bông hồng trắng tinh khôi, ngước nhìn bầu trời vàng rực cùng chú chó nhỏ đồng hành.',
      upright: {
        keywords: ['Khởi đầu mới', 'Tin vào trực giác', 'Tự do', 'Hồn nhiên'],
        summary: 'Một chương mới đang mở ra trước mắt, mời bạn bước đi với tâm thế nhẹ nhõm và chưa vướng định kiến.',
        message: 'Đôi khi điều đẹp nhất lại đến khi bạn cho phép mình chưa biết hết mọi câu trả lời. Năng lượng hiện tại ủng hộ sự tò mò lành mạnh và một bước thử chân thành từ trái tim.',
        reflection: 'Nếu tạm gác nỗi sợ sai sang một bên, bạn muốn chạm vào điều gì trước tiên?'
      },
      reversed: {
        keywords: ['Chần chừ', 'Bốc đồng nhẹ', 'Ngại thay đổi', 'Thiếu neo giữ'],
        summary: 'Có một khoảng ngập ngừng giữa muốn bước tiếp và nỗi lo chưa nhìn thấy mặt đất dưới chân.',
        message: 'Lá bài nhắc bạn dừng lại nửa nhịp để nghe rõ mình đang thực sự muốn đi đâu, hay chỉ đang chạy trốn cảm giác chán nản. Chậm lại một chút không phải là lùi bước.',
        reflection: 'Điều gì đang khiến bước chân của bạn do dự, hoặc vội vã hơn mức cần thiết?'
      }
    },
    {
      id: 'maj-01', number: 1, roman: 'I', arcana: 'major', suit: 'major',
      element: 'air', astrology: 'Thủy Tinh (Mercury)',
      nameEn: 'The Magician', nameVi: 'Nhà Ảo Thuật', image: 'assets/cards/maj-01.jpg',
      archetype: 'Ý chí tụ hội & khả năng biến ý niệm thành hình',
      symbolism: 'Một tay hướng lên trời, một tay chỉ xuống đất; trên bàn bày đủ Gậy, Cốc, Kiếm, Tiền dưới biểu tượng vô cực.',
      upright: {
        keywords: ['Chủ động', 'Đủ nguồn lực', 'Tập trung', 'Sáng tạo'],
        summary: 'Những mảnh ghép bạn cần thực ra đã nằm sẵn trên bàn; điều còn lại là gom sự chú ý về một điểm.',
        message: 'Đây là lúc biến suy nghĩ thành hành động nhỏ nhưng dứt khoát. Bạn có nhiều khả năng xoay chuyển tình thế hơn bạn đang tự đánh giá lúc này.',
        reflection: 'Bạn đang có sẵn công cụ hay thế mạnh nào mà mình chưa gọi tên đúng mức?'
      },
      reversed: {
        keywords: ['Phân tán', 'Nghi ngờ năng lực', 'Chưa thật lòng', 'Tắc nghẽn ý chí'],
        summary: 'Năng lượng đang bị tản ra nhiều hướng khiến việc bắt đầu trở nên nặng nề.',
        message: 'Có thể bạn đang cố gắng quá nhiều cùng lúc hoặc dùng vỏ bọc tự tin để che giấu sự mệt mỏi. Hãy thu gọn lại một việc cốt lõi và giữ sự chân thật với chính mình.',
        reflection: 'Đâu là điều đang âm thầm rút cạn sự tập trung của bạn?'
      }
    },
    {
      id: 'maj-02', number: 2, roman: 'II', arcana: 'major', suit: 'major',
      element: 'water', astrology: 'Mặt Trăng (Moon)',
      nameEn: 'The High Priestess', nameVi: 'Nữ Tư Tế', image: 'assets/cards/maj-02.jpg',
      archetype: 'Tri giác tĩnh lặng & điều chưa nói thành lời',
      symbolism: 'Vị nữ tư tế ngồi giữa hai cột đen trắng B và J, sau lưng là bức màn lựu che mặt nước tiềm thức.',
      upright: {
        keywords: ['Trực giác sâu', 'Tĩnh quan', 'Bí ẩn', 'Lắng nghe nội tâm'],
        summary: 'Câu trả lời lúc này không nằm ở những lời ồn ào bên ngoài, mà ở sự lắng xuống bên trong.',
        message: 'Chưa cần vội kết luận hay ép mọi thứ phải rõ ràng ngay hôm nay. Hãy quan sát các tín hiệu tinh tế, giấc mơ và cảm giác đầu tiên trong lòng bạn.',
        reflection: 'Nếu giữ im lặng vài phút, điều gì bên trong bạn lên tiếng rõ nhất?'
      },
      reversed: {
        keywords: ['Phớt lờ linh cảm', 'Quá nhiều tạp âm', 'Giữ kín quá mức', 'Bất an ngầm'],
        summary: 'Tiếng nói trực giác đang bị lấn át bởi suy đoán hoặc lời khuyên từ quá nhiều phía.',
        message: 'Khi bạn cố tìm sự chắc chắn từ bên ngoài thay vì tin vào cảm nhận của mình, lòng càng dễ rối hơn. Cũng có lúc một điều giấu kín đã đến lúc cần được nhìn thẳng.',
        reflection: 'Bạn đang né tránh lắng nghe sự thật nào mà mình vốn đã cảm nhận được?'
      }
    },
    {
      id: 'maj-03', number: 3, roman: 'III', arcana: 'major', suit: 'major',
      element: 'earth', astrology: 'Kim Tinh (Venus)',
      nameEn: 'The Empress', nameVi: 'Nữ Hoàng', image: 'assets/cards/maj-03.jpg',
      archetype: 'Sự nuôi dưỡng, trù phú & vẻ đẹp tự nhiên',
      symbolism: 'Người phụ nữ đội vương miện mười hai ngôi sao giữa cánh đồng lúa chín và dòng suối chảy hiền hòa.',
      upright: {
        keywords: ['Nuôi dưỡng', 'Sinh sôi', 'Ấm áp', 'Cảm thụ cuộc sống'],
        summary: 'Một giai đoạn màu mỡ cho cảm xúc, sự sáng tạo và việc chăm sóc bản thân lẫn những điều bạn yêu thương.',
        message: 'Hãy cho phép mọi thứ lớn lên theo nhịp tự nhiên thay vì thúc ép. Khi bạn đối xử dịu dàng với cơ thể và không gian sống của mình, dòng chảy tốt đẹp cũng theo đó mở ra.',
        reflection: 'Điều gì khiến tâm hồn bạn cảm thấy được nuôi dưỡng và bình yên nhất?'
      },
      reversed: {
        keywords: ['Cạn năng lượng chăm sóc', 'Bỏ quên bản thân', 'Trì trệ sáng tạo', 'Bao bọc quá mức'],
        summary: 'Bạn có thể đang cho đi quá nhiều mà quên chừa lại khoảng thở cho khu vườn của riêng mình.',
        message: 'Sự bế tắc đôi khi chỉ là dấu hiệu đất cần nghỉ giữa hai mùa vụ. Hãy quay về chăm những nhu cầu căn bản nhất của bạn trước khi tiếp tục gánh vác cho người khác.',
        reflection: 'Bạn đang tự rút cạn mình ở đâu, và điều gì cần được ươm lại từ đầu?'
      }
    },
    {
      id: 'maj-04', number: 4, roman: 'IV', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Bạch Dương (Aries)',
      nameEn: 'The Emperor', nameVi: 'Hoàng Đế', image: 'assets/cards/maj-04.jpg',
      archetype: 'Cấu trúc vững chãi, ranh giới & trách nhiệm',
      symbolism: 'Vị vua ngồi trên ngai đá chạm đầu cừu đực giữa dãy núi vững chãi, tay cầm quyền trượng Ankh và quả cầu.',
      upright: {
        keywords: ['Kỷ luật', 'Điểm tựa', 'Ranh giới rõ', 'Bản lĩnh'],
        summary: 'Tình huống cần một khung sườn rõ ràng, sự bình tĩnh và quyết định có trách nhiệm.',
        message: 'Cảm xúc có thể trôi nổi, nhưng một kế hoạch gọn gàng và ranh giới lành mạnh sẽ giúp bạn đứng vững. Hãy giữ lời hứa với chính mình qua từng việc cụ thể.',
        reflection: 'Ranh giới nào bạn cần thiết lập rõ hơn để bảo vệ sự bình ổn của mình?'
      },
      reversed: {
        keywords: ['Cứng nhắc', 'Kiểm soát quá tay', 'Thiếu cấu trúc', 'Áp lực quyền uy'],
        summary: 'Có sự giằng co giữa nhu cầu kiểm soát mọi thứ và cảm giác mất nhịp trật tự.',
        message: 'Kỷ luật chỉ có ích khi nó nâng đỡ bạn, chứ không phải biến thành chiếc lồng chật chội. Nếu bạn đang gồng mình quá mức, hãy thử nới lỏng ở nơi có thể thương lượng.',
        reflection: 'Bạn đang cố giữ chặt điều gì chỉ vì sợ cảm giác mất kiểm soát?'
      }
    },
    {
      id: 'maj-05', number: 5, roman: 'V', arcana: 'major', suit: 'major',
      element: 'earth', astrology: 'Kim Ngưu (Taurus)',
      nameEn: 'The Hierophant', nameVi: 'Giáo Hoàng', image: 'assets/cards/maj-05.jpg',
      archetype: 'Truyền thống, giá trị cốt lõi & sự dẫn dắt',
      symbolism: 'Bậc thầy mặc áo lễ giữa hai cột đá, tay giơ dấu ban phúc, dưới chân là hai chiếc chìa khóa bắt chéo.',
      upright: {
        keywords: ['Giá trị bền vững', 'Học hỏi', 'Chuẩn mực', 'Lời khuyên tin cậy'],
        summary: 'Những nguyên tắc đã được kiểm chứng hoặc một người đi trước từng trải có thể soi sáng bước đi này.',
        message: 'Không phải lúc nào phá cách cũng là tốt nhất; đôi khi sự tôn trọng nền tảng, đạo đức nghề nghiệp và việc học bài bản lại mang về bình an dài lâu.',
        reflection: 'Giá trị cốt lõi nào bạn không muốn đánh đổi dù hoàn cảnh thay đổi?'
      },
      reversed: {
        keywords: ['Rập khuôn', 'Muốn thoát lối mòn', 'Tự tìm chân lý', 'Hoài nghi quy tắc'],
        summary: 'Một khuôn mẫu cũ không còn vừa vặn với con người bạn ở hiện tại.',
        message: 'Lá bài mời bạn phân biệt giữa truyền thống nuôi dưỡng mình và thói quen chỉ làm theo vì sợ khác biệt. Hãy nhẹ nhàng chọn lại cách sống trung thực với trải nghiệm riêng.',
        reflection: 'Quy tắc hay kỳ vọng nào từ bên ngoài đã không còn phù hợp với bạn?'
      }
    },
    {
      id: 'maj-06', number: 6, roman: 'VI', arcana: 'major', suit: 'major',
      element: 'air', astrology: 'Song Tử (Gemini)',
      nameEn: 'The Lovers', nameVi: 'Tình Nhân', image: 'assets/cards/maj-06.jpg',
      archetype: 'Sự hòa hợp chân thành & lựa chọn từ trái tim',
      symbolism: 'Đôi nam nữ đứng dưới ánh mặt trời rực rỡ và đôi cánh thiên thần Raphael, phía sau là cây tri thức và cây sự sống.',
      upright: {
        keywords: ['Đồng điệu', 'Lựa chọn có ý thức', 'Chân thành', 'Gắn kết'],
        summary: 'Một mối liên kết sâu sắc hoặc một ngã rẽ đòi hỏi bạn chọn bằng cả trái tim lẫn sự tỉnh táo.',
        message: 'Sự hòa hợp thật sự bắt đầu khi bạn không phải thu nhỏ mình lại để vừa với bất kỳ ai. Hãy chọn hướng đi khiến lời nói, cảm xúc và giá trị bên trong bạn đi cùng một nhịp.',
        reflection: 'Lựa chọn nào lúc này phản ánh đúng con người thật của bạn nhất?'
      },
      reversed: {
        keywords: ['Lệch nhịp', 'Do dự', 'Chưa thông suốt', 'Đánh mất cân bằng'],
        summary: 'Có sự xao nhãng hoặc mâu thuẫn nhỏ giữa điều bạn muốn và điều bạn đang làm.',
        message: 'Khi bên trong còn phân vân, mọi kết nối bên ngoài cũng dễ chông chênh theo. Đừng vội trách người hay trách mình; hãy khôi phục sự thành thật với cảm xúc gốc trước đã.',
        reflection: 'Bạn đang tự mâu thuẫn với chính mình ở điểm nào?'
      }
    },
    {
      id: 'maj-07', number: 7, roman: 'VII', arcana: 'major', suit: 'major',
      element: 'water', astrology: 'Cự Giải (Cancer)',
      nameEn: 'The Chariot', nameVi: 'Chiến Xa', image: 'assets/cards/maj-07.jpg',
      archetype: 'Tiến bước vững vàng giữa hai thái cực đối lập',
      symbolism: 'Người đánh xe mặc giáp sao điều khiển hai tượng nhân sư trắng và đen tiến về phía trước bằng ý chí.',
      upright: {
        keywords: ['Bứt phá', 'Làm chủ hướng đi', 'Kiên định', 'Chuyển động'],
        summary: 'Động lực đang dâng lên; khi giữ vững tay lái, những lực trái chiều vẫn có thể cùng kéo bạn đi tới.',
        message: 'Không cần đợi mọi điều kiện hoàn hảo mới khởi hành. Sự tập trung điềm tĩnh ngay giữa lúc xung quanh còn ồn ào chính là sức mạnh đưa bạn qua chặng này.',
        reflection: 'Mục tiêu nào xứng đáng để bạn giữ trọn tay lái trong thời gian tới?'
      },
      reversed: {
        keywords: ['Mất trớn', 'Kéo hai chiều', 'Vội vã', 'Cần chỉnh hướng'],
        summary: 'Cỗ xe đang tiêu hao nhiều sức nhưng chưa thực sự đi đúng đường bạn muốn.',
        message: 'Nếu càng đạp ga càng thấy mệt, có lẽ trục bánh cần được cân chỉnh lại. Dừng lại xem mình đang chạy theo mục tiêu của ai trước khi tiếp tục tăng tốc.',
        reflection: 'Điều gì đang kéo bạn đi lệch khỏi nhịp sống cân bằng của mình?'
      }
    },
    {
      id: 'maj-08', number: 8, roman: 'VIII', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Sư Tử (Leo)',
      nameEn: 'Strength', nameVi: 'Sức Mạnh', image: 'assets/cards/maj-08.jpg',
      archetype: 'Lòng dịu dàng thuần hóa bản năng mạnh mẽ',
      symbolism: 'Người phụ nữ mặc áo trắng nhẹ nhàng vuốt ve và khép hàm sư tử đỏ dưới dấu vô cực.',
      upright: {
        keywords: ['Bản lĩnh mềm mại', 'Kiên nhẫn', 'Từ bi', 'Nội lực'],
        summary: 'Sức mạnh đích thực lúc này không nằm ở việc đối đầu gắt gao, mà ở sự điềm tĩnh bao dung.',
        message: 'Bạn đủ vững vàng để ôm trọn cả nỗi sợ, cơn giận hay sự bấp bênh của chính mình mà không để chúng điều khiển. Cương nhu đúng lúc sẽ mở ra cánh cửa tưởng chừng đóng chặt.',
        reflection: 'Phần cảm xúc mạnh mẽ nào bên trong bạn đang cần được vỗ về thay vì đè nén?'
      },
      reversed: {
        keywords: ['Mệt mỏi nội tâm', 'Tự ti', 'Dễ cáu gắt', 'Cạn sức bền'],
        summary: 'Lòng kiên nhẫn đang mỏng dần vì bạn đã phải giữ vẻ mạnh mẽ quá lâu.',
        message: 'Yếu lòng một chút không làm bạn kém bản lĩnh đi. Hãy cho mình không gian nghỉ ngơi thật sự trước khi đòi hỏi bản thân phải tiếp tục chịu đựng.',
        reflection: 'Nơi nào bạn cần đối xử với mình nhẹ tay hơn một chút?'
      }
    },
    {
      id: 'maj-09', number: 9, roman: 'IX', arcana: 'major', suit: 'major',
      element: 'earth', astrology: 'Xử Nữ (Virgo)',
      nameEn: 'The Hermit', nameVi: 'Ẩn Sĩ', image: 'assets/cards/maj-09.jpg',
      archetype: 'Ánh đèn nhỏ soi đường trong tĩnh lặng',
      symbolism: 'Ông lão đứng trên đỉnh núi tuyết, giơ chiếc đèn lồng chứa ngôi sao sáu cánh soi vừa đủ một bước chân.',
      upright: {
        keywords: ['Lắng đọng', 'Tự vấn', 'Tìm chân lý riêng', 'Khoảng lặng lành'],
        summary: 'Một khoảng lùi cần thiết khỏi sự náo nhiệt để nhìn rõ con đường phía trước từng bước một.',
        message: 'Ngọn đèn của Ẩn Sĩ không rọi sáng cả thung lũng, nó chỉ soi đủ sáng cho bước kế tiếp. Hãy trân trọng thời gian một mình như một món quà để sắp xếp lại tâm trí.',
        reflection: 'Nếu tách khỏi tiếng ồn xung quanh một ngày, bạn muốn hỏi chính mình điều gì?'
      },
      reversed: {
        keywords: ['Cô đơn', 'Khép kín quá lâu', 'Né tránh giao tiếp', 'Từ chối lắng nghe'],
        summary: 'Khoảng lặng đang có xu hướng biến thành bức tường ngăn bạn với sự ấm áp xung quanh.',
        message: 'Tĩnh tâm là để hồi phục, không phải để tự cô lập. Nếu bạn đã ở trong vỏ ốc đủ lâu, hãy mở hé một cánh cửa nhỏ với người bạn tin cậy.',
        reflection: 'Bạn đang cần thêm sự tĩnh lặng, hay thực ra đang cần một cuộc trò chuyện chân thành?'
      }
    },
    {
      id: 'maj-10', number: 10, roman: 'X', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Mộc Tinh (Jupiter)',
      nameEn: 'Wheel of Fortune', nameVi: 'Bánh Xe Số Phận', image: 'assets/cards/maj-10.jpg',
      archetype: 'Vòng xoay chu kỳ & thời điểm chuyển mùa',
      symbolism: 'Bánh xe vàng quay giữa bốn sinh vật linh thiêng đọc sách trên mây, xung quanh là những chuyển động lên xuống không ngừng.',
      upright: {
        keywords: ['Chuyển pha', 'Thời vận', 'Chu kỳ mới', 'Thuận theo dòng'],
        summary: 'Bánh xe đang xoay, báo hiệu một sự dịch chuyển tự nhiên mà bạn không hoàn toàn sắp đặt trước.',
        message: 'Mọi giai đoạn đều có lúc lên, lúc lắng; điều quan trọng là giữ tâm thế linh hoạt tại tâm bánh xe. Một cơ hội hoặc bước ngoặt bất ngờ có thể ghé qua khi bạn sẵn lòng đón nhận.',
        reflection: 'Bạn nhận ra dấu hiệu đổi mùa nào đang diễn ra quanh mình?'
      },
      reversed: {
        keywords: ['Kháng cự đổi thay', 'Lặp lại vòng cũ', 'Chậm nhịp', 'Thử thách kiên nhẫn'],
        summary: 'Có cảm giác mọi thứ đang chững lại hoặc lặp lại một bài học quen thuộc.',
        message: 'Bám chặt vào điều đã qua mùa chỉ khiến vòng xoay trở nên gập ghềnh hơn. Hãy nhìn xem thói quen cũ nào đang giữ bạn quay vòng tại chỗ để nhẹ nhàng tháo gỡ.',
        reflection: 'Chu kỳ cũ nào trong đời bạn đang đến lúc khép lại?'
      }
    },
    {
      id: 'maj-11', number: 11, roman: 'XI', arcana: 'major', suit: 'major',
      element: 'air', astrology: 'Thiên Bình (Libra)',
      nameEn: 'Justice', nameVi: 'Công Lý', image: 'assets/cards/maj-11.jpg',
      archetype: 'Cán cân minh bạch & nhân quả công tâm',
      symbolism: 'Nhân vật ngồi ngay ngắn giữa hai cột đá, tay phải cầm kiếm thẳng đứng, tay trái nâng chiếc cân thăng bằng.',
      upright: {
        keywords: ['Công bằng', 'Minh bạch', 'Trách nhiệm', 'Nhìn thẳng sự thật'],
        summary: 'Mọi điều đang dần được đặt lại đúng vị trí theo nguyên tắc rõ ràng và sòng phẳng.',
        message: 'Đây là lúc gạt bớt cảm tính nhất thời để nhìn sự việc bằng con mắt khách quan nhất. Khi bạn sống ngay thẳng với lương tâm và thỏa thuận của mình, lòng tự nhiên nhẹ.',
        reflection: 'Ở đâu bạn cần cân bằng lại giữa điều mình cho đi và điều mình giữ cho bản thân?'
      },
      reversed: {
        keywords: ['Thiên lệch', 'Chưa công tâm với mình', 'Tránh đối diện', 'Mất thăng bằng'],
        summary: 'Cán cân cảm xúc hoặc trách nhiệm đang nghiêng về một phía khiến bạn thấy ấm ức hoặc áy náy.',
        message: 'Đôi khi người phán xét bạn khắc nghiệt nhất lại chính là bạn. Hãy kiểm tra lại xem có điều gì chưa nói rõ hoặc chưa công bằng với cả hai bên hay không.',
        reflection: 'Bạn đang khắt khe quá mức hay đang bỏ qua trách nhiệm ở khía cạnh nào?'
      }
    },
    {
      id: 'maj-12', number: 12, roman: 'XII', arcana: 'major', suit: 'major',
      element: 'water', astrology: 'Hải Vương Tinh (Neptune)',
      nameEn: 'The Hanged Man', nameVi: 'Người Treo Ngược', image: 'assets/cards/maj-12.jpg',
      archetype: 'Khoảng dừng chủ động & góc nhìn đảo chiều',
      symbolism: 'Người đàn ông treo ngược chân trên cành cây sống nhưng gương mặt bình thản, quanh đầu tỏa vầng sáng.',
      upright: {
        keywords: ['Tạm dừng', 'Đổi góc nhìn', 'Buông kiểm soát', 'Thấu suốt mới'],
        summary: 'Khoảng chững lại hiện tại không vô nghĩa; nó cho bạn thời gian lật ngược vấn đề để thấy điều chưa từng thấy.',
        message: 'Cố đẩy một cánh cửa đang khóa lúc này chỉ tốn sức. Khi bạn tạm buông sự vội vã và ngắm mọi thứ từ một chiều khác, cách giải quyết mới sẽ tự hiện ra.',
        reflection: 'Nếu thử nhìn tình huống này từ góc độ hoàn toàn trái ngược, bạn thấy gì?'
      },
      reversed: {
        keywords: ['Trì hoãn vô ích', 'Mắc kẹt', 'Hy sinh không cần thiết', 'Cố chấp'],
        summary: 'Bạn có thể đang đứng yên quá lâu trong một trạng thái khiến mình mệt mỏi mà không đổi được góc nhìn.',
        message: 'Chờ đợi khác với trốn tránh quyết định. Nếu khoảng dừng này chỉ mang lại cảm giác bế tắc lặp đi lặp lại, đã đến lúc tự tháo dây và bước xuống.',
        reflection: 'Bạn đang chờ điều gì bên ngoài thay đổi trước khi cho phép mình bước tiếp?'
      }
    },
    {
      id: 'maj-13', number: 13, roman: 'XIII', arcana: 'major', suit: 'major',
      element: 'water', astrology: 'Bọ Cạp (Scorpio)',
      nameEn: 'Death', nameVi: 'Sự Chuyển Hóa', image: 'assets/cards/maj-13.jpg',
      archetype: 'Kết thúc tự nhiên để nhường chỗ cho bình minh',
      symbolism: 'Kỵ sĩ áo giáp đen cầm cờ hoa hồng trắng tiến qua cánh đồng, phía chân trời mặt trời mới đang ló dạng giữa hai ngọn tháp.',
      upright: {
        keywords: ['Khép lại', 'Lột xác', 'Chuyển hóa sâu', 'Bình minh mới'],
        summary: 'Một giai đoạn, thói quen hoặc cách nhìn cũ đã hoàn thành vai trò của nó và sẵn sàng khép lại.',
        message: 'Lá bài hiếm khi nói về mất mát thể lý; nó nói về sự trưởng thành không thể đảo ngược. Khi bạn can đảm nói lời tạm biệt với phần đã cũ, khoảng trống mới sẽ đón ánh sáng vào.',
        reflection: 'Điều gì trong cuộc sống của bạn đã hết mùa và sẵn sàng được cảm ơn để buông đi?'
      },
      reversed: {
        keywords: ['Bám víu quá khứ', 'Sợ đổi thay', 'Chuyển hóa chậm', 'Chưa chịu khép'],
        summary: 'Nỗi tiếc nuối hoặc thói quen an toàn đang kéo dài một sự kết thúc vốn đã hiển hiện.',
        message: 'Thay đổi vẫn đang gõ cửa, chỉ là bạn đang mở hé từ từ để tim kịp thích nghi. Hãy nhẹ nhàng với nỗi luyến tiếc của mình, nhưng đừng quay lưng mãi với bình minh.',
        reflection: 'Điều gì sẽ xảy ra nếu bạn chấp nhận buông một chiếc áo đã chật?'
      }
    },
    {
      id: 'maj-14', number: 14, roman: 'XIV', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Nhân Mã (Sagittarius)',
      nameEn: 'Temperance', nameVi: 'Điều Độ', image: 'assets/cards/maj-14.jpg',
      archetype: 'Nghệ thuật pha trộn hài hòa & chữa lành từng chút',
      symbolism: 'Thiên thần một chân trên đất một chân dưới nước, thong thả rót dòng nước qua lại giữa hai chiếc cốc vàng.',
      upright: {
        keywords: ['Hài hòa', 'Kiên nhẫn', 'Chữa lành dịu dàng', 'Trung dung'],
        summary: 'Mọi mảnh ghép đối lập đang dần tìm được tỷ lệ vừa vặn nhờ sự kiên nhẫn và tỉnh táo.',
        message: 'Không cần những bước nhảy vọt gây sốc; chính nhịp điệu đều đặn, biết đủ và lắng nghe cơ thể lúc này mới là phép màu bền vững nhất.',
        reflection: 'Hai khía cạnh nào trong đời bạn đang cần được hòa quyện nhẹ nhàng hơn?'
      },
      reversed: {
        keywords: ['Thái quá', 'Mất kiên nhẫn', 'Chênh nhịp', 'Cần tái cân bằng'],
        summary: 'Nhịp sinh hoạt hoặc cảm xúc đang nghiêng quá mức về một thái cực — quá vội hoặc quá nguội.',
        message: 'Khi dòng chảy bị xóc, nước dễ sánh ra ngoài. Hãy rút bớt một vài đầu việc không gấp, uống một ngụm nước và đưa nhịp sống trở lại mức vừa sức.',
        reflection: 'Ở đâu bạn đang đi quá nhanh hoặc đòi hỏi kết quả quá sớm?'
      }
    },
    {
      id: 'maj-15', number: 15, roman: 'XV', arcana: 'major', suit: 'major',
      element: 'earth', astrology: 'Ma Kết (Capricorn)',
      nameEn: 'The Devil', nameVi: 'Ràng Buộc', image: 'assets/cards/maj-15.jpg',
      archetype: 'Bóng tối bản ngã & sợi xích lỏng tự trói',
      symbolism: 'Hai nhân vật đứng cạnh bệ đá với sợi xích quàng lỏng quanh cổ — chỉ cần cúi xuống là có thể tự tháo ra.',
      upright: {
        keywords: ['Cám dỗ', 'Thói quen níu giữ', 'Khát khao sâu', 'Nhận diện bóng tối'],
        summary: 'Lá bài soi sáng những ràng buộc vô hình — có thể là nỗi sợ, thói quen, hay sự lệ thuộc cảm xúc.',
        message: 'Sợi xích trên lá bài luôn đủ lỏng để tháo nếu bạn thực sự nhận ra mình có quyền chọn khác. Nhìn thẳng vào điều đang giữ chân mình mà không tự trách là bước đầu của tự do.',
        reflection: 'Sợi dây nào bạn đang giữ quanh mình vì quen thuộc hơn là vì hạnh phúc?'
      },
      reversed: {
        keywords: ['Tháo gỡ', 'Tỉnh thức', 'Thoát lệ thuộc', 'Lấy lại chủ quyền'],
        summary: 'Ánh sáng nhận thức đang giúp bạn nhìn rõ đâu là giới hạn thật, đâu là nỗi sợ tự dựng.',
        message: 'Đây là dấu hiệu đẹp của sự giải phóng: bạn bắt đầu tách mình ra khỏi một vòng lặp cũ kỹ hoặc một lời tự phán xét nặng nề. Tiếp tục bước ra từng chút một.',
        reflection: 'Cảm giác nhẹ nhõm nào xuất hiện khi bạn ngừng chiều theo nỗi sợ cũ?'
      }
    },
    {
      id: 'maj-16', number: 16, roman: 'XVI', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Hỏa Tinh (Mars)',
      nameEn: 'The Tower', nameVi: 'Ngọn Tháp', image: 'assets/cards/maj-16.jpg',
      archetype: 'Tia chớp phá vỡ lớp vỏ giả tạo để lộ sự thật',
      symbolism: 'Tia sét đánh bật chiếc vương miện trên đỉnh tháp đá giữa đêm giông, giải phóng những gì bị giam trong bức tường dày.',
      upright: {
        keywords: ['Thức tỉnh đột ngột', 'Sụp đổ ảo tưởng', 'Sự thật phơi bày', 'Giải phóng'],
        summary: 'Một biến chuyển bất ngờ hoặc một khoảnh khắc vỡ lẽ làm lung lay những cấu trúc vốn đã rạn nứt từ lâu.',
        message: 'Dù cảm giác chao đảo lúc đầu không dễ chịu, tia chớp chỉ đánh đổ những bức tường ngăn bạn nhìn thấy bầu trời thật. Sau cơn giông, nền móng còn sót lại chính là điều chân thật nhất.',
        reflection: 'Ảo tưởng hay lớp vỏ an toàn nào đang nứt ra để sự thật bước vào?'
      },
      reversed: {
        keywords: ['Tránh cơn chấn động', 'Thay đổi âm ỉ', 'Chần chừ phá bỏ', 'Giảm nhẹ va chạm'],
        summary: 'Bạn đã cảm nhận được rung chấn ngầm và đang cố giữ cho ngọn tháp cũ không đổ quá mạnh.',
        message: 'Đôi khi ta tự tạo ra cuộc cải tổ nhỏ trước khi cuộc đời phải dùng cơn bão lớn. Hãy chủ động sửa chữa hoặc rời khỏi điều không còn vững từ bây giờ.',
        reflection: 'Bạn đang trì hoãn thay đổi nào mà sâu thẳm bên trong biết sớm muộn cũng phải làm?'
      }
    },
    {
      id: 'maj-17', number: 17, roman: 'XVII', arcana: 'major', suit: 'major',
      element: 'air', astrology: 'Bảo Bình (Aquarius)',
      nameEn: 'The Star', nameVi: 'Ngôi Sao', image: 'assets/cards/maj-17.jpg',
      archetype: 'Ánh sáng hồi sinh & niềm tin dịu dàng sau cơn bão',
      symbolism: 'Người phụ nữ trần trụi quỳ bên bờ hồ, rót nước xuống mặt nước và mặt đất dưới tám ngôi sao sáng.',
      upright: {
        keywords: ['Hy vọng', 'Chữa lành', 'Tĩnh sáng', 'Bình an nội tâm'],
        summary: 'Một khoảng trời quang mở ra sau những chặng đường mệt mỏi, mang theo cảm giác được nâng đỡ dịu dàng.',
        message: 'Năng lượng quanh bạn đang lắng trong lại. Không cần vội vã chứng minh điều gì; chỉ cần bước tiếp bằng sự chân thành vốn có, những điều đúng nhịp sẽ tự tìm thấy bạn.',
        reflection: 'Điều gì lúc này đang âm thầm nuôi dưỡng niềm tin bên trong bạn?'
      },
      reversed: {
        keywords: ['Hụt hơi niềm tin', 'Tự nghi ngờ', 'Mệt mỏi lặng lẽ', 'Quay về nạp lại'],
        summary: 'Ánh sao không tắt, chỉ là đám mây mệt mỏi đang tạm che khuất tầm nhìn của bạn.',
        message: 'Có thể bạn đang đặt kỳ vọng quá khắt khe lên mình hoặc vừa đi qua một đoạn chênh vênh chưa kịp nghỉ. Hãy cho mình quyền chậm lại và chăm sóc những cảm xúc nhỏ nhất trước đã.',
        reflection: 'Bạn cần buông bớt kỳ vọng nào để trái tim dễ thở hơn?'
      }
    },
    {
      id: 'maj-18', number: 18, roman: 'XVIII', arcana: 'major', suit: 'major',
      element: 'water', astrology: 'Song Ngư (Pisces)',
      nameEn: 'The Moon', nameVi: 'Mặt Trăng', image: 'assets/cards/maj-18.jpg',
      archetype: 'Lối mòn dưới ánh trăng mờ & tiếng vọng tiềm thức',
      symbolism: 'Con đường quanh co dẫn từ mặt hồ sâu qua chó sói và chó nhà hướng về dãy núi xa dưới ánh trăng tròn.',
      upright: {
        keywords: ['Mơ hồ', 'Tiềm thức', 'Nhạy cảm', 'Chưa tỏ tường'],
        summary: 'Ánh trăng khiến hình bóng trở nên dài hơn thực tế — chưa phải lúc mọi chi tiết đều rõ nét dưới ánh mặt trời.',
        message: 'Đừng vội tin tuyệt đối vào nỗi sợ được thêu dệt lúc nửa đêm, nhưng cũng đừng phớt lờ những rung cảm sâu xa của mình. Cứ bước từng bước nhỏ cho đến khi màn sương tan dần.',
        reflection: 'Nỗi lo hiện tại của bạn dựa trên sự thật rõ ràng hay trên sự phỏng đoán?'
      },
      reversed: {
        keywords: ['Sương mù tan dần', 'Hiểu lầm hé mở', 'Bớt bất an', 'Tỉnh táo hơn'],
        summary: 'Những mảnh thông tin bị che khuất đang bắt đầu lộ diện dưới ánh sáng ban mai.',
        message: 'Sự bồn chồn vô hình đang giảm bớt khi bạn dám gọi tên đúng điều mình lo. Nếu có một hiểu lầm hoặc bí mật nhỏ, mọi thứ đang đi về phía sáng tỏ.',
        reflection: 'Khi màn sương tan bớt, điều gì hiện ra rõ ràng hơn bạn từng nghĩ?'
      }
    },
    {
      id: 'maj-19', number: 19, roman: 'XIX', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Mặt Trời (Sun)',
      nameEn: 'The Sun', nameVi: 'Mặt Trời', image: 'assets/cards/maj-19.jpg',
      archetype: 'Niềm vui thuần khiết, ấm áp & rõ ràng',
      symbolism: 'Đứa trẻ cưỡi ngựa trắng giơ cao lá cờ đỏ rực rỡ trước bức tường hoa hướng dương dưới mặt trời vàng ấm.',
      upright: {
        keywords: ['Rạng rỡ', 'Minh tỏ', 'Niềm vui giản dị', 'Sức sống'],
        summary: 'Một làn hơi ấm chân thành xua tan sự u ám, mang lại cảm giác sáng rõ và nhẹ lòng.',
        message: 'Hãy cho phép mình tận hưởng những niềm vui nhỏ bé hôm nay mà không cần nghi ngại xem nó kéo dài bao lâu. Sự cởi mở và chân thật chính là ánh sáng của bạn lúc này.',
        reflection: 'Điều giản dị nào gần đây khiến bạn mỉm cười thật lòng?'
      },
      reversed: {
        keywords: ['Niềm vui dè dặt', 'Kỳ vọng quá cao', 'Mệt vì cố tỏa sáng', 'Tạm khuất nắng'],
        summary: 'Ánh nắng vẫn ở đó nhưng tâm trạng có phần chùng xuống hoặc thiếu một chút tự tin.',
        message: 'Bạn không cần lúc nào cũng phải rực rỡ hay lạc quan để chứng minh mình ổn. Hãy tìm lại sự ấm áp từ những việc vừa sức thay vì chạy theo hào quang bên ngoài.',
        reflection: 'Bạn có đang tự tạo áp lực phải luôn vui vẻ trước mặt mọi người không?'
      }
    },
    {
      id: 'maj-20', number: 20, roman: 'XX', arcana: 'major', suit: 'major',
      element: 'fire', astrology: 'Diêm Vương Tinh (Pluto)',
      nameEn: 'Judgement', nameVi: 'Tiếng Gọi Thức Tỉnh', image: 'assets/cards/maj-20.jpg',
      archetype: 'Khoảnh khắc bừng tỉnh & tha thứ cho chính mình',
      symbolism: 'Thiên thần thổi kèn từ tầng mây cao, những con người dưới mặt nước vươn tay đứng dậy đón lấy cuộc sống mới.',
      upright: {
        keywords: ['Thức tỉnh', 'Tha thứ', 'Tái sinh', 'Tiếng gọi nội tâm'],
        summary: 'Đã đến lúc khép lại sự tự trách về quá khứ và đứng dậy đáp lại điều trái tim bạn thực sự hướng về.',
        message: 'Những trải nghiệm trước đây — kể cả vấp ngã — đang gom lại thành một bức tranh có ý nghĩa. Hãy đối xử với phiên bản cũ của mình bằng lòng bao dung để bước sang trang mới.',
        reflection: 'Nếu tha thứ trọn vẹn cho một chuyện đã qua, bạn muốn sống tiếp thế nào?'
      },
      reversed: {
        keywords: ['Tự phán xét', 'Nghi ngờ tiếng gọi', 'Chần chừ bước sang trang', 'Khó buông lỗi cũ'],
        summary: 'Một giọng nói phê bình bên trong đang khiến bạn ngại lắng nghe bước chuyển mình mới.',
        message: 'Đừng nhầm lẫn giữa việc rút kinh nghiệm và việc tự trừng phạt bản thân mãi mãi. Hãy tắt bớt tiếng ồn tự nghi ngờ để nghe rõ điều gì đang gọi tên bạn.',
        reflection: 'Bạn đang giữ lại sự dằn vặt nào đã không còn dạy bạn thêm điều mới nữa?'
      }
    },
    {
      id: 'maj-21', number: 21, roman: 'XXI', arcana: 'major', suit: 'major',
      element: 'earth', astrology: 'Thổ Tinh (Saturn)',
      nameEn: 'The World', nameVi: 'Thế Giới', image: 'assets/cards/maj-21.jpg',
      archetype: 'Vòng tròn viên mãn & sẵn sàng cho chân trời mới',
      symbolism: 'Người vũ công múa giữa vòng nguyệt quế xanh kết bằng hai dải ruy băng đỏ vô cực, bốn góc là bốn biểu tượng thiên cầu.',
      upright: {
        keywords: ['Trọn vẹn', 'Hoàn thành', 'Hội nhập', 'Chân trời mới'],
        summary: 'Một hành trình dài đang đi tới điểm tròn đầy, mang theo cảm giác gắn kết với chính mình và thế giới.',
        message: 'Hãy dừng lại một nhịp để ghi nhận chặng đường bạn đã đi qua trước khi vội lao vào mục tiêu kế tiếp. Sự hoàn tất trọn vẹn chính là nền đất vững cho vòng xoắn ốc mới.',
        reflection: 'Bạn tự hào và biết ơn điều gì nhất ở hành trình vừa khép lại?'
      },
      reversed: {
        keywords: ['Chưa trọn vòng', 'Còn mảnh ghép sót', 'Ngại kết thúc', 'Chậm bước cuối'],
        summary: 'Bạn đã đi gần hết chặng đường nhưng vẫn còn một khâu nhỏ chưa hoàn tất hẳn.',
        message: 'Không có gì phải vội bỏ dở ở mét cuối cùng. Hãy kiểm tra nhẹ xem còn điều gì chưa nói hết, chưa thu xếp xong để đóng vòng tròn này thật êm đẹp.',
        reflection: 'Mảnh ghép nhỏ nào cần được hoàn thành để bạn cảm thấy trọn vẹn hơn?'
      }
    }
  ];

  app._MAJOR_ARCANA = MAJOR_ARCANA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MAJOR_ARCANA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
