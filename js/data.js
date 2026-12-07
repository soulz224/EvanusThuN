/* ==========================================================================
   EVANUS Tourism Solution Dataset — Nam Trung Bộ, Tây Nguyên & Miền Nam
   ========================================================================== */

window.VN_DATA = {
  contact: {
    phone: '0924108708',
    phoneDisplay: '0924 108 708',
    zalo: '0924108708',
    facebook: 'https://www.facebook.com/evanustourismsolutions',
    instagram: 'https://www.instagram.com/'
  },

  languages: [
    { code: 'VI', name: 'Tiếng Việt', native: 'Tiếng Việt' }
  ],

  citiesWeather: [
    { name: 'Hồ Chí Minh', temp: '28°C', cond: 'Nắng nhẹ, gió mát', icon: 'sun' },
    { name: 'Nha Trang', temp: '27°C', cond: 'Biển êm, nắng ấm', icon: 'sun' },
    { name: 'Buôn Ma Thuột', temp: '23°C', cond: 'Cao nguyên nắng dịu', icon: 'cloud-sun' },
    { name: 'Đà Lạt', temp: '18°C', cond: 'Se lạnh, sương sớm', icon: 'cloud' },
    { name: 'Vũng Tàu', temp: '27°C', cond: 'Gió biển mát mẻ', icon: 'sun' },
    { name: 'Phú Quốc', temp: '29°C', cond: 'Biển xanh, nắng rực rỡ', icon: 'sun' },
    { name: 'Cần Thơ', temp: '28°C', cond: 'Nắng ấm sông nước', icon: 'cloud-sun' }
  ],

  heroSlides: [
    {
      id: 'slide-1',
      type: 'image',
      kicker: 'EVANUS TOURISM SOLUTION',
      titleGold: 'Hành trình Phương Nam',
      titleWhite: 'Nam Trung Bộ & Tây Nguyên',
      subtitle: 'Chuyên tour Nha Trang, Buôn Ma Thuột, Đà Lạt, Vũng Tàu, TP. Hồ Chí Minh, Phú Quốc và vùng Đồng bằng sông Cửu Long trọn gói, chất lượng cao.',
      ctaLabel: 'Khám phá điểm đến',
      ctaRoute: '#/diem-den',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1'
    },
    {
      id: 'slide-2',
      type: 'image',
      kicker: 'ĐẠI NGÀN & BIỂN XANH 2026',
      titleGold: 'Buôn Ma Thuột · Đà Lạt · Nha Trang',
      titleWhite: 'Sắc xanh cao nguyên & biển đảo',
      subtitle: 'Hành trình kết nối thủ phủ cà phê Đắk Lắk, cao nguyên hoa Đà Lạt và vịnh biển Nha Trang tuyệt đẹp.',
      ctaLabel: 'Xem lịch trình',
      ctaRoute: '#/lich-trinh',
      image: './images/nha-trang-vinh-bien.jpg'
    },
    {
      id: 'slide-4',
      type: 'video',
      kicker: 'TP.HCM · VŨNG TÀU · MIỀN TÂY',
      titleGold: 'Phú Quốc & Sông nước Cửu Long',
      titleWhite: 'Sống trọn từng khoảnh khắc',
      subtitle: 'Từ phố biển Vũng Tàu, TP. Hồ Chí Minh năng động đến chợ nổi Cần Thơ và Đảo Ngọc Phú Quốc.',
      ctaLabel: 'Lập kế hoạch ngay',
      ctaRoute: '#/ai-planner',
      video: 'https://images.vietnam.travel/2026-10/Welcome%20to%20VN%2030s%20%281%29.mp4',
      poster: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P'
    }
  ],

  regions: [
    {
      id: 'nam-trung-bo-tay-nguyen',
      name: 'Nam Trung Bộ & Tây Nguyên',
      shortName: 'Nam Trung Bộ & Tây Nguyên',
      desc: 'Tuyến du lịch thế mạnh của EVANUS: vịnh biển Nha Trang ngập nắng, thủ phủ cà phê Buôn Ma Thuột, cao nguyên hoa Đà Lạt và đại ngàn Tây Nguyên hùng vĩ.',
      provinces: [
        { name: 'Nha Trang (Khánh Hòa)', slug: 'nha-trang' },
        { name: 'Buôn Ma Thuột (Đắk Lắk)', slug: 'buon-ma-thuot' },
        { name: 'Đà Lạt (Lâm Đồng)', slug: 'da-lat' },
        { name: 'Gia Lai', slug: 'buon-ma-thuot' },
        { name: 'Quảng Ngãi', slug: 'nha-trang' }
      ],
      gallery: [
        './images/nha-trang-vinh-bien.jpg',
        './images/da-lat-san-may.jpg',
        './images/nha-trang-thap-tram-huong.webp',
        './images/da-lat-quang-truong-lam-vien.jpg',
        './images/nha-trang-thap-ba-ponagar.jpg'
      ]
    },
    {
      id: 'dong-nam-bo',
      name: 'Đông Nam Bộ',
      shortName: 'Đông Nam Bộ',
      desc: 'Khám phá TP. Hồ Chí Minh năng động, phố biển Vũng Tàu – Hồ Tràm, quần đảo Côn Đảo, rừng quốc gia Nam Cát Tiên và núi Bà Đen Tây Ninh.',
      provinces: [
        { name: 'Thành phố Hồ Chí Minh', slug: 'ho-chi-minh-city' },
        { name: 'Vũng Tàu', slug: 'vung-tau' },
        { name: 'Đồng Nai', slug: 'dong-nai' },
        { name: 'Tây Ninh', slug: 'ho-chi-minh-city' }
      ],
      gallery: [
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2018-10/danang%20travel%20guide.jpg?itok=GirnBHLp'
      ]
    },
    {
      id: 'dong-bang-song-cuu-long',
      name: 'Đồng bằng sông Cửu Long',
      shortName: 'Đồng bằng sông Cửu Long',
      desc: 'Khám phá chợ nổi Cái Răng Cần Thơ, các cù lao miệt vườn cây trái, Đất Mũi Cà Mau, rừng tràm Trà Sư và thiên đường biển đảo Phú Quốc.',
      provinces: [
        { name: 'Phú Quốc (An Giang)', slug: 'phu-quoc' },
        { name: 'Cần Thơ', slug: 'can-tho' },
        { name: 'Cà Mau', slug: 'ca-mau' },
        { name: 'Vĩnh Long', slug: 'can-tho' },
        { name: 'Đồng Tháp', slug: 'can-tho' }
      ],
      gallery: [
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-10/2d220d16866e6b2d01e5289ff9c34d7e68ebadec.jpg?itok=Y1a04p2w',
        'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-06/visitvietnam-3.jpg?itok=76-AgMhI'
      ]
    }
  ],

  destinations: [
    {
      slug: 'nha-trang',
      name: 'Nha Trang (Khánh Hòa)',
      regionId: 'nam-trung-bo-tay-nguyen',
      regionName: 'Nam Trung Bộ & Tây Nguyên',
      isTop: true,
      image: './images/nha-trang-vinh-bien.jpg',
      gallery: [
        { src: './images/nha-trang-vinh-bien.jpg', caption: 'Toàn cảnh Vịnh Nha Trang xanh ngọc bích nhìn từ trên cao' },
        { src: './images/nha-trang-thap-tram-huong.webp', caption: 'Tháp Trầm Hương & cung đường biển Trần Phú sầm uất' },
        { src: './images/nha-trang-thap-ba-ponagar.jpg', caption: 'Quần thể di tích Tháp Bà Ponagar cổ kính bên sông Cái' },
        { src: './images/nha-trang-binh-minh.jpg', caption: 'Đón bình minh rực rỡ trên bãi biển Nha Trang' }
      ],
      tagline: 'Thành phố biển quyến rũ bậc nhất Nam Trung Bộ với vịnh Nha Trang xanh ngọc, Tháp Bà Ponagar cổ kính và tổ hợp giải trí Hòn Tre.',
      bestTime: 'Tháng 1 – Tháng 9 (nắng đẹp, biển lặng trong xanh, lý tưởng lặn ngắm san hô).',
      weather: 'Khí hậu ôn hòa 25°C – 29°C, hơn 300 ngày nắng mỗi năm.',
      transport: 'Sân bay Quốc tế Cam Ranh (35 phút về trung tâm), tàu hỏa Bắc – Nam, cao tốc TP.HCM – Nha Trang (chỉ 5 giờ).',
      about: 'Nha Trang sở hữu một trong những vịnh biển đẹp nhất thế giới với hàng chục hòn đảo lớn nhỏ như Hòn Mun, Hòn Tằm, Hòn Tre và vịnh Ninh Vân yên bình. Du khách có thể trải nghiệm tắm bùn khoáng nóng, lặn biển ngắm san hô và thưởng thức hải sản tươi ngon bên bờ biển Trần Phú.',
      sights: ['VinWonders Nha Trang & Đảo Hòn Tre', 'Tháp Bà Ponagar & Chùa Long Sơn', 'Khu bảo tồn biển Hòn Mun', 'Vịnh Ninh Vân & Hang Rái – Vĩnh Hy'],
      experiences: ['Tour 3 đảo cano lặn ngắm san hô', 'Tắm bùn khoáng nóng I-Resort / Tháp Bà', 'Đi cáp treo vượt biển ngắm toàn cảnh vịnh', 'Ngắm bình minh trên đường biển Trần Phú'],
      flavors: ['Bún cá sứa Nha Trang', 'Nem nướng Ninh Hòa', 'Bánh căn hải sản', 'Yến sào Khánh Hòa & Hải sản tươi sống'],
      tips: [
        { title: 'Kết hợp tuyến Nha Trang – Đà Lạt', desc: 'Hai thành phố chỉ cách nhau 135 km qua đèo Khánh Lê, rất được yêu thích theo combo Biển & Hoa.' },
        { title: 'Đi tour đảo buổi sáng', desc: 'Nước biển tại Hòn Mun trong nhất từ 8:00 đến 12:00 trưa.' },
        { title: 'Di chuyển cao tốc mới', desc: 'Tuyến cao tốc TP.HCM – Nha Trang giúp rút ngắn thời gian đi xe còn khoảng 4.5 – 5 tiếng.' }
      ],
      nearby: ['da-lat', 'buon-ma-thuot', 'vung-tau']
    },
    {
      slug: 'buon-ma-thuot',
      name: 'Buôn Ma Thuột (Đắk Lắk)',
      regionId: 'nam-trung-bo-tay-nguyen',
      regionName: 'Nam Trung Bộ & Tây Nguyên',
      isTop: true,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
      tagline: 'Thủ phủ Cà phê Việt Nam giữa đại ngàn Tây Nguyên với thác Dray Nur hùng vĩ, hồ Lắk thơ mộng và văn hóa Cồng chiêng đặc sắc.',
      bestTime: 'Tháng 11 – Tháng 4 (mùa khô, hoa dã quỳ nở vàng và mùa hoa cà phê trắng tinh khôi tháng 2–3).',
      weather: 'Mát mẻ 21°C – 26°C, không khí cao nguyên trong lành.',
      transport: 'Sân bay Buôn Ma Thuột (cách trung tâm 15 phút), xe giường nằm / limousine từ TP.HCM (7 giờ) và Nha Trang (3.5 giờ).',
      about: 'Là trụ sở chính của EVANUS Tourism Solution, Buôn Ma Thuột mang nét đẹp phóng khoáng của đại ngàn Tây Nguyên. Du khách sẽ được thưởng thức ly cà phê Robusta nguyên bản tại Bảo tàng Thế giới Cà phê, chiêm ngưỡng cụm thác Dray Nur – Dray Sáp kỳ vĩ và trải nghiệm văn hóa nhà dài Êđê bên hồ Lắk.',
      sights: ['Bảo tàng Thế giới Cà phê', 'Thác Dray Nur & Thác Gia Long', 'Hồ Lắk & Buôn Đôn', 'Cụm Đá Voi Mẹ Yang Tao & Chùa Sắc Tứ Khải Đoan'],
      experiences: ['Khám phá Làng Cà phê Trung Nguyên & thưởng thức cà phê đặc sản', 'Đi thuyền độc mộc trên hồ Lắk lúc hoàng hôn', 'Giao lưu Không gian Văn hóa Cồng chiêng Tây Nguyên', 'Trekking nhẹ và cắm trại bên thác Dray Nur'],
      flavors: ['Bún đỏ Buôn Ma Thuột', 'Gà nướng cơm lam Bản Đôn', 'Lẩu cá lăng sông Sêrêpốk', 'Cà phê Robusta rang mộc & Bơ sáp Đắk Lắk'],
      tips: [
        { title: 'Mùa hoa cà phê trắng tháng 2–3', desc: 'Khắp các rẫy cà phê ngoại ô nở hoa trắng muốt và tỏa hương thơm ngát tuyệt đẹp.' },
        { title: 'Kết nối Buôn Ma Thuột – Đà Lạt', desc: 'Cung đường quốc lộ 27 đi ngang hồ Lắk mang lại cảnh quan núi rừng ngoạn mục.' },
        { title: 'Đặt tour bản địa cùng EVANUS', desc: 'Văn phòng trụ sở chính tại 11 Lê Lai sẵn sàng hỗ trợ lịch trình riêng cho đoàn và gia đình.' }
      ],
      nearby: ['da-lat', 'nha-trang', 'dong-nai']
    },
    {
      slug: 'da-lat',
      name: 'Đà Lạt (Lâm Đồng)',
      regionId: 'nam-trung-bo-tay-nguyen',
      regionName: 'Nam Trung Bộ & Tây Nguyên',
      isTop: true,
      image: './images/da-lat-san-may.jpg',
      gallery: [
        { src: './images/da-lat-quang-truong-lam-vien.jpg', caption: 'Quảng trường Lâm Viên & Bông hoa Dã Quỳ bên Hồ Xuân Hương' },
        { src: './images/da-lat-ho-tuyen-lam.jpg', caption: 'Hồ Tuyền Lâm xanh ngắt giữa rừng thông đại ngàn' },
        { src: './images/da-lat-nha-tho-con-ga.jpg', caption: 'Nhà thờ Con Gà — dấu ấn kiến trúc Pháp cổ kính giữa lòng Đà Lạt' },
        { src: './images/da-lat-toan-canh.jpg', caption: 'Toàn cảnh thành phố Đà Lạt thơ mộng trong nắng sớm cao nguyên' },
        { src: './images/da-lat-thung-lung-tinh-yeu.webp', caption: 'Thung Lũng Tình Yêu xanh mát giữa đồi thông Đà Lạt' },
        { src: './images/da-lat-san-may.jpg', caption: 'Bình minh săn mây bồng bềnh trên phố núi Đà Lạt' }
      ],
      tagline: 'Thành phố ngàn hoa giữa cao nguyên Lâm Viên sương mù, nổi tiếng với rừng thông, kiến trúc Pháp cổ và khí hậu ôn hòa quanh năm.',
      bestTime: 'Tháng 10 – Tháng 4 (mùa hoa dã quỳ, mai anh đào và nắng vàng se lạnh).',
      weather: 'Se lạnh dễ chịu 15°C – 22°C quanh năm.',
      transport: 'Sân bay Liên Khương (cách trung tâm 30 phút), xe limousine cao tốc từ TP. Hồ Chí Minh và Nha Trang.',
      about: 'Đà Lạt quyến rũ du khách bởi hồ Xuân Hương thơ mộng, những đồi chè Cầu Đất bạt ngàn mây trắng và các biệt thự cổ ẩn mình dưới tán thông. Đây cũng là điểm đến lý tưởng cho du lịch nghỉ dưỡng, săn mây bình minh và thưởng thức cà phê Arabica cao nguyên.',
      sights: ['Hồ Xuân Hương & Quảng trường Lâm Viên', 'Đồi chè Cầu Đất', 'Hồ Tuyền Lâm & Thiền viện Trúc Lâm', 'Đỉnh Lang Biang'],
      experiences: ['Săn mây bình minh trên đồi chè Cầu Đất', 'Chèo kayak trên hồ Tuyền Lâm', 'Check-in nhà ga xe lửa cổ & Dinh Bảo Đại', 'Thưởng thức cà phê rang xay tại nông trại'],
      flavors: ['Bánh mì xíu mại', 'Lẩu gà lá é', 'Bánh tráng nướng Đà Lạt', 'Sữa đậu nành nóng & Dâu tây tươi'],
      tips: [
        { title: 'Chuẩn bị áo ấm', desc: 'Nhiệt độ ban đêm ở Đà Lạt có thể xuống dưới 15°C.' },
        { title: 'Đặt phòng sớm cuối tuần', desc: 'Đà Lạt luôn đông khách vào dịp cuối tuần và mùa hoa mai anh đào.' }
      ],
      nearby: ['buon-ma-thuot', 'nha-trang', 'dong-nai']
    },
    {
      slug: 'vung-tau',
      name: 'Vũng Tàu',
      regionId: 'dong-nam-bo',
      regionName: 'Đông Nam Bộ',
      isTop: true,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-06/visitvietnam-3.jpg?itok=76-AgMhI',
      tagline: 'Phố biển nghỉ dưỡng cuối tuần lý tưởng gần TP.HCM với Bãi Sau, tượng Chúa Kitô, Hồ Tràm sang trọng và cầu nối ra Côn Đảo.',
      bestTime: 'Quanh năm; đẹp nhất mùa khô từ Tháng 11 – Tháng 4 (trời trong xanh, biển êm).',
      weather: 'Nắng ấm 26°C – 30°C, gió biển mát rượi.',
      transport: 'Cao tốc TP.HCM – Long Thành – Dầu Giây (chỉ 2 giờ xe), tàu cao tốc cánh ngầm từ Bến Bạch Đằng.',
      about: 'Vũng Tàu và dải ven biển Long Hải – Hồ Tràm là lựa chọn hàng đầu cho kỳ nghỉ ngắn ngày, team-building doanh nghiệp và nghỉ dưỡng resort 5 sao. Từ đỉnh Núi Nhỏ với tượng Chúa Kitô giang tay, ngọn hải đăng cổ kính đến cung đường ven biển Phước Hải tuyệt đẹp.',
      sights: ['Tượng Chúa Kitô Vua & Ngọn Hải đăng Vũng Tàu', 'Bãi Sau (Thùy Vân) & Bãi Trước', 'Cung đường biển Hồ Tràm – Bình Châu', 'Quần đảo Côn Đảo & Bến tàu cao tốc'],
      experiences: ['Nghỉ dưỡng resort & chơi golf tại Hồ Tràm', 'Tắm khoáng nóng tại suối nước nóng Bình Châu', 'Đi cáp treo Hồ Mây ngắm toàn cảnh phố biển', 'Thưởng thức hải sản tươi sống làng chài Phước Hải'],
      flavors: ['Bánh khọt Gốc Vú Sữa', 'Lẩu cá đuối Vũng Tàu', 'Bánh bông lan trứng muối', 'Hàu nướng phô mai & Ghẹ hấp'],
      tips: [
        { title: 'Ngắm hoàng hôn Bãi Dâu & Mũi Nghinh Phong', desc: 'Cổng trời Mũi Nghinh Phong là góc chụp ảnh biển nổi tiếng nhất Vũng Tàu.' },
        { title: 'Kết hợp Hồ Tràm – Bình Châu', desc: 'Chỉ cách trung tâm Vũng Tàu 35 phút chạy xe qua cung đường ven biển.' }
      ],
      nearby: ['ho-chi-minh-city', 'dong-nai', 'phu-quoc']
    },
    {
      slug: 'ho-chi-minh-city',
      name: 'Thành phố Hồ Chí Minh',
      regionId: 'dong-nam-bo',
      regionName: 'Đông Nam Bộ',
      isTop: true,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
      tagline: 'Đô thị năng động bậc nhất Việt Nam nơi kiến trúc Đông Dương giao hòa cùng những tòa tháp hiện đại và ẩm thực 24/7.',
      bestTime: 'Tháng 12 – Tháng 4 (mùa khô, nắng ráo, thuận tiện tham quan và kết nối đi miền Tây, Vũng Tàu).',
      weather: 'Nhiệt độ trung bình 27°C – 32°C quanh năm.',
      transport: 'Sân bay Quốc tế Tân Sơn Nhất, tuyến Metro số 1 Bến Thành – Suối Tiên, buýt sông Sài Gòn.',
      about: 'Thành phố Hồ Chí Minh là trung tâm khởi hành thuận tiện nhất cho mọi hành trình về miền Tây, Vũng Tàu, Tây Nguyên và Phú Quốc. Bên cạnh nhịp sống hiện đại bên sông Sài Gòn, thành phố còn lưu giữ nhiều dấu ấn lịch sử như Dinh Độc Lập, Bưu điện Trung tâm và Địa đạo Củ Chi.',
      sights: ['Dinh Độc Lập', 'Bưu điện Trung tâm & Nhà thờ Đức Bà', 'Chợ Bến Thành & Phố đi bộ Nguyễn Huệ', 'Địa đạo Củ Chi'],
      experiences: ['Du thuyền ăn tối trên sông Sài Gòn', 'Food tour khám phá ẩm thực Sài Gòn về đêm', 'Tham quan Địa đạo Củ Chi nửa ngày', 'Đi buýt sông Sài Gòn ngắm hoàng hôn'],
      flavors: ['Cơm tấm sườn bì chả', 'Hủ tiếu Nam Vang', 'Bánh mì Sài Gòn', 'Cà phê sữa đá'],
      tips: [
        { title: 'Đi buýt sông Sài Gòn', desc: 'Khởi hành từ Bến Bạch Đằng để ngắm toàn cảnh khu đô thị ven sông.' },
        { title: 'Khởi hành sớm đi miền Tây hoặc Vũng Tàu', desc: 'Xuất phát lúc 6:30 – 7:00 sáng giúp tránh kẹt xe cửa ngõ.' }
      ],
      nearby: ['vung-tau', 'dong-nai', 'can-tho']
    },
    {
      slug: 'phu-quoc',
      name: 'Phú Quốc (An Giang)',
      regionId: 'dong-bang-song-cuu-long',
      regionName: 'Đồng bằng sông Cửu Long',
      isTop: true,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1',
      tagline: 'Đảo Ngọc nhiệt đới với bãi cát trắng mịn, rặng san hô rực rỡ, khu nghỉ dưỡng đẳng cấp và cáp treo vượt biển dài nhất thế giới.',
      bestTime: 'Tháng 11 – Tháng 4 (mùa khô, biển lặng, nước trong xanh như pha lê).',
      weather: 'Nắng ấm 28°C – 30°C, hoàn hảo cho nghỉ dưỡng biển đảo.',
      transport: 'Sân bay Quốc tế Phú Quốc (bay thẳng từ TP.HCM chỉ 1 giờ), tàu cao tốc từ Rạch Giá / Hà Tiên.',
      about: 'Phú Quốc là thiên đường nghỉ dưỡng phía Tây Nam Tổ quốc. Du khách có thể lặn ngắm san hô tại quần đảo An Thới, vui chơi tại VinWonders & Safari, đi cáp treo Hòn Thơm và ngắm hoàng hôn tím biếc tại Thị trấn Hoàng Hôn.',
      sights: ['Bãi Sao & Bãi Khem', 'Quần đảo An Thới & Cáp treo Hòn Thơm', 'Grand World & Thị trấn Hoàng Hôn', 'VinWonders & Vinpearl Safari'],
      experiences: ['Tour cano 4 đảo lặn ngắm san hô Nam đảo', 'Câu mực đêm cùng ngư dân', 'Ngắm hoàng hôn Cầu Hôn & xem show Kiss of the Sea', 'Thăm vườn tiêu, nhà thùng nước mắm & cơ sở ngọc trai'],
      flavors: ['Gỏi cá trích Phú Quốc', 'Bún quậy Kiến Xây', 'Ghẹ Hàm Ninh', 'Nước mắm Phú Quốc & Rượu sim'],
      tips: [
        { title: 'Chính sách miễn visa đặc biệt', desc: 'Du khách quốc tế đến Phú Quốc được miễn thị thực tối đa 30 ngày.' },
        { title: 'Thuê cano tour 4 đảo buổi sáng', desc: 'Khởi hành từ cảng An Thới lúc 8:30 để chụp ảnh đẹp và nước trong nhất.' }
      ],
      nearby: ['can-tho', 'ca-mau', 'vung-tau']
    },
    {
      slug: 'can-tho',
      name: 'Cần Thơ',
      regionId: 'dong-bang-song-cuu-long',
      regionName: 'Đồng bằng sông Cửu Long',
      isTop: false,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
      tagline: 'Thủ phủ miền Tây sông nước nổi tiếng với chợ nổi Cái Răng nhộn nhịp bình minh và những miệt vườn cây trái sum suê.',
      bestTime: 'Quanh năm; đẹp nhất mùa nước nổi (Tháng 9 – Tháng 11) và mùa trái cây (Tháng 5 – Tháng 8).',
      weather: 'Nhiệt đới gió mùa ấm áp 27°C.',
      transport: 'Sân bay Quốc tế Cần Thơ, cao tốc TP.HCM – Trung Lương – Mỹ Thuận – Cần Thơ (chỉ 2.5 giờ).',
      about: 'Cần Thơ mang đậm nét văn hóa sông nước Nam Bộ. Thức dậy từ 5 giờ sáng lênh đênh trên ghe xuồng thưởng thức tô hủ tiếu nóng giữa chợ nổi Cái Răng, sau đó ghé cù lao Sơn làm bánh dân gian và tham quan Nhà cổ Bình Thủy.',
      sights: ['Chợ nổi Cái Răng', 'Bến Ninh Kiều & Cầu đi bộ', 'Nhà cổ Bình Thủy', 'Cù lao Sơn & Vườn cò Bằng Lăng'],
      experiences: ['Ăn sáng trên thuyền tại chợ nổi Cái Răng', 'Thăm vườn ca cao & miệt vườn trái cây sinh thái', 'Nghe đờn ca tài tử Nam Bộ'],
      flavors: ['Lẩu mắm Cần Thơ', 'Bánh xèo miền Tây', 'Nem nướng Cái Răng', 'Cá lóc nướng trui'],
      tips: [
        { title: 'Khởi hành đi chợ nổi lúc 5:30 sáng', desc: 'Khung giờ 5:30 – 7:30 là lúc chợ nổi nhộn nhịp và đẹp nhất.' }
      ],
      nearby: ['ca-mau', 'phu-quoc', 'ho-chi-minh-city']
    },
    {
      slug: 'ca-mau',
      name: 'Cà Mau (Đất Mũi)',
      regionId: 'dong-bang-song-cuu-long',
      regionName: 'Đồng bằng sông Cửu Long',
      isTop: false,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-10/2d220d16866e6b2d01e5289ff9c34d7e68ebadec.jpg?itok=Y1a04p2w',
      tagline: 'Điểm cực Nam thiêng liêng của Tổ quốc với Cột mốc tọa độ Quốc gia GPS 0001, rừng ngập mặn U Minh Hạ và cua biển trứ danh.',
      bestTime: 'Tháng 12 – Tháng 4 (mùa khô, thuận tiện đi cano xuyên rừng ngập mặn và săn mật ong rừng U Minh).',
      weather: 'Ấm áp 26°C – 30°C quanh năm.',
      transport: 'Sân bay Cà Mau hoặc tuyến tour đường bộ kết nối Cần Thơ – Sóc Trăng – Bạc Liêu – Cà Mau.',
      about: 'Đến Đất Mũi Cà Mau, du khách được đặt chân tới nơi duy nhất trên đất liền Việt Nam có thể ngắm mặt trời mọc ở biển Đông và lặn ở biển Tây, đi xuồng máy len lỏi qua rừng đước nguyên sinh và thưởng thức ẩm thực miền Tây đậm đà.',
      sights: ['Mũi Cà Mau & Cột mốc GPS 0001', 'Vườn Quốc gia U Minh Hạ', 'Đầm Thị Tường & Chùa Xiêm Cán (Bạc Liêu)', 'Hòn Đá Bạc'],
      experiences: ['Check-in Cột mốc cực Nam Tổ quốc', 'Đi vỏ lãi xuyên rừng đước Năm Căn', 'Trải nghiệm gác kèo ong rừng tràm U Minh'],
      flavors: ['Cua Cà Mau hấp bia', 'Lẩu mắm U Minh', 'Tôm tích & Ba khía Rạch Gốc', 'Cá thòi lòi nướng muối ớt'],
      tips: [
        { title: 'Kết hợp tuyến Miền Tây 3N2Đ hoặc 4N3Đ', desc: 'Thường kết hợp Mỹ Tho – Cần Thơ – Sóc Trăng – Bạc Liêu – Đất Mũi Cà Mau.' }
      ],
      nearby: ['can-tho', 'phu-quoc', 'ho-chi-minh-city']
    },
    {
      slug: 'dong-nai',
      name: 'Đồng Nai',
      regionId: 'dong-nam-bo',
      regionName: 'Đông Nam Bộ',
      isTop: false,
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
      tagline: 'Cửa ngõ Đông Nam Bộ xanh mát với Vườn Quốc gia Cát Tiên, hồ Trị An thơ mộng và thác Giang Điền.',
      bestTime: 'Tháng 11 – Tháng 5 (mùa khô, lý tưởng trekking rừng Cát Tiên và cắm trại hồ Trị An).',
      weather: 'Nhiệt độ 25°C – 31°C.',
      transport: 'Chỉ cách TP.HCM 1 – 2.5 giờ chạy xe qua cao tốc TP.HCM – Long Thành – Dầu Giây.',
      about: 'Đồng Nai là điểm đến du lịch sinh thái, cắm trại và dã ngoại cuối tuần tuyệt vời ngay sát TP.HCM. Từ những cánh rừng nhiệt đới Cát Tiên giàu đa dạng sinh học đến hồ Trị An lộng gió và núi Chứa Chan hùng vĩ.',
      sights: ['Vườn Quốc gia Cát Tiên', 'Hồ Trị An & Đảo Ó', 'Khu du lịch Thác Giang Điền', 'Núi Chứa Chan (Gia Lào)'],
      experiences: ['Camping & chèo SUP ngắm bình minh hồ Trị An', 'Xem thú đêm & đạp xe xuyên rừng Cát Tiên', 'Tham quan Vườn trái cây Long Khánh'],
      flavors: ['Gỏi bưởi Tân Triều', 'Cá lăng hồ Trị An', 'Gà hấp bưởi & Chôm chôm Long Khánh'],
      tips: [
        { title: 'Chuẩn bị thuốc xịt côn trùng khi vào Cát Tiên', desc: 'Nên mang giày thể thao bám tốt nếu đi trekking Bàu Sấu.' }
      ],
      nearby: ['ho-chi-minh-city', 'vung-tau', 'da-lat']
    }
  ],

  experienceCategories: [
    {
      id: 'beaches',
      slug: 'beaches',
      title: 'Biển & Đảo Phương Nam',
      desc: 'Làn nước ngọc bích tại vịnh Nha Trang, bãi cát trắng mịn Đảo Ngọc Phú Quốc, Vũng Tàu và quần đảo Côn Đảo hoang sơ.',
      highlight: 'Nha Trang, Phú Quốc, Vũng Tàu, Hồ Tràm, Côn Đảo.',
      image: './images/nha-trang-binh-minh.jpg',
      topic: 'beaches'
    },
    {
      id: 'nature',
      slug: 'nature',
      title: 'Thiên nhiên & Đại ngàn',
      desc: 'Khám phá rừng thông Đà Lạt, thác Dray Nur Buôn Ma Thuột, Vườn Quốc gia Cát Tiên và rừng ngập mặn Đất Mũi Cà Mau.',
      highlight: 'Buôn Ma Thuột, Đà Lạt, Cát Tiên, U Minh Hạ.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
      topic: 'nature'
    },
    {
      id: 'culture',
      slug: 'culture',
      title: 'Văn hóa Bản địa & Di sản',
      desc: 'Không gian Cồng chiêng Tây Nguyên, tháp Chăm Ponagar Nha Trang, chợ nổi Cái Răng Cần Thơ và kiến trúc Sài Gòn xưa.',
      highlight: 'Buôn Ma Thuột, Nha Trang, TP.HCM, Cần Thơ.',
      image: './images/nha-trang-thap-ba-ponagar.jpg',
      topic: 'culture'
    },
    {
      id: 'food',
      slug: 'food',
      title: 'Ẩm thực Miền Nam & Tây Nguyên',
      desc: 'Hành trình vị giác từ cà phê Buôn Ma Thuột, bún cá Nha Trang, cơm tấm Sài Gòn đến lẩu mắm miền Tây và hải sản Phú Quốc.',
      highlight: 'Cà phê Đắk Lắk, Bánh khọt Vũng Tàu, Lẩu mắm Cần Thơ, Hải sản.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
      topic: 'food'
    },
    {
      id: 'wellness',
      slug: 'wellness',
      title: 'Nghỉ dưỡng & Chăm sóc sức khỏe',
      desc: 'Tắm bùn khoáng nóng Nha Trang, suối khoáng nóng Bình Châu (Vũng Tàu) và thiền định thư giãn giữa rừng thông Đà Lạt.',
      highlight: 'I-Resort Nha Trang, Bình Châu, Retreat Hồ Tuyền Lâm.',
      image: './images/da-lat-ho-tuyen-lam.jpg',
      topic: 'wellness'
    },
    {
      id: 'adventure',
      slug: 'adventure',
      title: 'Phiêu lưu & Khám phá',
      desc: 'Chèo kayak hồ Lắk, trekking Tà Năng – Phan Dũng, lặn san hô Hòn Mun – Phú Quốc và đi xuồng xuyên rừng đước Cà Mau.',
      highlight: 'Tà Năng – Phan Dũng, Đắk Lắk, An Thới Phú Quốc.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-10/2d220d16866e6b2d01e5289ff9c34d7e68ebadec.jpg?itok=Y1a04p2w',
      topic: 'adventure'
    },
    {
      id: 'family',
      slug: 'family',
      title: 'Gia đình & Trẻ em',
      desc: 'Kỳ nghỉ gắn kết mọi thế hệ tại VinWonders Nha Trang, Safari Phú Quốc, công viên nước và trải nghiệm miệt vườn Cần Thơ.',
      highlight: 'VinWonders Nha Trang, Safari Phú Quốc, Miệt vườn Cửu Long.',
      image: './images/nha-trang-thap-tram-huong.webp',
      topic: 'family'
    },
    {
      id: 'luxury',
      slug: 'luxury',
      title: 'Resort & Du thuyền Cao cấp',
      desc: 'Biệt thự biển riêng tư tại vịnh Ninh Vân Nha Trang, Hồ Tràm Vũng Tàu, Bãi Khem Phú Quốc và du thuyền sông Sài Gòn.',
      highlight: 'Vịnh Ninh Vân, Hồ Tràm, Bãi Khem Phú Quốc.',
      image: './images/nha-trang-vinh-bien.jpg',
      topic: 'luxury'
    },
    {
      id: 'cities',
      slug: 'cities',
      title: 'Đô thị & Mua sắm',
      desc: 'Nhịp sống sôi động tại TP. Hồ Chí Minh, chợ đêm Đà Lạt, chợ đêm Dinh Cậu Phú Quốc và phố biển Vũng Tàu.',
      highlight: 'TP. Hồ Chí Minh, Vũng Tàu, Nha Trang, Đà Lạt.',
      image: './images/da-lat-quang-truong-lam-vien.jpg',
      topic: 'cities'
    },
    {
      id: 'golf',
      slug: 'golf',
      title: 'Golf & Giải trí',
      desc: 'Trải nghiệm các sân golf hàng đầu phía Nam tại Hồ Tràm (Vũng Tàu), Đà Lạt Palace, KN Golf Links Cam Ranh và Phú Quốc.',
      highlight: 'The Bluffs Hồ Tràm, Đà Lạt, Cam Ranh, Phú Quốc.',
      image: './images/da-lat-toan-canh.jpg',
      topic: 'golf'
    }
  ],

  experienceArticles: [
    {
      id: 'art-1',
      title: 'Cung đường vàng Nha Trang – Đà Lạt: Kết nối Biển Xanh và Ngàn Hoa',
      excerpt: 'Chỉ cách nhau 3 giờ di chuyển qua đèo Khánh Lê hùng vĩ, combo du lịch Nha Trang – Đà Lạt là tuyến tour được yêu thích nhất của EVANUS.',
      topic: 'beaches',
      group: 'highlights',
      region: 'nam-trung-bo-tay-nguyen',
      location: 'Nha Trang · Đà Lạt',
      image: './images/nha-trang-thap-tram-huong.webp',
      content: 'Buổi sáng tắm biển và lặn ngắm san hô tại vịnh Nha Trang, buổi chiều tận hưởng không khí se lạnh 18°C giữa rừng thông Đà Lạt — sự tương phản khí hậu tuyệt vời trong một hành trình.'
    },
    {
      id: 'art-2',
      title: 'Khám phá Thủ phủ Cà phê Buôn Ma Thuột & Không gian Cồng chiêng Tây Nguyên',
      excerpt: 'Hành trình về với đại ngàn Đắk Lắk: Bảo tàng Thế giới Cà phê, thác Dray Nur tung bọt trắng xóa và chèo thuyền độc mộc hồ Lắk.',
      topic: 'culture',
      group: 'highlights',
      region: 'nam-trung-bo-tay-nguyen',
      location: 'Buôn Ma Thuột, Đắk Lắk',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
      content: 'Buôn Ma Thuột không chỉ nổi tiếng với hương vị cà phê Robusta đậm đà mà còn lưu giữ trọn vẹn kiến trúc nhà dài Êđê, văn hóa voi Bản Đôn và tiếng cồng chiêng vang vọng núi rừng.'
    },
    {
      id: 'art-3',
      title: 'Nhà máy chè 1927 & Mùa săn mây trên đồi chè Cầu Đất Đà Lạt',
      excerpt: 'Đón bình minh trên biển mây bồng bềnh ở độ cao hơn 1.600m tại Cầu Đất và thưởng thức trà ô long cao nguyên Lâm Đồng.',
      topic: 'nature',
      group: 'highlights',
      region: 'nam-trung-bo-tay-nguyen',
      location: 'Đà Lạt, Lâm Đồng',
      image: './images/da-lat-san-may.jpg',
      content: 'Nằm ở độ cao hơn 1.600m tại Cầu Đất, nhà máy chè xây dựng từ năm 1927 cùng những đồi chè xanh mướt là điểm dừng chân không thể bỏ lỡ khi đến Đà Lạt.'
    },
    {
      id: 'art-4',
      title: 'Cuối tuần thư giãn tại Phố biển Vũng Tàu & Suối khoáng nóng Bình Châu',
      excerpt: 'Chỉ 2 giờ lái xe từ TP.HCM để tận hưởng làn gió biển Bãi Sau, thưởng thức bánh khọt trứ danh và nghỉ dưỡng resort Hồ Tràm.',
      topic: 'wellness',
      group: 'highlights',
      region: 'dong-nam-bo',
      location: 'Vũng Tàu · Hồ Tràm',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-06/visitvietnam-3.jpg?itok=76-AgMhI',
      content: 'Tuyến TP.HCM – Vũng Tàu – Hồ Tràm rất phù hợp cho kỳ nghỉ cuối tuần của gia đình và đoàn công ty, kết hợp tắm biển, tắm khoáng nóng Bình Châu và tiệc hải sản.'
    },
    {
      id: 'art-5',
      title: 'Sài Gòn 24/7: Tinh hoa ẩm thực đường phố & Du thuyền sông Sài Gòn',
      excerpt: 'Từ ly cà phê sữa đá buổi sáng trước Nhà thờ Đức Bà đến bữa tối lãng mạn trên du thuyền ngắm thành phố rực rỡ ánh đèn.',
      topic: 'food',
      group: 'highlights',
      region: 'dong-nam-bo',
      location: 'TP. Hồ Chí Minh',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
      content: 'Thành phố Hồ Chí Minh hội tụ tinh hoa ẩm thực khắp ba miền cùng hàng loạt món đặc sản Nam Bộ đặc sắc như cơm tấm, hủ tiếu Nam Vang, bánh mì và ốc đêm.'
    },
    {
      id: 'art-6',
      title: 'Đảo Ngọc Phú Quốc: Thiên đường nghỉ dưỡng biển đảo nhiệt đới',
      excerpt: 'Tận hưởng làn nước trong vắt tại Bãi Sao, lặn ngắm san hô quần đảo An Thới và ngắm hoàng hôn ngoạn mục bên bờ Tây.',
      topic: 'beaches',
      group: 'highlights',
      region: 'dong-bang-song-cuu-long',
      location: 'Phú Quốc, An Giang',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1',
      content: 'Phú Quốc mang đến trải nghiệm biển đảo trọn vẹn với hệ sinh thái rừng – biển phong phú, các khu nghỉ dưỡng sang trọng và cáp treo Hòn Thơm.'
    },
    {
      id: 'art-7',
      title: 'Chợ nổi Cái Răng & Trải nghiệm miệt vườn sông nước Cửu Long',
      excerpt: 'Hòa mình vào nhịp sống thương hồ lúc rạng đông tại Cần Thơ, thưởng thức trái cây hái tại vườn và nghe đờn ca tài tử.',
      topic: 'family',
      group: 'vacations',
      region: 'dong-bang-song-cuu-long',
      location: 'Cần Thơ',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
      content: 'Chuyến đi phù hợp cho cả gia đình tìm hiểu văn hóa đồng bằng châu thổ sông Mekong hiền hòa, mến khách và đậm nghĩa tình.'
    },
    {
      id: 'art-8',
      title: 'Hành trình Về Đất Mũi Cà Mau: Chinh phục Cột mốc Cực Nam Tổ quốc',
      excerpt: 'Đi xuồng xuyên rừng ngập mặn Năm Căn, check-in Mũi Cà Mau GPS 0001 và thưởng thức cua biển trứ danh vùng cực Nam.',
      topic: 'adventure',
      group: 'vacations',
      region: 'dong-bang-song-cuu-long',
      location: 'Đất Mũi, Cà Mau',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-10/2d220d16866e6b2d01e5289ff9c34d7e68ebadec.jpg?itok=Y1a04p2w',
      content: 'Hành trình qua Cần Thơ – Sóc Trăng – Bạc Liêu – Cà Mau đưa du khách chạm tới điểm cực Nam thiêng liêng trên bản đồ hình chữ S.'
    },
    {
      id: 'art-9',
      title: 'Nghỉ dưỡng chăm sóc sức khỏe & Thiền giữa rừng thông Đà Lạt',
      excerpt: 'Tái tạo thân – tâm – trí với liệu pháp thảo mộc bản địa, yoga bình minh và không khí trong lành của cao nguyên Lâm Viên.',
      topic: 'wellness',
      group: 'vacations',
      region: 'nam-trung-bo-tay-nguyen',
      location: 'Đà Lạt, Lâm Đồng',
      image: './images/da-lat-ho-tuyen-lam.jpg',
      content: 'Các khu retreat ven hồ Tuyền Lâm mang lại không gian tĩnh lặng tuyệt đối cho hành trình chữa lành và cân bằng cuộc sống.'
    },
    {
      id: 'art-10',
      title: 'Trải nghiệm Golf đỉnh cao tại Hồ Tràm, Cam Ranh & Đà Lạt',
      excerpt: 'Thử thách kỹ năng trên những sân golf ven biển và cao nguyên hàng đầu Việt Nam do Greg Norman thiết kế.',
      topic: 'golf',
      group: 'vacations',
      region: 'dong-nam-bo',
      location: 'Hồ Tràm · Cam Ranh · Đà Lạt',
      image: './images/da-lat-toan-canh.jpg',
      content: 'The Bluffs Grand Ho Tram Strip, KN Golf Links Cam Ranh và Dalat Palace Golf Club là những điểm hẹn lý tưởng cho giới golfer phía Nam.'
    }
  ],

  itineraries: [
    {
      id: 'coastal-highland',
      tabLabel: 'Nha Trang – Đà Lạt',
      title: 'Biển xanh Nha Trang – Đà Lạt Ngàn Hoa',
      stops: 'Nha Trang • Hòn Mun • Đèo Khánh Lê • Đà Lạt',
      duration: '4 ngày / 3 đêm',
      highlight: 'Kết hợp trọn vẹn kỳ nghỉ biển đảo Khánh Hòa và cao nguyên se lạnh Đà Lạt.',
      desc: 'Tuyến tour bán chạy hàng đầu tại EVANUS đưa bạn từ nắng vàng vịnh Nha Trang lên thành phố ngàn hoa sương mù.',
      image: './images/nha-trang-binh-minh.jpg',
      pdfName: 'NhaTrang_DaLat_EVANUS.pdf',
      days: [
        'Ngày 1: Đến Nha Trang – Tắm biển Trần Phú, tham quan Tháp Bà Ponagar và tắm bùn khoáng nóng.',
        'Ngày 2: Tour cano 3 đảo vịnh Nha Trang (Hòn Mun – Hòn Tằm), lặn ngắm san hô và vui chơi VinWonders.',
        'Ngày 3: Vượt đèo Khánh Lê lên Đà Lạt – Tham quan Đồi chè Cầu Đất, Quảng trường Lâm Viên, chợ đêm Đà Lạt.',
        'Ngày 4: Hồ Tuyền Lâm – Thiền viện Trúc Lâm – Mua sắm đặc sản và kết thúc hành trình.'
      ]
    },
    {
      id: 'tay-nguyen',
      tabLabel: 'Buôn Ma Thuột – Tây Nguyên',
      title: 'Khám phá Đại ngàn Buôn Ma Thuột',
      stops: 'Buôn Ma Thuột • Thác Dray Nur • Hồ Lắk • Buôn Đôn',
      duration: '3 ngày / 2 đêm',
      highlight: 'Chạm vào văn hóa Cồng chiêng Tây Nguyên, cà phê đặc sản và thác nước hùng vĩ.',
      desc: 'Hành trình khám phá vùng đất đại ngàn Đắk Lắk do đội ngũ bản địa EVANUS Buôn Ma Thuột thiết kế trực tiếp.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2026-11/e-dongnai-1920x560_0.jpg?itok=N6YcFMQc',
      pdfName: 'BuonMaThuot_TayNguyen_EVANUS.pdf',
      days: [
        'Ngày 1: Đón tại Buôn Ma Thuột – Tham quan Bảo tàng Thế giới Cà phê, Làng Cà phê Trung Nguyên và Chùa Sắc Tứ Khải Đoan.',
        'Ngày 2: Chinh phục thác Dray Nur – Gia Long, ghé buôn Jun – Hồ Lắk đi thuyền độc mộc và giao lưu cồng chiêng.',
        'Ngày 3: Tham quan khu du lịch cầu treo Buôn Đôn, thưởng thức gà nướng cơm lam trước khi ra sân bay.'
      ]
    },
    {
      id: 'vung-tau',
      tabLabel: 'Vũng Tàu – Hồ Tràm',
      title: 'Nghỉ dưỡng Phố biển Vũng Tàu – Hồ Tràm',
      stops: 'TP.HCM • Vũng Tàu • Long Hải • Hồ Tràm • Bình Châu',
      duration: '2 ngày / 1 đêm',
      highlight: 'Kỳ nghỉ cuối tuần lý tưởng gần TP.HCM kết hợp biển xanh, khoáng nóng và hải sản.',
      desc: 'Phù hợp cho gia đình, nhóm bạn hoặc đoàn team-building doanh nghiệp khởi hành từ TP. Hồ Chí Minh.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-06/visitvietnam-3.jpg?itok=76-AgMhI',
      pdfName: 'VungTau_HoTram_EVANUS.pdf',
      days: [
        'Ngày 1: Khởi hành từ TP.HCM – Tham quan Tượng Chúa Kitô, Mũi Nghinh Phong, tắm biển Bãi Sau & tiệc hải sản tối.',
        'Ngày 2: Cung đường biển Long Hải – Hồ Tràm, tắm khoáng nóng Bình Châu và trở về TP.HCM.'
      ]
    },
    {
      id: 'coast',
      tabLabel: 'Phú Quốc Đảo Ngọc',
      title: 'Thiên đường Biển đảo Phú Quốc',
      stops: 'Phú Quốc • An Thới • Hòn Thơm • Grand World',
      duration: '4 ngày / 3 đêm',
      highlight: 'Trải nghiệm cáp treo 3 dây vượt biển, tour cano 4 đảo và lặn ngắm san hô.',
      desc: 'Đắm mình trong nắng vàng nhiệt đới, bãi cát mịn như kem và thế giới đại dương đầy màu sắc ở Phú Quốc.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Phu%20Quoc%20Travel%20Guide%20Vietnam%20Tourism_0.jpg?itok=rcWRzuk1',
      pdfName: 'PhuQuoc_EVANUS.pdf',
      days: [
        'Ngày 1: Đến Phú Quốc – Check-in resort Bãi Trường, ngắm hoàng hôn Thị trấn Hoàng Hôn & Cầu Hôn.',
        'Ngày 2: Tour cano 4 đảo An Thới – Lặn ngắm san hô & trải nghiệm cáp treo Hòn Thơm.',
        'Ngày 3: Khám phá Bắc đảo: Vinpearl Safari, Grand World và thưởng thức hải sản làng chài Hàm Ninh.',
        'Ngày 4: Thăm nhà thùng nước mắm, vườn tiêu và khởi hành về.'
      ]
    },
    {
      id: 'mekong',
      tabLabel: 'Miền Tây Cửu Long',
      title: 'Miền Tây Sông nước & Đất Mũi Cà Mau',
      stops: 'TP.HCM • Mỹ Tho • Cần Thơ • Sóc Trăng • Cà Mau',
      duration: '4 ngày / 3 đêm',
      highlight: 'Đi chợ nổi Cái Răng lúc bình minh, thăm miệt vườn và check-in Cực Nam Tổ quốc.',
      desc: 'Khám phá trọn vẹn văn hóa sông nước Đồng bằng sông Cửu Long từ cù lao Bến Tre, Cần Thơ đến Đất Mũi Cà Mau.',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
      pdfName: 'MienTay_CaMau_EVANUS.pdf',
      days: [
        'Ngày 1: TP.HCM – Mỹ Tho – Bến Tre: Đi thuyền sông Tiền, thăm cù lao Thới Sơn – Di chuyển Cần Thơ.',
        'Ngày 2: Chợ nổi Cái Răng sáng sớm – Sóc Trăng (Chùa Dơi) – Bạc Liêu – Cà Mau.',
        'Ngày 3: Khám phá Đất Mũi Cà Mau, Cột mốc GPS 0001 và thưởng thức cua Cà Mau.',
        'Ngày 4: Cà Mau – Tham quan Nhà công tử Bạc Liêu và trở về TP.HCM.'
      ]
    },
    {
      id: 'green',
      tabLabel: 'Đà Lạt – Cao nguyên',
      title: 'Kỳ nghỉ Xanh tại Đà Lạt',
      stops: 'Đà Lạt • Tuyền Lâm • Lang Biang • Cầu Đất',
      duration: '3 ngày / 2 đêm',
      highlight: 'Săn mây Cầu Đất, nghỉ dưỡng rừng thông hồ Tuyền Lâm và ẩm thực cao nguyên.',
      desc: 'Lịch trình thư giãn giữa rừng thông xanh mát, kết nối sâu sắc với thiên nhiên cao nguyên Lâm Viên.',
      image: './images/da-lat-thung-lung-tinh-yeu.webp',
      pdfName: 'DaLat_Green_EVANUS.pdf',
      days: [
        'Ngày 1: Đến Đà Lạt – Nghỉ tại resort bên hồ Tuyền Lâm, đi dạo rừng thông.',
        'Ngày 2: Đón bình minh săn mây tại đồi chè Cầu Đất, tham quan nông trại cà phê và vườn hoa.',
        'Ngày 3: Chinh phục đỉnh Lang Biang, mua sắm chợ Đà Lạt và khởi hành về.'
      ]
    }
  ],

  bookingCategories: [
    {
      id: 'flights',
      label: 'Vé máy bay',
      cta: 'Đặt vé máy bay',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2017-07/vietnam-tourism-4.jpg?itok=sxkNfdns',
      items: [
        { name: 'Vietnam Airlines · TP.HCM (SGN) → Phú Quốc (PQC)', detail: 'Bay thẳng · 1h 00m · Hành lý 23kg', price: '1.180.000₫' },
        { name: 'Vietjet Air · TP.HCM (SGN) → Nha Trang / Cam Ranh (CXR)', detail: 'Bay thẳng · 1h 05m · Nhiều khung giờ', price: '890.000₫' },
        { name: 'Vietnam Airlines · TP.HCM (SGN) → Buôn Ma Thuột (BMV) / Đà Lạt (DLI)', detail: 'Bay thẳng · 55 phút · Tiện lợi & đúng giờ', price: '1.050.000₫' }
      ]
    },
    {
      id: 'hotels',
      label: 'Khách sạn',
      cta: 'Tìm phòng',
      image: './images/nha-trang-vinh-bien.jpg',
      items: [
        { name: 'Vinpearl Resort & Spa Nha Trang Bay 5★', detail: 'Đảo Hòn Tre · Bãi biển riêng · Ăn sáng buffet', price: '3.200.000₫/đêm' },
        { name: 'JW Marriott Phu Quoc Emerald Bay 5★', detail: 'Bãi Khem · Nghỉ dưỡng đẳng cấp quốc tế', price: '6.800.000₫/đêm' },
        { name: 'Ana Mandara Villas Dalat Resort & Spa 5★', detail: 'Đà Lạt · Biệt thự rừng thông cổ kính', price: '3.450.000₫/đêm' }
      ]
    },
    {
      id: 'tours',
      label: 'Tour',
      cta: 'Xem tour',
      image: './images/nha-trang-thap-ba-ponagar.jpg',
      items: [
        { name: 'Tour Nha Trang – Đà Lạt 4N3Đ trọn gói từ TP.HCM / Đắk Lắk', detail: 'Xe du lịch đời mới, khách sạn 4★, vé tham quan đầy đủ', price: '3.890.000₫' },
        { name: 'Tour Chợ nổi Cái Răng Cần Thơ – Đất Mũi Cà Mau 3N2Đ', detail: 'Thuyền riêng, ăn sáng trên sông, đặc sản cua Cà Mau', price: '2.790.000₫' },
        { name: 'Tour Buôn Ma Thuột – Hồ Lắk – Thác Dray Nur 3N2Đ', detail: 'Trải nghiệm cà phê đặc sản & cồng chiêng Tây Nguyên', price: '2.650.000₫' }
      ]
    },
    {
      id: 'attractions',
      label: 'Điểm tham quan',
      cta: 'Đặt vé tham quan',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P',
      items: [
        { name: 'Vé Cáp treo Hòn Thơm & Công viên nước Aquatopia', detail: 'Phú Quốc · Vào cổng không cần xếp hàng', price: '650.000₫' },
        { name: 'Vé VinWonders Nha Trang & Cáp treo vượt biển', detail: 'Nha Trang · Trọn gói vui chơi cả ngày', price: '950.000₫' },
        { name: 'Vé Bảo tàng Thế giới Cà phê & Thác Dray Nur', detail: 'Buôn Ma Thuột · Trải nghiệm văn hóa cà phê', price: '220.000₫' }
      ]
    }
  ],

  offers: [
    {
      id: 'of-1',
      category: 'hotel-offers',
      categoryLabel: 'Nơi lưu trú',
      title: 'Giảm 25% kỳ nghỉ biển 5 sao tại Nha Trang & Phú Quốc',
      desc: 'Áp dụng cho đặt phòng từ 2 đêm trở lên, tặng kèm bữa sáng buffet và đưa đón sân bay.',
      code: 'EVANUS25',
      valid: 'Đến 31/12/2026',
      image: './images/nha-trang-binh-minh.jpg'
    },
    {
      id: 'of-2',
      category: 'tour-deals',
      categoryLabel: 'Tour du lịch',
      title: 'Ưu đãi Tour Nha Trang – Đà Lạt & Buôn Ma Thuột cho nhóm từ 4 khách',
      desc: 'Giảm ngay 300.000₫/khách khi đặt tour trọn gói tại EVANUS Tourism Solution.',
      code: 'EVANUSTOUR',
      valid: 'Đến 30/12/2026',
      image: './images/nha-trang-thap-ba-ponagar.jpg'
    },
    {
      id: 'of-3',
      category: 'local-specials',
      categoryLabel: 'Ẩm thực',
      title: 'Tặng voucher đặc sản Tây Nguyên & hải sản Phú Quốc',
      desc: 'Áp dụng cho khách hàng đặt tour Buôn Ma Thuột, Đà Lạt, Vũng Tàu và Đồng bằng sông Cửu Long.',
      code: 'FOODEVANUS',
      valid: 'Đến 31/12/2026',
      image: 'https://images.vietnam.travel/styles/card_wide_1200w/s3/2021-05/Can%20Tho%20Travel%20Guide%20Vietnam%20Tourism_2.jpg?itok=AZCO2a2P'
    },
    {
      id: 'of-4',
      category: 'flight-deals',
      categoryLabel: 'Chuyến bay',
      title: 'Ưu đãi vé bay từ TP.HCM đi Nha Trang, Phú Quốc & Buôn Ma Thuột',
      desc: 'Giảm ngay 250.000₫ khi đặt combo vé máy bay + khách sạn tại EVANUS.',
      code: 'FLYEVANUS',
      valid: 'Đến 15/12/2026',
      image: './images/nha-trang-thap-tram-huong.webp'
    },
    {
      id: 'of-5',
      category: 'car-rental',
      categoryLabel: 'Phương tiện di chuyển',
      title: 'Giảm 20% xe Limousine TP.HCM ↔ Vũng Tàu / Đà Lạt / Cần Thơ',
      desc: 'Đưa đón tận nơi tại TP.HCM và Đắk Lắk với dàn xe Limousine đời mới.',
      code: 'MOVEEVANUS',
      valid: 'Đến 31/12/2026',
      image: './images/da-lat-nha-tho-con-ga.jpg'
    }
  ],

  faqs: [
    {
      q: 'EVANUS Tourism Solution chuyên tổ chức tour ở những khu vực nào?',
      a: 'EVANUS chuyên thiết kế và tổ chức tour trọn gói từ khu vực Nam Trung Bộ trở vào Nam, bao gồm: Nha Trang, Buôn Ma Thuột (Đắk Lắk), Đà Lạt, Vũng Tàu – Hồ Tràm – Côn Đảo, TP. Hồ Chí Minh, Phú Quốc và toàn vùng Đồng bằng sông Cửu Long (Cần Thơ, Cà Mau, Đồng Tháp, Vĩnh Long...).'
    },
    {
      q: 'Thời điểm nào đẹp nhất để đi tour Nam Trung Bộ, Tây Nguyên & Miền Nam?',
      a: 'Khu vực phía Nam nắng ấm quanh năm. Mùa khô từ tháng 11 đến tháng 4 rất lý tưởng cho Phú Quốc, Vũng Tàu, Buôn Ma Thuột, Đà Lạt và Đất Mũi Cà Mau; Nha Trang đẹp nhất từ tháng 1 đến tháng 9; Miền Tây đặc sắc vào mùa trái cây (tháng 5–8) và mùa nước nổi (tháng 9–11).'
    },
    {
      q: 'EVANUS có hỗ trợ thiết kế tour riêng cho đoàn công ty và gia đình không?',
      a: 'Có. Quý khách có thể liên hệ trực tiếp Hotline/Zalo 0924 108 708 hoặc email evanustourismsolution@gmail.com để được tư vấn lịch trình riêng từ Trụ sở Buôn Ma Thuột hoặc Chi nhánh TP. Hồ Chí Minh.'
    },
    {
      q: 'Hình thức thanh toán khi đặt tour tại EVANUS?',
      a: 'EVANUS hỗ trợ thanh toán linh hoạt qua VNPAY, thẻ VISA/MasterCard, chuyển khoản ngân hàng hoặc thanh toán trực tiếp tại văn phòng Đắk Lắk và TP. Hồ Chí Minh.'
    }
  ]
};
