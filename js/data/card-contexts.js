(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var CARD_CONTEXTS = {
    // --- MAJOR ARCANA (22) ---
    'maj-00': {
      revLens: 'blocked',
      love: 'Một làn gió mới nhẹ nhàng: dễ mở lòng làm quen, bớt đặt nặng kịch bản cũ hoặc cho mối quan hệ hiện tại thêm không gian tự nhiên.',
      work: 'Thời điểm hợp để thử hướng đi mới, nhận dự án lạ hoặc học kỹ năng chưa từng chạm vào — đừng để nỗi sợ sai cản bước đầu.',
      inner: 'Tâm thế tò mò hồn nhiên giúp bạn nhìn lại bản thân mà không bị gán nhãn quá khứ bó buộc.'
    },
    'maj-01': {
      revLens: 'imbalance',
      love: 'Sự chủ động và lời nói rõ ràng tạo sức hút; tránh những màn suy đoán vòng vo hay thể hiện khác với cảm xúc thật.',
      work: 'Bạn có đủ kỹ năng và công cụ để xoay chuyển việc trước mắt — chỉ cần gom sự chú ý về một mục tiêu cụ thể.',
      inner: 'Ý chí và hành động đang khớp nhịp; hãy tin vào khả năng tự tạo chuyển biến tích cực của chính mình.'
    },
    'maj-02': {
      revLens: 'internalized',
      love: 'Một kết nối nhiều cảm nhận thầm lặng hơn là lời nói; đừng vội ép đối phương hay bản thân phải định nghĩa ngay lúc này.',
      work: 'Giữ kín kế hoạch chưa chín và quan sát kỹ động thái xung quanh trước khi ký kết hay công bố.',
      inner: 'Khoảng lặng nội tâm rất nhạy bén — hãy chú ý tới linh cảm đầu tiên và những điều bạn thấy bình yên khi ở một mình.'
    },
    'maj-03': {
      revLens: 'imbalance',
      love: 'Không khí ấm áp, quan tâm tinh tế và dễ nảy nở; nếu đang yêu, những cử chỉ chăm sóc đời thường sẽ gắn kết hai người sâu hơn.',
      work: 'Ý tưởng sáng tạo sinh sôi tự nhiên, hợp với việc nuôi dưỡng dự án dài hạn thay vì chạy nước rút kiệt sức.',
      inner: 'Nhắc bạn ưu tiên giấc ngủ, bữa ăn ngon và đối xử dịu dàng với cơ thể mình như một khu vườn quý.'
    },
    'maj-04': {
      revLens: 'imbalance',
      love: 'Cần sự rõ ràng, đáng tin và ranh giới lành mạnh để cả hai đều thấy an toàn — đừng để sự kiểm soát thay thế cho lắng nghe.',
      work: 'Thiết lập quy trình, lịch trình và cam kết rạch ròi sẽ giúp công việc hoặc tài chính đứng vững qua sóng gió.',
      inner: 'Sự tự kỷ luật nhẹ nhàng giúp tâm trí bạn có điểm tựa chắc chắn giữa những ngày dễ xao nhãng.'
    },
    'maj-05': {
      revLens: 'shadow',
      love: 'Trọng tâm nằm ở giá trị chung, sự tôn trọng và cam kết tử tế; đôi khi cần tự hỏi điều gì là mong muốn của hai người thay vì chuẩn mực bên ngoài.',
      work: 'Học hỏi từ người có kinh nghiệm hoặc bám sát nền tảng bài bản sẽ an toàn và bền hơn đường tắt.',
      inner: 'Cơ hội nhìn lại hệ giá trị cốt lõi: điều gì bạn thật sự tin tưởng và điều gì chỉ làm theo thói quen.'
    },
    'maj-06': {
      revLens: 'internalized',
      love: 'Sự đồng điệu chân thành và lựa chọn bước về phía nhau bằng cả trái tim lẫn sự thẳng thắn.',
      work: 'Một quyết định hợp tác hoặc chọn ngã rẽ nghề nghiệp đòi hỏi bạn chọn nơi phù hợp với đạo đức và đam mê thật.',
      inner: 'Hòa giải hai phần đối lập trong chính mình để lời nói, cảm xúc và hành động không còn giằng co.'
    },
    'maj-07': {
      revLens: 'blocked',
      love: 'Mối quan hệ cần thống nhất chung hướng đi; nếu một người chạy quá nhanh người kia dễ bị bỏ lại.',
      work: 'Đà tiến mạnh mẽ — giữ tay lái tập trung vào mục tiêu chính để vượt qua giai đoạn cạnh tranh hoặc di chuyển nhiều.',
      inner: 'Nội lực vững vàng giúp bạn đi xuyên qua xao động bên ngoài mà không mất phương hướng.'
    },
    'maj-08': {
      revLens: 'imbalance',
      love: 'Sự kiên nhẫn và bao dung mềm mại hóa giải căng thẳng tốt hơn bất kỳ cuộc tranh thắng thua nào.',
      work: 'Áp lực cao nhưng bạn đủ bản lĩnh xử lý êm đẹp nếu giữ được bình tĩnh và nhịp thở đều.',
      inner: 'Ôm lấy phần cảm xúc dễ tổn thương hoặc nóng nảy bên trong bằng lòng từ bi thay vì đè nén.'
    },
    'maj-09': {
      revLens: 'internalized',
      love: 'Một khoảng lùi yên tĩnh giúp bạn hiểu mình thật sự cần gì ở một người đồng hành trước khi mở cửa trở lại.',
      work: 'Làm việc độc lập, nghiên cứu sâu hoặc rà soát lại hướng đi cá nhân sẽ hiệu quả hơn họp hành ồn ào.',
      inner: 'Thời gian một mình chất lượng lúc này rất quý — ánh đèn nhỏ đủ soi bước kế tiếp là được.'
    },
    'maj-10': {
      revLens: 'blocked',
      love: 'Nhân duyên hoặc nhịp cảm xúc đang xoay chuyển sang một chương mới; giữ lòng cởi mở trước những gặp gỡ bất ngờ.',
      work: 'Thị trường hoặc cơ hội có biến động ngoài dự đoán — linh hoạt thích nghi sẽ giúp bạn bắt đúng nhịp sóng.',
      inner: 'Nhắc nhẹ rằng mọi trạng thái vui hay chùng xuống đều có chu kỳ; giữ tâm đứng yên tại trục giữa.'
    },
    'maj-11': {
      revLens: 'imbalance',
      love: 'Sự sòng phẳng, trung thực và lắng nghe công tâm cả hai phía sẽ gỡ bỏ những ấm ức âm thầm.',
      work: 'Hợp đồng, thỏa thuận, đánh giá hiệu quả hoặc tài chính cần minh bạch từng con số và trách nhiệm.',
      inner: 'Nhìn nhận bản thân công bằng: ghi nhận điều bạn đã làm tốt thay vì chỉ soi lỗi cũ.'
    },
    'maj-12': {
      revLens: 'blocked',
      love: 'Tạm ngưng thúc ép câu trả lời từ người khác; khi đổi góc nhìn, bạn sẽ hiểu lý do phía sau sự im lặng hoặc chậm trễ.',
      work: 'Dự án tạm chững là dịp quý để chỉnh lại chiến lược thay vì cố đâm đầu vào ngõ hẹp.',
      inner: 'Học cách buông tay khỏi nhu cầu kiểm soát kết quả ngay lập tức — sự sáng tỏ đang ủ âm thầm.'
    },
    'maj-13': {
      revLens: 'blocked',
      love: 'Khép lại một kiểu tương tác cũ kỹ để mối quan hệ đổi mới sâu sắc hơn, hoặc nhẹ nhàng bước ra khỏi điều đã hết duyên.',
      work: 'Thay đổi vai trò, cách làm cũ hoặc chuyển hướng công việc — buông chiếc áo chật để đón không gian mới.',
      inner: 'Lột xác lặng lẽ: tạm biệt một phiên bản cũ của bản thân với lòng biết ơn.'
    },
    'maj-14': {
      revLens: 'imbalance',
      love: 'Nhịp hòa hợp dịu dàng, biết nhường nhịn đúng chỗ và chữa lành những hiểu lầm nhỏ qua thời gian.',
      work: 'Phối hợp nhịp nhàng giữa các bên và phân bổ sức lực vừa tầm để đi đường dài không kiệt sức.',
      inner: 'Trạng thái cân bằng quý giá giữa lý trí và cảm xúc; giữ mọi thứ ở mức vừa đủ lành.'
    },
    'maj-15': {
      revLens: 'shadow',
      love: 'Nhìn rõ ranh giới giữa gắn bó yêu thương và sự lệ thuộc hoặc ghen tuông giữ chặt nhau vì bất an.',
      work: 'Cẩn trọng trước những cám dỗ lợi ích ngắn hạn hoặc áp lực tài chính khiến bạn đánh đổi bình yên.',
      inner: 'Nhận diện thói quen tự làm mình mệt mà không tự phán xét — sợi xích lỏng hơn bạn tưởng.'
    },
    'maj-16': {
      revLens: 'shadow',
      love: 'Một cuộc trò chuyện thẳng thắn hoặc biến cố nhỏ làm lộ ra điều vốn bị giấu lâu nay để hai người đối diện sự thật.',
      work: 'Cấu trúc không còn vững dễ lộ kẽ hở — dũng cảm sửa từ gốc thay vì vá víu tạm bợ.',
      inner: 'Khoảnh khắc vỡ lẽ giúp bạn thoát khỏi một niềm tin sai lệch đã giữ mình chật chội.'
    },
    'maj-17': {
      revLens: 'internalized',
      love: 'Cảm giác dịu lại và niềm tin ấm áp quay về sau giông bão; kết nối trở nên chân thành và nhẹ nhàng hơn.',
      work: 'Tín hiệu hồi phục dài hạn cho hướng đi bạn tâm huyết — cứ đều tay, kết quả tốt đang thành hình.',
      inner: 'Khoảng trời quang trong tâm trí giúp bạn thở sâu và tin rằng mình đang được nâng đỡ.'
    },
    'maj-18': {
      revLens: 'shadow',
      love: 'Cảm xúc nhạy cảm dễ dẫn tới hiểu nhầm lời nói của nhau; đừng vội suy diễn khi chưa hỏi rõ.',
      work: 'Thông tin còn vùng mờ hoặc nhiều yếu tố chưa lộ diện — kiểm chứng kỹ trước khi tin hoàn toàn.',
      inner: 'Nỗi lo lúc vắng lặng thường phóng đại hơn thực tế; cứ bước từng bước nhỏ tới khi sương tan.'
    },
    'maj-19': {
      revLens: 'imbalance',
      love: 'Sự ấm áp, rõ ràng và niềm vui giản dị khi ở cạnh nhau; không cần đoán ý vì mọi thứ đều chân thật.',
      work: 'Thành quả được nhìn nhận công khai, tinh thần sáng rõ và nguồn năng lượng tích cực lan tỏa.',
      inner: 'Cho phép mình mỉm cười trọn vẹn với những điều lành đang có ngay hôm nay.'
    },
    'maj-20': {
      revLens: 'internalized',
      love: 'Cơ hội tha thứ cho lỗi cũ của nhau hoặc quyết định rõ ràng xem hai người muốn bước sang chương nào.',
      work: 'Tổng kết những kinh nghiệm đã qua để bước vào vai trò mới xứng đáng với tầm vóc hiện tại.',
      inner: 'Tiếng gọi từ bên trong nhắc bạn thôi tự trách phiên bản ngày xưa và đứng dậy nhẹ lòng.'
    },
    'maj-21': {
      revLens: 'blocked',
      love: 'Cảm giác trọn vẹn, gắn kết chín muồi hoặc khép lại một vòng thử thách để bước sang giai đoạn vững vàng hơn.',
      work: 'Hoàn tất một chặng dự án quan trọng, mở rộng kết nối hoặc sẵn sàng cho cột mốc mới.',
      inner: 'Nhìn lại hành trình đã đi với sự trân trọng — bạn đã trưởng thành hơn rất nhiều.'
    },

    // --- WANDS (14) ---
    'wands-01': {
      revLens: 'blocked',
      love: 'Tia lửa thu hút mới hoặc làn gió hứng khởi hâm nóng lại sự quan tâm dành cho nhau.',
      work: 'Một ý tưởng sáng tạo hay lời mời bắt đầu dự án mới — bắt tay thử ngay khi nhiệt huyết còn tươi.',
      inner: 'Động lực tự nhiên đang trỗi dậy, nhắc bạn chăm cho ngọn lửa nhỏ của riêng mình.'
    },
    'wands-02': {
      revLens: 'blocked',
      love: 'Cân nhắc giữa giữ nhịp an toàn hiện tại hay mở lòng cho một bước tiến xa hơn.',
      work: 'Giai đoạn lập tầm nhìn và chọn hướng mở rộng dài hạn trước khi rời khỏi điểm tựa cũ.',
      inner: 'Bạn đang nhìn xa hơn giới hạn quen thuộc của chính mình.'
    },
    'wands-03': {
      revLens: 'blocked',
      love: 'Chờ tín hiệu hồi đáp hoặc cùng nhau nhìn về kế hoạch chung phía trước.',
      work: 'Những việc đã gửi đi bắt đầu có đà tiến triển, hợp tác mở rộng hoặc chờ tin tốt đường xa.',
      inner: 'Giữ sự kiên tâm tin vào hạt giống mình đã gieo thay vì sốt ruột đào lên xem mỗi ngày.'
    },
    'wands-04': {
      revLens: 'imbalance',
      love: 'Không khí chung vui, ấm cúng, dễ có dịp kỷ niệm hoặc cảm giác bình yên bên người thân.',
      work: 'Hoàn thành một cột mốc nhỏ đáng mừng cùng tập thể trước khi bước tiếp.',
      inner: 'Dành thời gian tận hưởng sự ổn định hiện tại và biết ơn những điểm tựa quanh mình.'
    },
    'wands-05': {
      revLens: 'internalized',
      love: 'Va chạm quan điểm nhỏ vì ai cũng muốn bảo vệ cái tôi — lắng nghe trước khi phản biện sẽ hạ nhiệt ngay.',
      work: 'Môi trường cạnh tranh hoặc nhiều ý kiến trái chiều giúp mài sắc phương án nếu không sa vào tranh cãi.',
      inner: 'Trong đầu có nhiều tiếng nói giằng co; chọn ra một việc cốt lõi để làm trước.'
    },
    'wands-06': {
      revLens: 'imbalance',
      love: 'Sự tự tin cởi mở giúp bạn tỏa sức hút tự nhiên và nhận được phản hồi tích cực.',
      work: 'Công sức bỏ ra được ghi nhận xứng đáng — đón nhận lời khen một cách đàng hoàng.',
      inner: 'Tự công nhận những bước tiến của bản thân thay vì mãi chạy theo tiêu chuẩn khắt khe.'
    },
    'wands-07': {
      revLens: 'imbalance',
      love: 'Bảo vệ ranh giới cá nhân lành mạnh mà không biến mọi góp ý thành cuộc đối đầu.',
      work: 'Giữ vững lập trường chuyên môn khi đứng trước áp lực hoặc sự nghi ngờ từ xung quanh.',
      inner: 'Bạn mạnh mẽ hơn mình nghĩ; chỉ cần chọn đúng điều thật sự đáng giữ.'
    },
    'wands-08': {
      revLens: 'blocked',
      love: 'Tin nhắn đến nhanh, cuộc hẹn bất ngờ hoặc cảm xúc tiến triển trôi chảy rõ rệt.',
      work: 'Tiến độ tăng tốc, thông tin thông suốt — phản hồi gọn và nắm bắt cơ hội kịp nhịp.',
      inner: 'Dòng suy nghĩ thông thoáng giúp bạn thoát khỏi cảm giác ì ạch mấy ngày qua.'
    },
    'wands-09': {
      revLens: 'imbalance',
      love: 'Từng có vết xước cũ nên hơi dè chừng khi mở lòng; cứ đi chậm đúng tốc độ bạn thấy an toàn.',
      work: 'Đã tới chặng gần cuối nên mệt là bình thường — giữ sức bền để đi nốt đoạn ngắn còn lại.',
      inner: 'Cho phép mình hạ bớt lớp giáp phòng vệ ở những nơi thực sự bình yên.'
    },
    'wands-10': {
      revLens: 'imbalance',
      love: 'Một bên có thể đang gánh hết phần lo toan khiến niềm vui chung nặng nề — hãy chia sẻ bớt.',
      work: 'Ôm quá nhiều đầu việc cùng lúc làm giảm hiệu suất; đã đến lúc ủy thác hoặc cắt bớt việc phụ.',
      inner: 'Đặt bớt gánh nặng trách nhiệm không thuộc về bạn xuống để thở nhẹ hơn.'
    },
    'wands-11': {
      revLens: 'imbalance',
      love: 'Sự háo hức khám phá, tin nhắn vui tươi hoặc làn gió mới mẻ chưa nặng tính ràng buộc.',
      work: 'Cơ hội học điều mới, thử nghiệm ý tưởng nhỏ với tâm thế cởi mở như ngày đầu.',
      inner: 'Nuôi lại sự tò mò hồn nhiên trước cuộc sống thay vì sợ mình chưa đủ giỏi.'
    },
    'wands-12': {
      revLens: 'imbalance',
      love: 'Nhiệt huyết cao và sự theo đuổi nồng nhiệt — lưu ý giữ sự bền bỉ chứ không chỉ bùng lên chốc lát.',
      work: 'Xông xáo giải quyết việc tồn đọng rất nhanh, hợp cho giai đoạn cần đột phá.',
      inner: 'Chuyển hóa năng lượng bồn chồn thành một hành động cụ thể thay vì chạy lòng vòng.'
    },
    'wands-13': {
      revLens: 'internalized',
      love: 'Sức hút đến từ sự độc lập, ấm áp và biết yêu bản thân đúng mực.',
      work: 'Tự tin dẫn dắt công việc bằng sự nhiệt tâm và phong thái đáng tin cậy.',
      inner: 'Tin vào trực giác kết hợp với bản lĩnh tự nhiên sẵn có bên trong bạn.'
    },
    'wands-14': {
      revLens: 'imbalance',
      love: 'Tình cảm đi cùng tinh thần bảo vệ và tầm nhìn dài hạn; tránh gia trưởng hoặc nóng vội.',
      work: 'Đứng ra cầm trịch bức tranh lớn, truyền lửa cho tập thể và ra quyết định dứt khoát.',
      inner: 'Lãnh đạo chính cuộc đời mình bằng tầm nhìn sáng và sự điềm tĩnh.'
    },

    // --- CUPS (14) ---
    'cups-01': {
      revLens: 'internalized',
      love: 'Trái tim rung động trong trẻo — một khởi đầu tình cảm hoặc khoảnh khắc yêu thương tràn đầy.',
      work: 'Cảm hứng sáng tạo và niềm yêu thích thật sự quay trở lại với điều bạn đang làm.',
      inner: 'Mở lòng đón nhận sự dịu dàng, chữa lành những khô cứng bằng lòng trắc ẩn.'
    },
    'cups-02': {
      revLens: 'imbalance',
      love: 'Sự gặp gỡ hai chiều bình đẳng, thấu hiểu và muốn lắng nghe nhau chân thành.',
      work: 'Hợp tác ăn ý một-một hoặc tìm được người cộng sự cùng chung tần số.',
      inner: 'Hòa giải với chính cảm xúc của mình để không còn tự trách hay khắt khe.'
    },
    'cups-03': {
      revLens: 'imbalance',
      love: 'Niềm vui sẻ chia cùng bạn bè, bầu không khí nhẹ nhõm hoặc gắn kết từ vòng tròn thân quen.',
      work: 'Tinh thần đồng đội tốt, ăn mừng kết quả chung hoặc mở rộng kết nối lành mạnh.',
      inner: 'Cho phép mình tìm đến những người khiến bạn cười thật lòng khi thấy nặng đầu.'
    },
    'cups-04': {
      revLens: 'internalized',
      love: 'Cảm giác hơi nguội hoặc chán nản vì quen thuộc khiến bạn bỏ lỡ thiện ý đang ở rất gần.',
      work: 'Tâm trạng thiếu hứng thú với việc lặp lại — thử đổi góc tiếp cận nhỏ xem sao.',
      inner: 'Ngẩng đầu lên một chút để nhận ra vẫn có những cơ hội lành mạnh đang chờ bạn để mắt.'
    },
    'cups-05': {
      revLens: 'internalized',
      love: 'Nỗi tiếc nuối chuyện cũ đang che mất khả năng cảm nhận điều tốt đẹp vẫn còn ở hiện tại.',
      work: 'Một hạng mục không như ý để lại bài học quý; phần nền tảng còn lại vẫn đủ để làm tiếp.',
      inner: 'Buồn cho trọn rồi nhẹ nhàng xoay người nhìn hai chiếc cốc vẫn đứng nguyên sau lưng.'
    },
    'cups-06': {
      revLens: 'blocked',
      love: 'Hơi ấm quen thuộc, kỷ niệm dịu dàng hoặc người cũ/cảm giác an toàn chân thành quay lại.',
      work: 'Khai thác lại thế mạnh từng làm bạn say mê hoặc sự hỗ trợ từ mối quan hệ lâu năm.',
      inner: 'Chăm sóc đứa trẻ bên trong bằng những niềm vui đơn giản, không vụ lợi.'
    },
    'cups-07': {
      revLens: 'shadow',
      love: 'Nhiều cảm xúc hoặc đối tượng/viễn cảnh lấp lánh khiến bạn dễ phân vân chưa chọn thật.',
      work: 'Nhiều ý tưởng hay nhưng cần chọn một phương án khả thi nhất để bắt tay làm thực tế.',
      inner: 'Tách giữa mong muốn thật sự và ảo ảnh do kỳ vọng vẽ ra.'
    },
    'cups-08': {
      revLens: 'blocked',
      love: 'Dũng cảm rời khỏi một kiểu kết nối hời hợt để tìm chiều sâu và sự chân thành hơn.',
      work: 'Đã qua giai đoạn thấy ổn bề ngoài nhưng bên trong không còn động lực — sẵn sàng tìm hướng mới.',
      inner: 'Rời vùng quen thuộc trong yên lặng để lớn lên cùng điều có ý nghĩa thật sự.'
    },
    'cups-09': {
      revLens: 'imbalance',
      love: 'Cảm giác thoải mái, đủ đầy và hài lòng với những gì hai người đang vun đắp.',
      work: 'Thành quả mang lại sự an tâm rõ rệt; biết thưởng cho mình sau nỗ lực.',
      inner: 'Thực hành lòng biết ơn với những điều giản dị đang làm bạn thấy đủ lúc này.'
    },
    'cups-10': {
      revLens: 'imbalance',
      love: 'Sự bình yên lâu dài, cảm giác thuộc về và muốn cùng nhau xây dựng mái ấm vững chãi.',
      work: 'Môi trường làm việc hài hòa, gắn bó dài lâu và mang lại niềm vui tinh thần.',
      inner: 'Cảm giác an trú ngay trong chính cuộc sống thường nhật của mình.'
    },
    'cups-11': {
      revLens: 'internalized',
      love: 'Lời nhắn dễ thương, rung động nhẹ nhàng hoặc một lời xin lỗi chân thành.',
      work: 'Ý tưởng nghệ thuật mới mẻ, sự nhạy bén cảm nhận nhu cầu tinh tế của người khác.',
      inner: 'Cho phép nét nhạy cảm của mình được cất lời qua viết, vẽ, nhạc hoặc tâm sự.'
    },
    'cups-12': {
      revLens: 'imbalance',
      love: 'Cử chỉ lãng mạn, lời mời hẹn ấm áp và nhịp tiếp cận dịu dàng đầy thiện chí.',
      work: 'Theo đuổi công việc có lý tưởng và thẩm mỹ; nhớ neo thêm kế hoạch thực tế.',
      inner: 'Lắng nghe tiếng gọi trái tim nhưng vẫn giữ đôi chân bước đi vững vàng.'
    },
    'cups-13': {
      revLens: 'internalized',
      love: 'Sự thấu cảm sâu sắc và dịu dàng tạo nên bến đỗ an toàn cho người ở cạnh.',
      work: 'Trực giác nghề nghiệp tốt, lắng nghe tinh tế giúp xử lý khéo các tình huống con người.',
      inner: 'Giữ chiếc nắp bình yên cho trái tim mình để không hút hết mệt mỏi của người khác.'
    },
    'cups-14': {
      revLens: 'internalized',
      love: 'Tình cảm chín chắn, điềm đạm và biết giữ bình tĩnh ngay cả khi có sóng gió.',
      work: 'Xử lý áp lực và điều phối con người bằng sự điềm tĩnh, công tâm và nhân hậu.',
      inner: 'Làm chủ cảm xúc không phải bằng kìm nén, mà bằng sự bao dung trưởng thành.'
    },

    // --- SWORDS (14) ---
    'swords-01': {
      revLens: 'blocked',
      love: 'Một cuộc nói chuyện thẳng thắn giúp tháo bỏ hiểu lầm và nhìn rõ lòng nhau.',
      work: 'Ý tưởng sắc bén, quyết định dứt khoát và giải pháp rõ ràng cắt qua sự rối rắm.',
      inner: 'Khoảnh khắc sáng rõ trong tâm trí khi bạn dám nhìn thẳng vào sự thật.'
    },
    'swords-02': {
      revLens: 'blocked',
      love: 'Hai bên giữ im lặng phòng thủ để tránh cãi vã, nhưng sự né tránh cũng làm xa nhau.',
      work: 'Đang tạm hoãn một quyết định khó — thu thập đủ dữ kiện rồi chọn một hướng rõ ràng.',
      inner: 'Tháo dần lớp băng che mắt để không bị mắc kẹt trong thế giằng co mãi.'
    },
    'swords-03': {
      revLens: 'internalized',
      love: 'Vết nhói lòng hoặc lời nói thật làm buồn, nhưng cần được gọi tên để vết thương lành sạch.',
      work: 'Sự thất vọng khi kế hoạch không thành — cho phép mình buồn ngắn gọn rồi rút kinh nghiệm.',
      inner: 'Nước mắt hoặc sự thừa nhận trung thực giúp rửa trôi nỗi ấm ức đè nén lâu ngày.'
    },
    'swords-04': {
      revLens: 'blocked',
      love: 'Cả hai cần một khoảng nghỉ yên tĩnh để hạ nhiệt trước khi tiếp tục bàn chuyện lớn.',
      work: 'Tạm ngắt việc, ngủ đủ giấc và để đầu óc hồi sức thay vì cố vắt kiệt sáng tạo.',
      inner: 'Nghỉ ngơi thật sự là một phần của hành trình, không phải sự trì trệ.'
    },
    'swords-05': {
      revLens: 'shadow',
      love: 'Tránh biến bất đồng thành cuộc thi xem ai lý lẽ sắc hơn — giữ tôn trọng quan trọng hơn thắng thua.',
      work: 'Cạnh tranh căng thẳng hoặc bất công nhỏ; chọn trận đánh đáng sức và giữ phẩm giá.',
      inner: 'Buông bớt nhu cầu phải chứng minh mình luôn đúng với mọi người.'
    },
    'swords-06': {
      revLens: 'blocked',
      love: 'Cùng nhau hoặc tự mình rời khỏi giai đoạn căng thẳng để tiến về vùng nước bình lặng hơn.',
      work: 'Chuyển giao dự án, đổi môi trường hoặc chuyển cách làm nhẹ đầu hơn trước.',
      inner: 'Quá trình hồi phục diễn ra từ tốn; lòng có thể còn vương nhưng hướng đi là đúng.'
    },
    'swords-07': {
      revLens: 'shadow',
      love: 'Kiểm tra xem có điều gì đang bị giấu nhẹm hoặc né nói thẳng vì sợ phản ứng.',
      work: 'Cần chiến lược khéo léo bảo vệ thành quả, đồng thời minh bạch trong các thỏa thuận chính.',
      inner: 'Trung thực với động cơ thật của bản thân thay vì tự tìm lý do biện minh.'
    },
    'swords-08': {
      revLens: 'internalized',
      love: 'Nỗi sợ bị tổn thương khiến bạn tự khóa mình lại dù cánh cửa mở lòng vẫn ở ngay đó.',
      work: 'Cảm giác bế tắc chủ yếu đến từ suy nghĩ "không thể làm khác" — thử hỏi xin thêm góc nhìn.',
      inner: 'Nhận ra hàng rào quanh mình không có khóa; bước một bước nhỏ sẽ thấy lối ra.'
    },
    'swords-09': {
      revLens: 'internalized',
      love: 'Lo âu tự suy diễn lúc đêm khuya làm chuyện nhỏ hóa lớn — hỏi thẳng sẽ nhẹ đầu hơn nhiều.',
      work: 'Áp lực và sợ sai khiến mất ngủ; chia nhỏ nỗi lo ra giấy để giải quyết từng phần vào ban ngày.',
      inner: 'Tách giữa sự thật đang xảy ra và những kịch bản lo sợ chỉ tồn tại trong đầu.'
    },
    'swords-10': {
      revLens: 'blocked',
      love: 'Một chu kỳ mệt mỏi hoặc hy vọng không còn phù hợp đã khép lại dứt khoát để bạn được nhẹ lòng.',
      work: 'Chấm dứt cách làm cũ gây kiệt sức; điểm đáy cũng là lúc ánh sáng bình minh bắt đầu lên.',
      inner: 'Thở phào vì điều tệ nhất đã qua — từ hôm nay mọi bước đều là đi lên.'
    },
    'swords-11': {
      revLens: 'imbalance',
      love: 'Muốn tìm hiểu kỹ suy nghĩ của nhau nhưng nhớ hỏi bằng sự tò mò dịu dàng thay vì tra vấn.',
      work: 'Nhạy bén nắm bắt thông tin, học nhanh và đặt những câu hỏi sắc sảo.',
      inner: 'Giữ tâm trí tỉnh táo, ham học hỏi nhưng tránh vội kết luận khi chưa đủ thông tin.'
    },
    'swords-12': {
      revLens: 'imbalance',
      love: 'Nói chuyện thẳng và nhanh — cẩn thận kẻo tốc độ lời nói làm đối phương chưa kịp lắng nghe.',
      work: 'Quyết đoán giải quyết gọn việc cấp bách với tốc độ và sự tập trung cao.',
      inner: 'Hướng sự sắc bén của lý trí vào giải pháp thay vì tự thúc ép mình quá gắt.'
    },
    'swords-13': {
      revLens: 'shadow',
      love: 'Trân trọng ranh giới rõ ràng và sự trung thực, nhưng vẫn chừa khoảng ấm áp cho cảm xúc.',
      work: 'Tư duy độc lập, đánh giá khách quan và giao tiếp chuyên nghiệp minh bạch.',
      inner: 'Sự từng trải giúp bạn sáng suốt nói "không" với những điều không còn phù hợp.'
    },
    'swords-14': {
      revLens: 'imbalance',
      love: 'Đề cao sự tôn trọng, lý trí vững và cam kết rõ ràng trong cách đồng hành.',
      work: 'Tầm nhìn chiến lược, giữ nguyên tắc công tâm và ra quyết định dựa trên dữ kiện chuẩn.',
      inner: 'Cân bằng giữa cái đầu lạnh sáng suốt và lòng tôn trọng cảm xúc con người.'
    },

    // --- PENTACLES (14) ---
    'pentacles-01': {
      revLens: 'blocked',
      love: 'Cơ hội xây dựng kết nối thực tế, chân thành và có thể tin tưởng lâu dài.',
      work: 'Khởi đầu thuận lợi cho công việc, thu nhập, đầu tư hoặc dự án có giá trị cầm nắm được.',
      inner: 'Bắt đầu một thói quen lành mạnh cho sức khỏe và không gian sống ngay hôm nay.'
    },
    'pentacles-02': {
      revLens: 'imbalance',
      love: 'Giữ nhịp cân bằng giữa thời gian riêng, công việc và sự quan tâm dành cho người thương.',
      work: 'Xoay xở linh hoạt nhiều đầu việc hoặc dòng tiền cùng lúc — ưu tiên việc gấp trước.',
      inner: 'Uyển chuyển thích nghi với thay đổi từng ngày mà không quá căng thẳng.'
    },
    'pentacles-03': {
      revLens: 'imbalance',
      love: 'Cùng nhau vun đắp từng việc nhỏ để mối quan hệ ngày càng vững chắc.',
      work: 'Hợp tác chuyên môn ăn ý, trau chuốt tay nghề và nhận phản hồi xây dựng.',
      inner: 'Kiên nhẫn xây từng viên gạch nền tảng thay vì mong công trình hoàn thiện sau một đêm.'
    },
    'pentacles-04': {
      revLens: 'shadow',
      love: 'Ôm giữ vì sợ mất có thể làm không khí hơi ngột ngạt — tin tưởng mở ra không gian thở.',
      work: 'Quản lý tài chính chặt chẽ, tiết kiệm tốt; chú ý đừng ngại đầu tư cho điều thật đáng.',
      inner: 'Nhìn lại xem mình đang giữ chặt điều gì vì trân trọng hay vì sợ thiếu thốn.'
    },
    'pentacles-05': {
      revLens: 'blocked',
      love: 'Cảm giác tủi thân hoặc cô đơn ngay cả khi ở cạnh nhau — hãy mở lời tìm hơi ấm thay vì im lặng chịu đựng.',
      work: 'Giai đoạn tài chính hoặc nguồn lực hơi eo hẹp tạm thời; đừng ngại tìm sự hỗ trợ thực tế.',
      inner: 'Ngẩng đầu nhìn lên ô cửa sáng ấm ngay bên cạnh — bạn không hề đơn độc.'
    },
    'pentacles-06': {
      revLens: 'imbalance',
      love: 'Sự sẻ chia công bằng: cả hai đều được quan tâm và đều thoải mái khi nhận lại.',
      work: 'Trao đổi giá trị sòng phẳng, được hỗ trợ đúng lúc hoặc có điều kiện giúp đỡ người khác.',
      inner: 'Học cách đón nhận thiện ý của cuộc đời với sự tự trọng và biết ơn.'
    },
    'pentacles-07': {
      revLens: 'imbalance',
      love: 'Mối quan hệ cần thời gian chín tự nhiên; kiên nhẫn chăm chút thay vì đòi kết quả tức thì.',
      work: 'Tạm dừng đánh giá tiến độ đầu tư dài hạn để điều chỉnh cách chăm cho hiệu quả hơn.',
      inner: 'Tin vào quá trình lớn lên âm thầm của chính mình qua từng tuần.'
    },
    'pentacles-08': {
      revLens: 'imbalance',
      love: 'Thể hiện tình cảm bằng sự chăm chỉ, đều đặn quan tâm mỗi ngày hơn là lời hoa mỹ.',
      work: 'Tập trung rèn tay nghề, hoàn thiện từng chi tiết nhỏ sẽ tạo uy tín bền vững.',
      inner: 'Tìm thấy sự tĩnh tâm trong việc chăm chú làm tốt một việc giản dị trước mặt.'
    },
    'pentacles-09': {
      revLens: 'internalized',
      love: 'Đứng vững độc lập và biết tự tạo niềm vui giúp bạn bước vào tình yêu từ sự đủ đầy.',
      work: 'Tự chủ tài chính, tận hưởng thành quả lao động bằng sự thanh lịch khiêm nhường.',
      inner: 'Trân trọng khoảng không gian riêng tư nơi bạn hoàn toàn thoải mái làm chính mình.'
    },
    'pentacles-10': {
      revLens: 'imbalance',
      love: 'Hướng tới sự gắn bó bền vững, hòa hợp với gia đình và nền tảng chung dài lâu.',
      work: 'Thành tựu ổn định lâu dài, xây dựng uy tín và giá trị bền vững theo năm tháng.',
      inner: 'Cảm giác có gốc rễ vững vàng nâng đỡ bạn qua mọi biến động ngắn hạn.'
    },
    'pentacles-11': {
      revLens: 'blocked',
      love: 'Sự quan tâm chân thành, chậm rãi và nghiêm túc tìm hiểu từng bước thực tế.',
      work: 'Tâm thế học hỏi nghiêm túc một kỹ năng mới, lập kế hoạch rõ ràng từ bước cơ bản.',
      inner: 'Nuôi dưỡng kỷ luật nhẹ nhàng qua những thói quen nhỏ thực hiện được ngay hôm nay.'
    },
    'pentacles-12': {
      revLens: 'blocked',
      love: 'Sự chung thủy, đáng tin và hiện diện đều đặn khiến người bên cạnh thấy an lòng.',
      work: 'Tiến độ chậm nhưng cực kỳ chắc tay, giữ chữ tín và làm việc tới nơi tới chốn.',
      inner: 'Kiên trì bền bỉ sẽ đưa bạn đi xa hơn những cơn bùng nổ ngắn ngủi.'
    },
    'pentacles-13': {
      revLens: 'internalized',
      love: 'Chăm sóc người thương bằng sự ấm áp đời thường, thực tế và bao dung.',
      work: 'Quản lý công việc và tài chính chu toàn, tạo cảm giác an tâm cho mọi người xung quanh.',
      inner: 'Chăm cơ thể khỏe, nhà cửa gọn gàng — nền tảng vật chất êm ấm sẽ nuôi dưỡng tinh thần.'
    },
    'pentacles-14': {
      revLens: 'shadow',
      love: 'Đem lại cảm giác an toàn, vững chãi và bảo bọc có trách nhiệm.',
      work: 'Vững tay chèo lái tài chính, sự nghiệp chín muồi và quản trị nguồn lực khôn ngoan.',
      inner: 'Tự tin vào giá trị thực mình đã gây dựng mà không cần phô trương.'
    }
  };

  app._CARD_CONTEXTS = CARD_CONTEXTS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CARD_CONTEXTS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
