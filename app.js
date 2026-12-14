// Dữ liệu 6 chuyên ngành khóa học từ https://kynangso.wixsite.com/kynangso (Hình ảnh lưu trữ trực tiếp trên Google Drive CDN)
const SITE_DATA = {
  showcaseSlides: [
    {
      id: "photoshop",
      label: "🎨 Photoshop",
      title: "Thiết kế Quảng cáo, Retouch & Ảnh Cưới Studio với AI",
      image: "https://lh3.googleusercontent.com/d/1_lYeRn4BCX4xfF7r2nL9yDRbkbVXPDcP"
    },
    {
      id: "illustrator",
      label: "✒️ Illustrator",
      title: "Thiết kế Vector, Ấn phẩm In ấn CMYK & Vẽ Minh Họa",
      image: "https://lh3.googleusercontent.com/d/1vlFZccTbBRWrB4cjDqyrS8LueCQC4w5x"
    },
    {
      id: "ai",
      label: "🤖 Khóa AI",
      title: "Làm chủ Gemini, Google Vids, NotebookLM, Suno & Canva",
      image: "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8"
    },
    {
      id: "edit-video",
      label: "🎬 Edit Video",
      title: "Dựng Video TikTok, Reels, Shorts với AI & CapCut",
      image: "https://lh3.googleusercontent.com/d/1qnXMicjibXoy15Q5qP4FRyjJDk4O5uqZ"
    },
    {
      id: "web",
      label: "🌐 Tạo Web",
      title: "Thiết kế Website Chuyên Nghiệp với Wix, Gemini & Veo 3",
      image: "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW"
    },
    {
      id: "theo-yeu-cau",
      label: "🎯 Theo Yêu Cầu",
      title: "Thiết kế giáo án riêng 1 kèm 1 theo đúng nhu cầu & công việc thực tế",
      image: "https://lh3.googleusercontent.com/d/1-oAzJ1NceKo2FGxUW5_p1YMfuYAJoPWS"
    }
  ],
  categories: [
    {
      id: "photoshop",
      navName: "Photoshop",
      icon: "🎨",
      badge: "Đồ Họa & AI",
      title: "Khóa Học PHOTOSHOP Theo Yêu Cầu",
      shortDesc: "Làm chủ Photoshop từ nền tảng đến thực chiến quảng cáo & ảnh cưới Studio: tách nền AI siêu tốc, retouch da tự nhiên, ghép ảnh ánh sáng chân thực và tự tay thiết kế banner bán hàng ra đơn.",
      thumbnail: "https://lh3.googleusercontent.com/d/1_lYeRn4BCX4xfF7r2nL9yDRbkbVXPDcP",
      posters: [
        "https://lh3.googleusercontent.com/d/1-oAzJ1NceKo2FGxUW5_p1YMfuYAJoPWS",
        "https://lh3.googleusercontent.com/d/1nJM7VHTGedM973fcg01-8bLPS74leaMH",
        "https://lh3.googleusercontent.com/d/1_lYeRn4BCX4xfF7r2nL9yDRbkbVXPDcP"
      ],
      sessionsCount: "8 Buổi / Khóa",
      priceOnline: 2800000,
      priceOffline: 3600000,
      highlights: [
        "Photoshop Cơ Bản & AI: Layer, tách nền, chỉnh màu, AI Generative Fill & Antigravity (8 buổi)",
        "Thiết Kế Quảng Cáo Photoshop & AI: Tách sản phẩm, dựng Studio, Ad Typography & Script (8 buổi)",
        "Ảnh Cưới Studio Bằng Photoshop & AI: Tách voan tóc, Retouch da, Photobook & Antigravity (8 buổi)"
      ],
      tracks: [
        {
          id: "ps-basic",
          tabLabel: "1. Photoshop Cơ Bản & AI",
          title: "PHOTOSHOP CƠ BẢN & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Làm chủ giao diện & Tư duy Layer chuẩn thiết kế", desc: "• Nội dung: Làm quen không gian làm việc, thiết lập file chuẩn in ấn (CMYK) và đăng web (RGB), quản lý Layer, Group, Opacity và các chế độ hòa trộn (Blending Mode) cơ bản.\n• Ứng dụng AI: Sử dụng Google Gemini như một Art Director để phân tích yêu cầu, gợi ý ý tưởng bố cục, bảng màu (Color Palette) và thông điệp chữ.\n• Thực hành: Dựng hoàn chỉnh cấu trúc file và bản phác thảo bố cục (Wireframe) cho một banner quảng cáo." },
            { num: "Buổi 2", title: "Công cụ vùng chọn & Tách nền chuyên nghiệp", desc: "• Nội dung: Thành thạo nhóm công cụ chọn (Marquee, Lasso, Object Selection, Quick Selection), Pen Tool cơ bản và kỹ thuật Select & Mask xử lý chi tiết phức tạp (tóc, lông tơ).\n• Ứng dụng AI: Dùng Gemini tạo phông nền sản phẩm theo đúng phối cảnh, hoặc tách lớp nhanh chủ thể bằng Nano Banana trước khi tinh chỉnh trong Photoshop.\n• Thực hành: Tách chủ thể người/sản phẩm phức tạp và ghép vào bối cảnh mới tự nhiên." },
            { num: "Buổi 3", title: "Layer Mask & Nghệ thuật cắt ghép (Compositing)", desc: "• Nội dung: Nắm vững nguyên lý Layer Mask, Clipping Mask, kỹ thuật dùng cọ mềm (Brush) và biến đổi hình khối (Free Transform, Warp).\n• Ứng dụng AI: Tải ảnh thô lên Gemini để AI phân tích hướng sáng, góc nhìn và đề xuất các bước hòa trộn ánh sáng, đổ bóng chân thực giữa các lớp ảnh.\n• Thực hành: Thiết kế poster quảng bá sản phẩm với hiệu ứng lồng ghép hình ảnh sáng tạo." },
            { num: "Buổi 4", title: "Chỉnh màu & Cân bằng ánh sáng chuyên sâu", desc: "• Nội dung: Làm chủ bộ công cụ Adjustment Layers (Brightness/Contrast, Levels, Curves, Hue/Saturation, Color Balance, Selective Color) không phá hủy ảnh gốc.\n• Ứng dụng AI: Dùng Gemini trích xuất mã màu từ ảnh mẫu (Reference) và hướng dẫn thông số chỉnh Curves/Color Balance để đồng bộ tông màu thương hiệu.\n• Thực hành: Hoàn thiện bộ ảnh sản phẩm hoặc chân dung với ánh sáng cân bằng và màu sắc bắt mắt." },
            { num: "Buổi 5", title: "Phục chế, Xóa vật thể & Mở rộng khung hình AI", desc: "• Nội dung: Xóa khuyết điểm, xóa chi tiết thừa bằng Spot Healing Brush, Clone Stamp, Patch Tool và Content-Aware Fill.\n• Ứng dụng AI: Kết hợp Generative Fill / Generative Expand trong Photoshop với câu lệnh (Prompt) tối ưu từ Gemini để thay đổi trang phục, thêm chi tiết hoặc mở rộng khung hình.\n• Thực hành: Chuyển đổi ảnh chụp dọc bị thiếu góc thành banner ngang chuẩn kích thước mạng xã hội." },
            { num: "Buổi 6", title: "Nghệ thuật chữ (Typography) & Hiệu ứng thị giác", desc: "• Nội dung: Cài đặt và quản lý bộ font Việt hóa, sử dụng công cụ Type, bảng Character/Paragraph và tạo chiều sâu bằng Layer Style (Drop Shadow, Stroke, Gradient, Bevel & Emboss).\n• Ứng dụng AI: Dùng Gemini sáng tạo tiêu đề (Headline), câu kêu gọi hành động (CTA) thu hút và gợi ý cặp font chữ (Font Pairing) chuẩn thẩm mỹ ngành hàng.\n• Thực hành: Thiết kế bộ chữ tiêu đề nổi bật (3D/Neon) và hoàn thiện bố cục thông tin cho poster." },
            { num: "Buổi 7", title: "Thiết kế ấn phẩm truyền thông đa kênh", desc: "• Nội dung: Ứng dụng hệ thống lưới (Grid/Guides), Smart Object, Artboards để thiết kế đồng bộ nhiều kích thước và lồng ghép Mockup trình bày chuyên nghiệp.\n• Ứng dụng AI: Dùng Gemini lên kịch bản nội dung cho bộ ảnh trượt (Carousel) 4–5 trang và tạo hình ảnh minh họa đồng nhất phong cách cho từng trang.\n• Thực hành: Trọn bộ ấn phẩm truyền thông gồm ảnh bìa, chuỗi ảnh nội dung và bản trình bày Mockup." },
            { num: "Buổi 8", title: "Tự động hóa Photoshop với Google Antigravity", desc: "• Nội dung: Ghi lệnh Action cho thao tác lặp lại, xử lý hàng loạt với Batch/Image Processor, chạy tập lệnh tự động (.jsx) và xuất file tối ưu đa nền tảng.\n• Ứng dụng AI: Sử dụng AI Agent Google Antigravity để tự động viết mã script (.jsx) theo yêu cầu tiếng Việt (tự chèn logo, đổi tên file, xuất đồng loạt nhiều kích thước) và kiểm duyệt lỗi thiết kế.\n• Thực hành: Tạo 1 tập lệnh tự động hóa cá nhân phục vụ công việc thực tế." }
          ]
        },
        {
          id: "ps-ads-ai",
          tabLabel: "2. Thiết Kế Quảng Cáo Photoshop & AI",
          title: "THIẾT KẾ QUẢNG CÁO PHOTOSHOP & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy thị giác quảng cáo & Cấu trúc file chuẩn đa kênh", desc: "• Nội dung: Thiết lập kích thước chuẩn cho từng nền tảng (Facebook, TikTok, Shopee/Lazada), phân cấp thị giác (Visual Hierarchy) thu hút ánh nhìn và quản lý hệ thống Layer khoa học.\n• Ứng dụng AI: Sử dụng Google Gemini đóng vai trò Creative Director để phân tích chân dung khách hàng, gợi ý ý tưởng concept, bảng màu thương hiệu và bố cục (Wireframe).\n• Thực hành: Dựng hoàn chỉnh khung bố cục (Layout Wireframe) và bảng màu chuẩn cho 1 banner quảng cáo sản phẩm chủ lực." },
            { num: "Buổi 2", title: "Tách nền sản phẩm sắc nét & Xử lý chất liệu khó", desc: "• Nội dung: Thành thạo Pen Tool vẽ đường cắt sắc sảo cho hộp/chai lọ, kết hợp Object Selection và Select & Mask xử lý bề mặt phản chiếu, thủy tinh trong suốt hoặc chi tiết mảnh.\n• Ứng dụng AI: Dùng Gemini gợi ý góc trưng bày phù hợp định vị sản phẩm, kết hợp tách lớp nhanh bằng Nano Banana trước khi tinh chỉnh biên ảnh trong Photoshop.\n• Thực hành: Tách nền hoàn chỉnh 3 dòng sản phẩm khác nhau (bề mặt cứng, chất liệu phản quang/trong suốt) đạt độ sắc nét cao." },
            { num: "Buổi 3", title: "Dựng bối cảnh Studio & Kỹ thuật ghép khối chân thực", desc: "• Nội dung: Sử dụng Layer Mask, Clipping Mask và biến đổi phối cảnh (Perspective, Warp) để đặt sản phẩm khớp mặt phẳng bàn, bục trưng bày (Podium) hoặc không gian lifestyle.\n• Ứng dụng AI: Dùng Gemini viết câu lệnh (Prompt) tạo phông nền studio, bục trưng bày sang trọng hoặc bối cảnh thiên nhiên theo đúng góc chụp của ảnh sản phẩm gốc.\n• Thực hành: Ghép sản phẩm thực tế vào bối cảnh studio 3D/lifestyle mới tự nhiên và hài hòa." },
            { num: "Buổi 4", title: "Ánh sáng, Đổ bóng & Hòa trộn chất liệu", desc: "• Nội dung: Tạo bóng đổ tiếp xúc (Contact Shadow) và bóng đổ môi trường (Cast Shadow), sử dụng Curves, Levels, Dodge & Burn cùng Blending Mode để tạo ánh sáng viền (Rim Light).\n• Ứng dụng AI: Tải ảnh đang ghép lên Gemini để AI phân tích hướng nguồn sáng, kiểm tra độ chân thực của bóng đổ và gợi ý cách xử lý ánh phản chiếu lên vỏ sản phẩm.\n• Thực hành: Hoàn thiện hiệu ứng ánh sáng studio và bóng đổ có chiều sâu cho poster quảng cáo." },
            { num: "Buổi 5", title: "Retouch làm sạch sản phẩm & Mở rộng khung hình AI", desc: "• Nội dung: Xóa bụi bẩn, vết trầy xước, nếp nhăn bao bì bằng Spot Healing Brush, Clone Stamp, Patch Tool và làm rõ nét bề mặt nhãn mác sản phẩm.\n• Ứng dụng AI: Kết hợp Generative Fill / Generative Expand với prompt tối ưu từ Gemini để thêm chi tiết trang trí (giọt nước, khói, lá cây, ánh nắng) và mở rộng đa tỷ lệ khung hình.\n• Thực hành: Xử lý ảnh chụp sản phẩm bằng điện thoại thành ảnh quảng cáo sắc nét với nhiều tỷ lệ ngang/dọc khác nhau." },
            { num: "Buổi 6", title: "Nghệ thuật chữ quảng cáo (Ad Typography) & Tem khuyến mãi", desc: "• Nội dung: Thiết kế nút kêu gọi hành động (CTA), khung giá bán, huy hiệu cam kết (Badge) và tạo chữ nổi bật bằng Layer Style (Gradient, Drop Shadow, Stroke).\n• Ứng dụng AI: Dùng Gemini viết tiêu đề (Headline) đánh trúng tâm lý mua hàng, câu mô tả thuyết phục và gợi ý cặp font Việt hóa tương phản thẩm mỹ.\n• Thực hành: Hoàn thiện hệ thống chữ, khung giá và tem ưu đãi nổi bật cho banner bán hàng." },
            { num: "Buổi 7", title: "Thiết kế bộ ảnh Carousel & Khung gian hàng TMĐT", desc: "• Nội dung: Ứng dụng Artboards, Smart Object và hệ thống lưới (Grid) để sản xuất đồng bộ bộ ảnh trượt kể chuyện (Carousel) 4–5 trang và khung ảnh đại diện Shopee/Lazada.\n• Ứng dụng AI: Dùng Gemini lên kịch bản nội dung từng slide (Nỗi đau – Giải pháp – Tính năng nổi bật – Ưu đãi) và tạo hình ảnh minh họa đồng nhất phong cách.\n• Thực hành: Trọn bộ 4 ảnh Carousel chạy quảng cáo Facebook/Instagram kèm khung ảnh sản phẩm chuẩn sàn thương mại điện tử." },
            { num: "Buổi 8", title: "Tự động hóa sản xuất hàng loạt với Google Antigravity Agent & Đồ án chiến dịch", desc: "• Nội dung: Ghi lệnh Action cho thao tác lặp lại (chèn logo, áp khung khuyến mãi), xử lý hàng loạt thư mục ảnh với Batch/Image Processor và xuất file tối ưu dung lượng.\n• Ứng dụng AI: Giao việc cho Google Antigravity Agent tự viết mã script (.jsx) theo yêu cầu tiếng Việt (tự gắn khung sale hàng trăm ảnh SKU, thay giá tự động, xuất đồng loạt đa kích thước) và kiểm duyệt chuẩn quảng cáo.\n• Thực hành: Tạo 1 tập lệnh tự động hóa cá nhân phục vụ bán hàng và hoàn thiện trọn bộ đồ án chiến dịch quảng cáo cho chính sản phẩm của học viên." }
          ]
        },
        {
          id: "ps-wedding",
          tabLabel: "3. Ảnh Cưới Studio Bằng Photoshop & AI",
          title: "ẢNH CƯỚI STUDIO BẰNG PHOTOSHOP & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy màu sắc ảnh cưới, Quản lý file RAW & Bố cục Album", desc: "• Nội dung: Thiết lập không gian màu chuẩn in ấn Photobook (CMYK/sRGB), mở và cân chỉnh cơ bản file RAW qua Camera Raw, thiết lập kích thước trang đôi Album cưới (30x30cm, 25x38cm) và chừa lề xén (Bleed) an toàn.\n• Ứng dụng AI: Dùng Google Gemini đóng vai trò Creative Director để phân tích concept bộ ảnh (Hàn Quốc trong trẻo, Vintage phim nhựa, Sang trọng cổ điển), gợi ý bảng màu (Color Palette) và bố cục dàn trang.\n• Thực hành: Dựng khung dàn trang (Layout Wireframe) chuẩn in ấn cho 3 trang đôi đầu tiên của cuốn Album cưới." },
            { num: "Buổi 2", title: "Tách nền dâu rể sắc nét & Xử lý voan cưới, tóc bay phức tạp", desc: "• Nội dung: Thành thạo Select & Mask kết hợp Refine Edge Brush và các chế độ hòa trộn (Screen, Multiply) để tách mượt mà chi tiết voan cưới xuyên thấu, tà váy lụa và tóc bay ngược nắng.\n• Ứng dụng AI: Dùng Gemini gợi ý phông nền studio/ngoại cảnh khớp hướng sáng, kết hợp tách lớp nhanh chủ thể bằng Nano Banana trước khi tinh chỉnh biên ảnh trong Photoshop.\n• Thực hành: Tách nền cô dâu mặc váy voan dài và ghép vào phông nền studio hoặc bối cảnh ngoại cảnh mới tự nhiên." },
            { num: "Buổi 3", title: "Retouch da cao cấp (High-End Skin Retouching) & Giữ nguyên nhận diện", desc: "• Nội dung: Làm mịn da giữ nguyên hạt lỗ chân lông bằng kỹ thuật tách tần số (Frequency Separation), tạo khối sáng tối khuôn mặt với Dodge & Burn và xử lý nếp nhăn trên váy cưới, vest chú rể.\n• Ứng dụng AI: Tải ảnh chân dung cận mặt lên Gemini để AI phân tích vùng đổ bóng chưa đều trên da, gợi ý thông số cân bằng sắc độ da cô dâu – chú rể hài hòa mà không làm biến dạng đường nét khuôn mặt.\n• Thực hành: Hậu kỳ hoàn chỉnh 3 ảnh chân dung cưới cận cảnh đạt chuẩn in ảnh cổng 60x90cm sắc nét." },
            { num: "Buổi 4", title: "Chỉnh dáng (Liquify) & Cân chỉnh tỷ lệ thẩm mỹ tự nhiên", desc: "• Nội dung: Sử dụng công cụ Liquify (Forward Warp, Pucker, Bloat, Face-Aware Liquify) để tinh chỉnh nhẹ nhàng vóc dáng, đường nét khuôn mặt, độ bồng bềnh của váy cưới và khóa vùng nền không bị méo (Freeze Mask).\n• Ứng dụng AI: Dùng Gemini kiểm tra đối chiếu tỷ lệ cơ thể và đường thẳng kiến trúc hậu cảnh nhằm phát hiện sớm lỗi cong méo do kéo chỉnh quá tay.\n• Thực hành: Tinh chỉnh dáng vóc cô dâu – chú rể tự nhiên, thanh thoát trên cả ảnh đứng toàn thân và ảnh ngồi." },
            { num: "Buổi 5", title: "Phục chế chi tiết, Xóa vật thể thừa & Mở rộng khung hình AI", desc: "• Nội dung: Xóa người qua đường, dây điện, rác nền hoặc vết bẩn trên sàn studio bằng Spot Healing Brush, Clone Stamp, Patch Tool và Content-Aware Fill.\n• Ứng dụng AI: Kết hợp Generative Fill / Generative Expand với câu lệnh (Prompt) tối ưu từ Gemini để mở rộng khung hình ảnh ngang thành ảnh cổng dọc, thêm hoa tươi, ánh nắng chiều hoặc cánh hoa bay.\n• Thực hành: Biến ảnh chụp ngoại cảnh bị vướng người và thiếu góc thành ảnh cổng cưới hoàn chỉnh, lãng mạn." },
            { num: "Buổi 6", title: "Blend màu ảnh cưới đa phong cách & Hòa trộn ánh sáng studio", desc: "• Nội dung: Làm chủ bộ công cụ Camera Raw Filter, Curves, Selective Color, Color Balance và Gradient Map để tạo các preset màu cưới thịnh hành (Tone Hàn Quốc trong trẻo, Tone Film ấm áp, Tone Đen Trắng nghệ thuật).\n• Ứng dụng AI: Dùng Gemini trích xuất công thức màu từ ảnh mẫu (Reference) của các studio lớn và hướng dẫn thông số chỉnh từng kênh màu để đồng bộ toàn bộ album.\n• Thực hành: Blend màu đồng nhất cho chuỗi 10 ảnh cưới trong cùng một bối cảnh sáng khác nhau." },
            { num: "Buổi 7", title: "Dàn trang Album Photobook & Nghệ thuật chữ (Wedding Typography)", desc: "• Nội dung: Ứng dụng Clipping Mask, Smart Object và hệ thống lưới (Grid) để dàn trang Album cưới hiện đại; sử dụng bộ font chữ viết tay (Script/Calligraphy) Việt hóa tinh tế cho trang bìa và thiệp báo hỷ.\n• Ứng dụng AI: Dùng Gemini sáng tạo câu trích dẫn tình yêu (Quotes) tiếng Việt/tiếng Anh giàu cảm xúc và gợi ý cách phối cặp font tiêu đề – nội dung sang trọng.\n• Thực hành: Hoàn thiện thiết kế trang bìa Album, 4 trang đôi nội dung và 1 mẫu thiệp cưới điện tử kèm Mockup trình bày." },
            { num: "Buổi 8", title: "Tự động hóa hậu kỳ hàng loạt với Google Antigravity Agent & Đồ án Album cưới", desc: "• Nội dung: Ghi lệnh Action chạy màu và làm mịn da nhanh, xử lý hàng loạt hàng trăm file ảnh tiệc cưới bằng Batch / Image Processor và xuất file chuẩn in ấn/gửi khách xem duyệt.\n• Ứng dụng AI: Giao việc cho Google Antigravity Agent tự viết mã script (.jsx) theo yêu cầu tiếng Việt (tự động chèn logo studio vào góc ảnh tiệc, tự động dàn ảnh vào khung trang album có sẵn, xuất đồng loạt file độ phân giải cao in ấn và file nén gửi Zalo/Facebook) cùng Agent kiểm tra lỗi hệ màu/lề xén trước khi xuất in.\n• Thực hành: Tạo 1 tập lệnh tự động hóa cá nhân cho quy trình studio và hoàn thiện trọn bộ ảnh." }
          ]
        }
      ]
    },
    {
      id: "illustrator",
      navName: "Illustrator",
      icon: "🚀",
      badge: "Vector & In Ấn",
      title: "Khóa Học ILLUSTRATOR Theo Yêu Cầu",
      shortDesc: "Làm chủ đồ họa Vector không vỡ nét: thiết kế Logo, bộ nhận diện thương hiệu chuyên nghiệp, bình trang xuất file chuẩn xưởng in CMYK và vẽ minh họa Concept Art ấn tượng.",
      thumbnail: "https://lh3.googleusercontent.com/d/1vlFZccTbBRWrB4cjDqyrS8LueCQC4w5x",
      posters: [
        "https://lh3.googleusercontent.com/d/1ksxTCArLcvdCJ59FgfXqtVI5YSKuozPh",
        "https://lh3.googleusercontent.com/d/1z6HcqI-970E__fO0mDBTmpYdeEpyAclN",
        "https://lh3.googleusercontent.com/d/1vlFZccTbBRWrB4cjDqyrS8LueCQC4w5x"
      ],
      sessionsCount: "8 Buổi / Khóa",
      priceOnline: 2800000,
      priceOffline: 3600000,
      highlights: [
        "Illustrator Cơ Bản & AI: Vector, Pen Tool, Typography, Logo, Bao bì & Antigravity (8 buổi)",
        "Illustrator Ứng Dụng In Ấn & AI: CMYK, Dieline, Bao bì, Prepress & Bình bài tự động (8 buổi)",
        "Illustrator Vẽ Minh Họa, Thiết Kế Quảng Cáo & AI: Mascot, Isometric, Pattern & Script (8 buổi)"
      ],
      tracks: [
        {
          id: "ill-basic",
          tabLabel: "1. Illustrator Cơ Bản & AI",
          title: "ILLUSTRATOR CƠ BẢN & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy Đồ họa Vector & Làm chủ không gian làm việc Illustrator", desc: "• Mục tiêu: Hiểu bản chất đồ họa Vector vs Bitmap, thiết lập chuẩn hệ màu in ấn/hiển thị và thao tác thành thạo trên giao diện Illustrator.\n• Nội dung chính: Phân biệt Vector và Bitmap; thiết lập Artboard chuẩn cho Digital (RGB) và In ấn (CMYK); làm chủ Shape Tools, Selection, Direct Selection, Transform; quản lý Layer, Group, Align & Smart Guides.\n• Ứng dụng AI Gemini: Sử dụng Gemini phân tích brief khách hàng, lên cấu trúc kích thước bộ ấn phẩm chuẩn cho từng nền tảng.\n• Thực hành: Thiết kế bộ Icon tối giản và bố cục Poster hình học cơ bản." },
            { num: "Buổi 2", title: "Làm chủ Pen Tool & Kỹ thuật vẽ minh họa Vector (Illustration)", desc: "• Mục tiêu: Kiểm soát hoàn toàn đường cong Bezier để vẽ lại mọi hình khối phức tạp và tạo nhân vật/biểu tượng độc bản.\n• Nội dung chính: Nguyên lý điểm neo (Anchor Point) và tay nắm điều hướng (Handle) với Pen Tool và Curvature Tool; cắt ghép, hàn nối hình khối nâng cao với Pathfinder và Shape Builder Tool; tạo chiều sâu nét vẽ bằng Width Tool và Brush.\n• Ứng dụng AI Gemini: Dùng Gemini tạo ảnh tham chiếu (Reference) theo phong cách Flat Design hoặc Line Art để đồ lại (Trace) và phát triển thành vector gốc.\n• Thực hành: Vẽ nhân vật Mascot thương hiệu hoặc bộ Sticker minh họa chủ đề tự chọn." },
            { num: "Buổi 3", title: "Nghệ thuật Màu sắc, Gradient & Chuyển thể phong cách bằng AI", desc: "• Mục tiêu: Phối màu có chủ đích theo tâm lý học thị giác và tạo hiệu ứng chuyển sắc hiện đại.\n• Nội dung chính: Hệ màu, bánh xe màu sắc và cách tạo bảng màu (Color Swatches) đồng bộ; kỹ thuật tô chuyển sắc Linear, Radial, Freeform Gradient và Blend Tool tạo hiệu ứng 3D mềm mại; sử dụng Recolor Artwork đổi tông màu chỉ trong vài giây.\n• Ứng dụng AI Gemini: Khai thác Gemini gợi ý mã màu Hex theo cảm xúc thương hiệu (Brand Mood) và kiểm tra độ tương phản thị giác.\n• Thực hành: Thiết kế Banner sự kiện âm nhạc hoặc Poster quảng bá sản phẩm với hiệu ứng Gradient hiện đại." },
            { num: "Buổi 4", title: "Typography (Nghệ thuật Chữ) & Bố cục Poster Quảng cáo", desc: "• Mục tiêu: Xử lý chữ chuyên nghiệp, tạo điểm nhấn thị giác và dẫn dắt ánh nhìn người xem trên ấn phẩm truyền thông.\n• Nội dung chính: Phân loại Font chữ, Font Pairing và Visual Hierarchy; chỉnh sửa Kerning, Tracking, Leading, chạy chữ theo đường dẫn (Type on a Path) và Create Outlines cách điệu; nguyên tắc bố cục 1/3, Grid System và White Space.\n• Ứng dụng AI Gemini: Sử dụng Gemini viết Headline thu hút, rút gọn thông điệp quảng cáo (Copywriting) phù hợp từng khung bố cục.\n• Thực hành: Thiết kế Key Visual & Bộ Banner Social Media (Facebook, Instagram) hoàn chỉnh." },
            { num: "Buổi 5", title: "Hiệu ứng Vector, Clipping Mask & Xử lý hình ảnh tích hợp", desc: "• Mục tiêu: Kết hợp hài hòa giữa hình ảnh chụp thực tế và đồ họa vector để tạo ra ấn phẩm thương mại cao cấp.\n• Nội dung chính: Lồng ảnh vào khung hình với Clipping Mask và Opacity Mask; ứng dụng bộ hiệu ứng Stylize (Drop Shadow, Outer Glow), Warp và 3D cơ bản (Extrude & Bevel, Inflate); biến ảnh chụp thành vector bằng Image Trace.\n• Ứng dụng AI Gemini: Dùng Gemini lên ý tưởng Concept hình ảnh, viết prompt tạo ảnh nền/sản phẩm tách nền sạch sẽ đưa vào Illustrator phối cảnh.\n• Thực hành: Thiết kế Standee quảng cáo hoặc Bìa tạp chí / Lookbook sản phẩm." },
            { num: "Buổi 6", title: "Thiết kế Bộ Nhận Diện Thương Hiệu (Logo & Brand Identity)", desc: "• Mục tiêu: Nắm vững quy trình thiết kế Logo từ phác thảo đến hoàn thiện và ứng dụng lên các vật phẩm văn phòng.\n• Nội dung chính: Các dạng Logo phổ biến (Wordmark, Pictorial, Combination) và nguyên tắc tỷ lệ vàng; quy chuẩn khoảng cách an toàn (Clear Space), kích thước tối thiểu và biến thể màu; thiết kế Danh thiếp (Name card), Phong bì, Tiêu đề thư (Letterhead).\n• Ứng dụng AI Gemini: Đóng vai Giám đốc sáng tạo cùng Gemini brain-storm ý nghĩa biểu tượng, tên thương hiệu, slogan và viết thuyết minh ý tưởng.\n• Thực hành: Hoàn thiện bộ Logo và Name card cho một thương hiệu thực tế hoặc dự án cá nhân." },
            { num: "Buổi 7", title: "Thiết kế Bao bì, Ấn phẩm In ấn & Kỹ thuật Xuất file chuẩn", desc: "• Mục tiêu: Thiết kế được các ấn phẩm có cấu trúc vật lý và nắm chắc quy trình xuất file không lỗi cho nhà in lẫn môi trường số.\n• Nội dung chính: Tư duy trải phẳng khuôn bế (Dieline) cho hộp giấy, tem nhãn (Label) và túi xách; kỹ thuật tràn lề (Bleed), vùng an toàn (Safe Zone), Embed Images, đóng gói Package; xuất file đa định dạng PDF chuẩn in, SVG cho Web, PNG/JPG chất lượng cao.\n• Ứng dụng AI Gemini: Dùng Gemini kiểm tra Checklist lỗi kỹ thuật trước khi gửi nhà in và viết nội dung thông tin thành phần/hướng dẫn sử dụng trên bao bì.\n• Thực hành: Thiết kế hoàn chỉnh một mẫu Tem nhãn sản phẩm hoặc Hộp bao bì hoàn chỉnh." },
            { num: "Buổi 8", title: "Tự động hóa Quy trình Thiết kế với Antigravity Agent", desc: "• Mục tiêu: Ứng dụng công nghệ AI Agent để tự động hóa các tác vụ lặp lại trong Illustrator, nhân bản hàng loạt ấn phẩm và tổng kết khóa học.\n• Nội dung chính: Tư duy làm việc với Antigravity Agent; kết hợp Gemini + Antigravity Agent sinh mã ExtendScript/JavaScript điều khiển trực tiếp Illustrator (đổi text, đổi màu, căn chỉnh, Resize hàng loạt cho Ads); sản xuất 100 biến thể Banner/Voucher từ CSV/JSON; trình bày đồ án tốt nghiệp & định hướng Freelance.\n• Thực hành: Thiết lập quy trình Antigravity Agent tự động hóa xuất bộ 10 ấn phẩm truyền thông đa kích thước từ 1 thiết kế gốc." }
          ]
        },
        {
          id: "ill-print",
          tabLabel: "2. Illustrator Ứng Dụng In Ấn & AI",
          title: "ILLUSTRATOR ỨNG DỤNG IN ẤN & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy Thiết kế In ấn, Hệ màu CMYK & Thiết lập Khổ giấy Chuẩn", desc: "• Mục tiêu: Nắm vững sự khác biệt cốt lõi giữa RGB và CMYK, thiết lập file chuẩn ngay từ đầu để tránh sai màu và lỗi cắt xén.\n• Nội dung chính: Phân biệt RGB và CMYK, cài đặt Color Settings chuẩn in Offset và Kỹ thuật số; thiết lập Trim Size, Bleed và Safe Zone; quản lý Artboard đa trang, Rulers, Guides và Grid.\n• Ứng dụng AI Gemini: Phân tích quy cách in ấn từ yêu cầu khách hàng, đề xuất kích thước thành phẩm và chất liệu giấy phù hợp.\n• Thực hành: Thiết lập bộ khung chuẩn và thiết kế mẫu Name Card (Danh thiếp) 2 mặt sẵn sàng in ấn." },
            { num: "Buổi 2", title: "Kỹ thuật Vẽ Vector Chính xác & Thiết kế Ấn phẩm Văn phòng (POSM Cơ bản)", desc: "• Mục tiêu: Làm chủ công cụ vẽ vector và biến đổi hình khối để thiết kế hệ thống ấn phẩm văn phòng đồng bộ.\n• Nội dung chính: Thành thạo Pen Tool, Curvature Tool, Shape Builder và Pathfinder; thiết lập Global Swatches, màu pha (Spot Color / Pantone); kiểm soát độ dày nét tối thiểu (Hairline) để mực in không mất nét.\n• Ứng dụng AI Gemini: Gợi ý hệ bảng màu CMYK hài hòa theo ngành hàng và tạo hình ảnh tham chiếu để vector hóa thành họa tiết trang trí.\n• Thực hành: Thiết kế trọn bộ ấn phẩm văn phòng gồm Tiêu đề thư (Letterhead), Bao thư (Envelope) và Bìa kẹp hồ sơ (Folder)." },
            { num: "Buổi 3", title: "Nghệ thuật Chữ (Typography) & Dàn trang Tờ rơi, Brochure, Catalogue", desc: "• Mục tiêu: Xử lý khối văn bản lớn mạch lạc, phân cấp thông tin rõ ràng và làm chủ kỹ thuật dàn trang nhiều mặt gấp.\n• Nội dung chính: Chọn cặp Font dễ đọc trên bản in, thiết lập Paragraph Styles và Character Styles; chia cột văn bản, Text Wrap và kiểm soát lỗi rớt chữ (Orphan/Widow); cấu trúc gấp 2 (Bi-fold), gấp 3 (Tri-fold) tính toán độ bù gáy.\n• Ứng dụng AI Gemini: Biên tập nội dung giới thiệu sản phẩm, tối ưu Headline ngắn gọn và chia bố cục thông tin theo từng mặt gấp.\n• Thực hành: Thiết kế hoàn chỉnh một mẫu Tờ rơi quảng cáo (Flyer) và Brochure gấp 3 chuẩn quy cách nhà in." },
            { num: "Buổi 4", title: "Xử lý Hình ảnh Độ phân giải cao, Mask & Hiệu ứng In ấn", desc: "• Mục tiêu: Kết hợp hình ảnh chụp vào bố cục vector mà vẫn đảm bảo độ sắc nét, không vỡ hạt khi xuất bản in khổ lớn.\n• Nội dung chính: Kiểm soát độ phân giải ảnh (chuẩn 300 PPI), quản lý Links Panel và Embed; lồng ảnh bằng Clipping Mask, tạo vùng mờ với Opacity Mask; ứng dụng Blending Modes và hiệu ứng chiều sâu an toàn khi xuất phim/kẽm in.\n• Ứng dụng AI Gemini: Lên ý tưởng Concept chụp/tạo hình nền, mở rộng khung hình ảnh để đủ vùng bù xén (Bleed).\n• Thực hành: Thiết kế Standee cuốn / Standee chữ X (60x160cm hoặc 80x180cm) và Poster quảng cáo khổ lớn." },
            { num: "Buổi 5", title: "Thiết kế Tem Nhãn Sản phẩm (Label) & Kỹ thuật Tạo Đường Bế (Dieline)", desc: "• Mục tiêu: Thiết kế tem nhãn dán trên nhiều chất liệu (decal giấy, decal nhựa, decal trong, xi bạc) và tạo đường cắt bế chuẩn xác.\n• Nội dung chính: Thiết kế tem nhãn đa hình dáng (tròn, elip, bo góc, bế tự do); tạo lớp đường bế (CutContour / Dieline) tách biệt trên Layer riêng bằng màu Spot với Overprint Stroke; lưu ý nền trắng lót (White Ink) cho decal trong/kim loại.\n• Ứng dụng AI Gemini: Soạn thảo đầy đủ nội dung bắt buộc trên tem nhãn (thành phần, hướng dẫn sử dụng, cảnh báo, mã vạch) đúng quy chuẩn.\n• Thực hành: Thiết kế bộ Tem nhãn chai/lọ sản phẩm hoàn chỉnh kèm file đường bế tách lớp chuẩn xác." },
            { num: "Buổi 6", title: "Thiết kế Bao bì Hộp Giấy & Cấu trúc Trải phẳng (Packaging Design)", desc: "• Mục tiêu: Hiểu tư duy không gian 3D sang mặt phẳng 2D để dựng khuôn bế hộp giấy, túi giấy không bị ngược mặt hay lệch mép dán.\n• Nội dung chính: Đọc hiểu ký hiệu khuôn bế: đường cắt (Cut), đường cấn gấp (Crease), tai dán (Glue Tab) và khóa đáy; xử lý hướng xoay hình ảnh/chữ ở mặt nắp, mặt đáy và mặt hông; kiểm tra độ khớp họa tiết và dựng phối cảnh.\n• Ứng dụng AI Gemini: Nghiên cứu xu hướng bao bì cùng phân khúc, gợi ý Brand Story in trên vỏ hộp và kiểm tra lỗi chính tả đa ngôn ngữ.\n• Thực hành: Thiết kế hoàn chỉnh một mẫu Hộp giấy đựng sản phẩm (Hộp nắp gài hoặc Hộp âm dương) sẵn sàng sản xuất." },
            { num: "Buổi 7", title: "Chế bản Trước khi In (Prepress), Bình bài & Xuất file Chuẩn Nhà in", desc: "• Mục tiêu: Nắm vững quy trình kiểm tra kỹ thuật cuối cùng (Preflight) và đóng gói file bàn giao cho xưởng in không phát sinh lỗi.\n• Nội dung chính: Create Outlines toàn bộ chữ, Expand Appearance và xử lý màu đen thuần (100% K) cho chữ nhỏ; thiết lập Overprint và Knockout tránh hở viền; kỹ thuật bình bài cơ bản (Imposition), đóng gói Package và xuất PDF/X-1a hoặc PDF/X-4.\n• Ứng dụng AI Gemini: Tạo bảng Prepress Checklist chi tiết và soạn phiếu thông số kỹ thuật gửi xưởng in.\n• Thực hành: Kiểm lỗi, bình bài và xuất trọn bộ file in ấn hoàn chỉnh từ các dự án đã thiết kế." },
            { num: "Buổi 8", title: "Tự động hóa Bình bài & Xuất file In Hàng loạt với Antigravity Agent", desc: "• Mục tiêu: Ứng dụng AI Agent tự động hóa các công việc lặp lại trong chế bản in ấn, nhân bản dữ liệu biến đổi và hoàn thiện đồ án tốt nghiệp.\n• Nội dung chính: Kết hợp Gemini + Antigravity Agent sinh mã ExtendScript .jsx: tự động quét lỗi file in (RGB sót, font chưa Outlines, thiếu Link); tự động bình bài tem nhãn kèm Crop Marks; tự động thay dữ liệu biến đổi (tên, QR, số nhảy Voucher, mã SKU) từ CSV và xuất PDF chuẩn in; trình bày đồ án & tư vấn nhận job in ấn.\n• Thực hành: Xây dựng quy trình Antigravity Agent tự động tạo 50 mẫu Voucher / Thẻ tên có mã số riêng, bình bài lên khổ A3 và xuất PDF chuẩn in." }
          ]
        },
        {
          id: "ill-art",
          tabLabel: "3. Vẽ Minh Họa, Quảng Cáo & AI",
          title: "ILLUSTRATOR VẼ MINH HỌA, THIẾT KẾ QUẢNG CÁO & AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy Minh họa Vector & Kỹ thuật Dựng hình Khối Cơ bản", desc: "• Mục tiêu: Hiểu ngôn ngữ tạo hình trong minh họa quảng cáo (Geometric & Flat Illustration) và làm chủ quy trình dựng hình nhanh.\n• Nội dung chính: Phân tích phong cách minh họa ứng dụng cao (Flat Design, Semi-flat, Minimalist Icon); làm chủ Shape Tools, Shape Builder Tool và Pathfinder; thiết lập Grid, Smart Guides và tỷ lệ cân đối.\n• Ứng dụng AI Gemini: Phân tích brief chiến dịch, lên Concept chủ đề minh họa và tạo ảnh phác thảo tham chiếu (Reference) phong cách Flat.\n• Thực hành: Vẽ bộ Icon & Vật thể minh họa theo chủ đề chiến dịch quảng cáo (F&B, Công nghệ hoặc Du lịch)." },
            { num: "Buổi 2", title: "Làm chủ Pen Tool, Đường cong Bezier & Nét vẽ Biểu cảm", desc: "• Mục tiêu: Kiểm soát hoàn toàn đường cong mượt mà để vẽ chi tiết hữu cơ, nhân vật và tạo chiều sâu bằng độ dày mảnh của nét.\n• Nội dung chính: Đặt Anchor Point tối ưu và điều khiển Handle với Pen Tool & Curvature Tool; tạo nét thanh đậm với Width Tool và tùy biến Art/Scatter/Calligraphic Brush; vẽ Line Art và tách lớp nét – mảng màu khoa học.\n• Ứng dụng AI Gemini: Dùng Gemini tạo bản phác thảo nét chì (Sketch) từ mô tả ý tưởng để đưa vào Illustrator đồ nét chuẩn xác.\n• Thực hành: Vẽ minh họa chân dung cách điệu hoặc vật thể phức tạp theo phong cách Line Art hiện đại." },
            { num: "Buổi 3", title: "Nghệ thuật Phối màu, Đổ bóng & Tạo Chiều sâu Minh họa", desc: "• Mục tiêu: Thổi hồn vào bản vẽ vector phẳng bằng ánh sáng, bóng đổ, chất liệu hạt (Grain) và hiệu ứng chuyển sắc hiện đại.\n• Nội dung chính: Tư duy Highlight & Shadow trong minh họa 2D, cắt mảng bóng bằng Draw Inside và Clipping Mask; ứng dụng Freeform Gradient, Mesh Tool và Blend Tool; tạo hạt nhiễu Effect Grain & Opacity Mask; đổi tông màu nhanh với Recolor Artwork.\n• Ứng dụng AI Gemini: Đề xuất bảng màu theo tâm lý khách hàng mục tiêu và kiểm tra độ nổi bật của chủ thể chính.\n• Thực hành: Hoàn thiện bức tranh minh họa bối cảnh sản phẩm với đầy đủ ánh sáng, bóng đổ và hiệu ứng chất liệu." },
            { num: "Buổi 4", title: "Thiết kế Nhân vật Thương hiệu (Mascot) & Minh họa Không gian Isometric", desc: "• Mục tiêu: Xây dựng nhân vật đại diện (Mascot) có cá tính riêng cho thương hiệu và vẽ phối cảnh không gian 3D giả lập (Isometric).\n• Nội dung chính: Quy trình sáng tạo Mascot (tỷ lệ cơ thể, biểu cảm, trang phục/phụ kiện); thiết lập lưới Isometric 30 độ và dùng 3D and Materials (Extrude & Bevel, Inflate) dựng khối nhanh; tạo thư viện biểu cảm và Pose dáng.\n• Ứng dụng AI Gemini: Xây dựng Character Persona, đặt tên, viết câu chuyện và gợi ý các tư thế hành động phù hợp cho quảng cáo.\n• Thực hành: Thiết kế hoàn chỉnh 1 nhân vật Mascot thương hiệu kèm 3 biểu cảm/tư thế ứng dụng." },
            { num: "Buổi 5", title: "Kết hợp Minh họa & Typography trong Thiết kế Poster Quảng cáo", desc: "• Mục tiêu: Đưa tác phẩm minh họa vào bố cục quảng cáo thực chiến, kết hợp Typography truyền tải thông điệp bán hàng rõ ràng.\n• Nội dung chính: Phân cấp thị giác (Visual Hierarchy) cân bằng giữa minh họa và thông tin khuyến mãi; Custom Type, Type on a Path và lồng ghép chữ tương tác với nhân vật/vật thể; thiết kế Badge giảm giá, nút CTA, khung giá.\n• Ứng dụng AI Gemini: Viết Headline bắt tai, Sub-headline thuyết phục và nút CTA ngắn gọn tối ưu tỷ lệ chuyển đổi.\n• Thực hành: Thiết kế Key Visual (Hình ảnh chủ đạo) cho một chiến dịch ra mắt sản phẩm hoặc ưu đãi đặc biệt." },
            { num: "Buổi 6", title: "Thiết kế Ấn phẩm Quảng cáo Đa kênh (Social Media, Banner & POSM)", desc: "• Mục tiêu: Chuyển thể linh hoạt Key Visual minh họa sang nhiều tỷ lệ khung hình cho quảng cáo trực tuyến lẫn điểm bán.\n• Nội dung chính: Tư duy tái bố cục (Adapt Layout) trên các tỷ lệ 1:1, 9:16 (Story/TikTok), 16:9 (Banner/Cover); thiết kế chuỗi Seamless Carousel kết nối các mảng minh họa; kết hợp ảnh chụp sản phẩm thật với họa tiết vector (Photo + Illustration Hybrid).\n• Ứng dụng AI Gemini: Lên kịch bản nội dung cho chuỗi 5 slide Carousel bán hàng và gợi ý bố cục sắp xếp hình – chữ cho từng slide.\n• Thực hành: Triển khai trọn bộ 4 ấn phẩm quảng cáo đa kích thước (Post 1:1, Story 9:16, Cover, Standee) từ Key Visual đã tạo." },
            { num: "Buổi 7", title: "Thiết kế Họa tiết Bề mặt (Pattern) & Ứng dụng Bao bì, Quà tặng Thương hiệu", desc: "• Mục tiêu: Tạo bộ họa tiết lặp lại không đường nối (Seamless Pattern) từ các yếu tố minh họa để ứng dụng lên bao bì, quà tặng.\n• Nội dung chính: Tạo Seamless Pattern chuẩn xác bằng Pattern Options; ứng dụng minh họa & Pattern lên khuôn bế bao bì (Packaging), Sticker Pack và POSM; đóng gói Package, xuất SVG cho Web/App và PDF/PNG chuẩn in.\n• Ứng dụng AI Gemini: Kiểm tra Checklist hạng mục bàn giao cho khách hàng và viết bản thuyết minh ý tưởng bộ sưu tập minh họa.\n• Thực hành: Thiết kế bộ Seamless Pattern thương hiệu và hoàn thiện bộ Sticker / Bao bì minh họa độc quyền." },
            { num: "Buổi 8", title: "Tự động hóa Sản xuất Chiến dịch Quảng cáo với Antigravity Agent", desc: "• Mục tiêu: Ứng dụng Google Antigravity Agent tự động hóa thao tác lặp lại trong Illustrator, nhân bản hàng loạt biến thể quảng cáo và tổng kết.\n• Nội dung chính: Sinh mã ExtendScript .jsx cùng Gemini + Antigravity Agent: tự động đổi Brand Colors và hoán đổi biểu cảm Mascot theo phân khúc; tự động cập nhật nội dung khuyến mãi, mã giảm giá, tên chi nhánh từ CSV/JSON; tự động căn chỉnh và xuất trọn bộ kích thước Ads (Facebook, Instagram, Google Display, Zalo); trình bày đồ án & định hướng Freelance.\n• Thực hành: Xây dựng quy trình Antigravity Agent tự động nhân bản và xuất 15 biến thể Banner quảng cáo đa kích thước & đa thông điệp từ 1 file gốc." }
          ]
        }
      ]
    },
    {
      id: "ai",
      navName: "AI",
      icon: "🤖",
      badge: "Trí Tuệ Nhân Tạo (AI)",
      title: "Khóa Học Trí Tuệ Nhân Tạo Theo Yêu Cầu",
      shortDesc: "Làm chủ hệ sinh thái AI thực chiến cho công việc & sáng tạo: viết Prompt chuẩn với Google Gemini, dựng video Google Vids, nghiên cứu NotebookLM, sáng tác nhạc Suno AI, thiết kế Canva, CapCut & xây Website Wix.",
      thumbnail: "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8",
      posters: [
        "https://lh3.googleusercontent.com/d/1TRwJi19o8UoAD552goQIqNrdzeE-1-PH",
        "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8"
      ],
      sessionsCount: "10 Buổi / Khóa",
      priceOnline: 3500000,
      priceOffline: 4500000,
      highlights: [
        "AI Marketing: Gemini Gems, NotebookLM, Veo/Vids, Website, SEO, Auto-post & Antigravity Agent (10 buổi)",
        "AI Hình Ảnh & Video: Gemini, Google AI, Canva AI, Google Veo, CapCut & Antigravity Agent (10 buổi)"
      ],
      tracks: [
        {
          id: "ai-basic",
          tabLabel: "1. AI Marketing (10 Buổi)",
          title: "AI MARKETING",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "Làm chủ Google Gemini & Xây dựng \"Bộ não thương hiệu\" (Gems & NotebookLM)", desc: "• Thiết lập tài khoản, tối ưu hóa câu lệnh (Prompt Engineering) theo tư duy Marketing & Bán hàng thực chiến.\n• Sử dụng NotebookLM để nạp toàn bộ tài liệu sản phẩm, bảng giá, chính sách bảo hành và kịch bản tư vấn thành kho tri thức riêng.\n• Tạo trợ lý Gemini Gems chuyên biệt cho từng vai trò: Chuyên gia viết content Facebook/Zalo, Biên kịch video ngắn, Chuyên viên tư vấn chốt đơn." },
            { num: "Buổi 2", title: "Thiết kế hình ảnh quảng cáo & Truyền thông thương hiệu với Google AI", desc: "• Ứng dụng công cụ tạo ảnh từ hệ sinh thái Google để thiết kế banner quảng cáo, ảnh sản phẩm theo phong cách studio, poster khuyến mãi và ảnh đại diện thương hiệu.\n• Kỹ thuật giữ đồng nhất nhân vật (Consistent Character), đồng nhất nhận diện thương hiệu và xử lý bố cục chừa khoảng trống chèn chữ (Ad Typography).\n• Hoàn thiện ấn phẩm truyền thông chuẩn kích thước cho Facebook, Zalo OA, TikTok và Website." },
            { num: "Buổi 3", title: "Sản xuất Video Marketing chuyên nghiệp với Google Veo & Google Vids", desc: "• Viết kịch bản phân cảnh (Storyboard) tự động bằng Gemini theo công thức giữ chân người xem 3 giây đầu tiên.\n• Tạo thước phim quảng cáo, video giới thiệu sản phẩm chất lượng cao bằng Google Veo với các góc máy điện ảnh và chuyển động tự nhiên.\n• Kết hợp Google Vids để lồng tiếng AI tự nhiên, chèn phụ đề và xuất video chuẩn định dạng dọc (Reels/TikTok/Shorts) lẫn ngang (YouTube)." },
            { num: "Buổi 4", title: "Thiết kế Website thông tin & Trang bán hàng chuẩn chuyển đổi với AI", desc: "• Lên cấu trúc giao diện (UI/UX), bố cục nội dung trang giới thiệu doanh nghiệp và Landing Page bán hàng bằng Gemini Canvas & Google Antigravity.\n• Tạo mã nguồn website gọn nhẹ, tốc độ tải nhanh, hiển thị chuẩn trên cả điện thoại và máy tính.\n• Tích hợp nút gọi nhanh, liên kết Zalo OA, Messenger và form nhận thông tin khách hàng ngay trên website." },
            { num: "Buổi 5", title: "Viết bài chuẩn SEO Google & Tối ưu hóa nội dung Website tự động", desc: "• Nghiên cứu từ khóa khách hàng tìm kiếm, lập kế hoạch nội dung (Content Pillar) theo ngành hàng bằng Google Gemini.\n• Quy trình viết bài blog chuẩn cấu trúc SEO (thẻ Heading, Meta Description, mật độ từ khóa tự nhiên, tối ưu hình ảnh) để tăng khả năng lên top Google.\n• Xây dựng bộ mẫu câu lệnh xuất bản bài viết hàng loạt mà vẫn giữ văn phong tự nhiên, chuyên sâu." },
            { num: "Buổi 6", title: "Thiết lập hệ thống Tự động đăng bài đa kênh (Facebook, Zalo, YouTube, TikTok)", desc: "• Xây dựng lịch nội dung 30 ngày đồng bộ giữa hình ảnh, video ngắn và bài viết cho 4 nền tảng: Facebook (Profile/Fanpage), Zalo OA, YouTube Shorts và TikTok.\n• Thiết lập quy trình kết nối và tự động hóa việc lên lịch đăng bài (Auto-posting) theo khung giờ vàng.\n• Tối ưu hóa tiêu đề, mô tả và bộ hashtag riêng biệt cho từng nền tảng chỉ trong một lần thao tác." },
            { num: "Buổi 7", title: "Xây dựng Trợ lý AI với Google Antigravity Agent – Chăm sóc khách hàng tự động", desc: "• Làm quen kiến trúc Google Antigravity Agent: thiết lập quy tắc hành vi (.antigravityrules), luồng xử lý thông tin và kết nối dữ liệu sản phẩm.\n• Huấn luyện Agent tự động chào hỏi, giải đáp thắc mắc về giá, tư vấn chọn sản phẩm phù hợp và thu thập số điện thoại khách hàng 24/7.\n• Thiết lập kịch bản xử lý từ chối và chuyển tiếp cuộc hội thoại sang nhân viên thật khi gặp tình huống phức tạp." },
            { num: "Buổi 8", title: "Tích hợp Antigravity Agent trả lời tin nhắn đa nền tảng (Facebook, Zalo & Mạng xã hội)", desc: "• Kết nối hệ thống Agent vào luồng tin nhắn và bình luận trên Facebook Fanpage, Zalo OA cùng các kênh mạng xã hội liên kết.\n• Cấu hình bộ lọc nhận diện khách hàng tiềm năng, tự động phân loại nhu cầu và lưu trữ lịch sử trò chuyện.\n• Kiểm thử thực tế (Testing), tinh chỉnh độ mượt mà trong câu trả lời để đảm bảo trải nghiệm tự nhiên như nhân viên tư vấn chuyên nghiệp." },
            { num: "Buổi 9", title: "Ứng dụng AI lập kế hoạch & Tự chạy Quảng cáo đa nền tảng (Facebook, Zalo, Google, TikTok)", desc: "• Sử dụng Gemini phân tích chân dung khách hàng mục tiêu (Insight), đề xuất thông điệp quảng cáo (Hook) và ngân sách thử nghiệm phù hợp cho từng kênh.\n• Thực hành thiết lập chiến dịch quảng cáo cơ bản và chuẩn hóa nội dung/hình ảnh/video đúng chính sách của Facebook Ads, Zalo Ads, Google Search Ads và TikTok Ads.\n• Tạo nhiều phiên bản nội dung quảng cáo (A/B Testing) tự động để tìm ra mẫu quảng cáo có chi phí trên mỗi khách hàng tốt nhất." },
            { num: "Buổi 10", title: "Quản lý, Đọc chỉ số quảng cáo bằng AI & Hoàn thiện Hệ thống vận hành tổng thể", desc: "• Xuất báo cáo dữ liệu từ các trình quản lý quảng cáo đưa vào Google Gemini để phân tích hiệu quả (CPC, CPM, CTR, tỷ lệ chốt đơn) và nhận đề xuất tối ưu ngân sách.\n• Rà soát, kết nối khép kín toàn bộ quy trình: Tạo nội dung (Ảnh/Video/SEO) → Tự động đăng bài → Chạy quảng cáo thu hút khách → Antigravity Agent chăm sóc & chốt đơn.\n• Tổng kết đồ án thực tế trên chính thương hiệu của học viên và hướng dẫn bảo trì, nâng cấp hệ thống lâu dài." }
          ]
        },
        {
          id: "ai-design-video",
          tabLabel: "2. AI Hình Ảnh & Video (10 Buổi)",
          title: "AI HÌNH ẢNH & VIDEO",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "Làm chủ Google Gemini & Xây dựng Trợ lý Sáng tạo Nội dung (Gems & NotebookLM)", desc: "• Thiết lập không gian làm việc trên Google Gemini và nắm vững công thức viết câu lệnh (Prompt) chuyên sâu cho thiết kế và sản xuất video.\n• Nạp tài liệu thương hiệu, thông tin sản phẩm và phong cách truyền thông vào NotebookLM để xây dựng kho dữ liệu gốc đồng nhất.\n• Khởi tạo các trợ lý Gemini Gems chuyên biệt: Chuyên gia ý tưởng hình ảnh, Biên kịch video ngắn và Chuyên viên viết lời bình (Voiceover)." },
            { num: "Buổi 2", title: "Thiết kế Hình ảnh Quảng cáo & Truyền thông với Công cụ AI của Google", desc: "• Ứng dụng trình tạo ảnh từ hệ sinh thái Google để sản xuất ảnh sản phẩm bối cảnh studio, nhân vật minh họa, poster khuyến mãi và hình nền chuyên nghiệp.\n• Kỹ thuật kiểm soát ánh sáng, góc máy, giữ đồng nhất nhân vật (Consistent Character) và chừa khoảng trống bố cục để ghép chữ.\n• Chỉnh sửa, mở rộng khung hình và xuất file hình ảnh chất lượng cao phục vụ in ấn lẫn đăng tải mạng xã hội." },
            { num: "Buổi 3", title: "Làm chủ Canva & Ứng dụng Canva AI để Dàn trang Đa nền tảng", desc: "• Thiết lập bộ nhận diện thương hiệu (Brand Kit: bảng màu, font chữ, logo) và làm chủ tư duy bố cục, phân cấp thị giác trên Canva.\n• Kết hợp hình ảnh tạo từ Google AI vào Canva để thiết kế bộ ấn phẩm đồng bộ: bài đăng Facebook/Zalo, ảnh bìa YouTube, hình thu nhỏ (Thumbnail) và slide thuyết trình.\n• Khai thác các tính năng AI tích hợp trên Canva (tách nền, xóa vật thể, đổi kích thước tự động Magic Switch) để nhân bản thiết kế nhanh chóng." },
            { num: "Buổi 4", title: "Thiết kế Hàng loạt & Quản lý Tài nguyên Chuyên nghiệp trên Canva", desc: "• Sử dụng tính năng Tạo hàng loạt (Bulk Create) kết hợp dữ liệu từ Google Gemini để sản xuất nhanh hàng chục mẫu banner, trích dẫn hoặc thẻ thông tin sản phẩm.\n• Xây dựng hệ thống mẫu thiết kế chuẩn hóa (Templates) giúp tái sử dụng dễ dàng cho các chiến dịch định kỳ.\n• Kiểm tra chuẩn màu, độ phân giải và quy cách xuất file tối ưu cho từng nền tảng số." },
            { num: "Buổi 5", title: "Sản xuất Thước phim Điện ảnh với Google Veo", desc: "• Chuyển hóa ý tưởng từ Gemini thành kịch bản phân cảnh chi tiết (Storyboard) với mô tả chuyển động camera, ánh sáng và nhịp điệu rõ ràng.\n• Thực hành tạo video chất lượng cao bằng Google Veo: video giới thiệu sản phẩm, cảnh quay minh họa sống động và hiệu ứng chuyển cảnh mượt mà.\n• Kỹ thuật duy trì sự nhất quán về bối cảnh và phong cách hình ảnh xuyên suốt nhiều phân cảnh video khác nhau." },
            { num: "Buổi 6", title: "Dựng Video Chuyên nghiệp trên CapCut – Cắt ghép, Nhịp điệu & Âm thanh", desc: "• Làm chủ giao diện làm việc trên CapCut (PC hoặc Mobile): quản lý lớp (Track), cắt ghép chuẩn nhịp (Beat Sync) và xử lý chuyển cảnh mượt mà.\n• Kết hợp các cảnh quay tạo từ Google Veo, hình ảnh thiết kế từ Canva và cảnh quay thực tế thành một video có câu chuyện hoàn chỉnh.\n• Xử lý âm thanh chuyên sâu: lồng tiếng AI tự nhiên, lọc tạp âm, cân bằng nhạc nền và tạo phụ đề tự động chuẩn thẩm mỹ." },
            { num: "Buổi 7", title: "Kỹ xảo Nâng cao & Tối ưu Video Đa kênh trên CapCut", desc: "• Ứng dụng Keyframe (tạo chuyển động mượt cho chữ và hình ảnh), Mask (mặt nạ lồng ghép cảnh) và Chroma Key (xóa phông xanh) để nâng tầm chất lượng thị giác.\n• Chỉnh màu (Color Grading) và áp dụng hiệu ứng thị giác đồng bộ theo màu sắc thương hiệu.\n• Xuất bản và tối ưu khung hình video chuẩn cho từng nền tảng: video dọc 9:16 (TikTok, Reels, Shorts) và video ngang 16:9 (YouTube)." },
            { num: "Buổi 8", title: "Làm quen Google Antigravity Agent & Tự động hóa Quy trình Sáng tạo", desc: "• Tìm hiểu kiến trúc vận hành của Google Antigravity Agent và cách thiết lập bộ quy tắc làm việc chuẩn hóa (.antigravityrules).\n• Xây dựng luồng tự động hóa (Workflow) kết nối từ khâu lên ý tưởng, viết kịch bản đến xuất danh sách mô tả hình ảnh/video hàng loạt.\n• Cấu hình Agent tự động kiểm tra lỗi chính tả, kiểm duyệt tiêu chuẩn nội dung và sắp xếp thư mục tài nguyên gọn gàng." },
            { num: "Buổi 9", title: "Ứng dụng Antigravity Agent Vận hành Sản xuất Nội dung Hàng loạt & Đa kênh", desc: "• Triển khai Agent hỗ trợ chuyển đổi định dạng nội dung tự động: từ một ý tưởng gốc biến thành bài viết mạng xã hội, kịch bản video Veo/CapCut và nội dung thẻ thiết kế Canva.\n• Thiết lập quy trình tự động lên lịch nội dung, tối ưu tiêu đề, mô tả và bộ từ khóa/hashtag phù hợp cho từng kênh xuất bản.\n• Tinh chỉnh tốc độ và độ chính xác của Agent thông qua các tình huống thực tế trong công việc của học viên." },
            { num: "Buổi 10", title: "Tổng hợp & Hoàn thiện Hệ thống Sản xuất Nội dung Khép kín", desc: "• Thực hành xây dựng trọn vẹn một chiến dịch truyền thông thực tế từ A đến Z: Gemini lên kế hoạch → Tạo ảnh AI & dàn trang Canva → Tạo video Veo & dựng hậu kỳ CapCut → Antigravity Agent tự động hóa quy trình.\n• Đánh giá chất lượng sản phẩm đầu ra, tối ưu thời gian sản xuất và xử lý các nút thắt kỹ thuật phát sinh.\n• Hướng dẫn phương pháp cập nhật tính năng AI mới và duy trì hệ thống vận hành lâu dài sau khóa học." }
          ]
        }
      ]
    },
    {
      id: "edit-video",
      navName: "Edit video",
      icon: "🎬",
      badge: "CapCut & AI Video",
      title: "Khóa Học EDIT VIDEO Theo Yêu Cầu",
      shortDesc: "Tự tay sản xuất video ngắn TikTok, Reels, YouTube Shorts triệu view bằng CapCut PC/Mobile kết hợp kịch bản Gemini và nhạc nền bản quyền Suno AI.",
      thumbnail: "https://lh3.googleusercontent.com/d/1qnXMicjibXoy15Q5qP4FRyjJDk4O5uqZ",
      posters: [
        "https://lh3.googleusercontent.com/d/1KP4hKV5826EQilrOAouW-Z0rTEyqlEdg",
        "https://lh3.googleusercontent.com/d/1qnXMicjibXoy15Q5qP4FRyjJDk4O5uqZ"
      ],
      sessionsCount: "8 - 10 Buổi",
      priceOnline: 2800000,
      priceOffline: 3600000,
      highlights: [
        "Edit Video CapCut & AI: Dựng phim, âm thanh, Keyframe, Suno AI, Gemini & Antigravity Agent (10 buổi)",
        "Edit Video CapCut Trên Điện Thoại: Cắt ghép, Keyframe, Color Grading, Suno AI & Gemini (8 buổi)"
      ],
      tracks: [
        {
          id: "video-ai",
          tabLabel: "1. Edit Video CapCut & AI (10 Buổi)",
          title: "EDIT VIDEO CAPCUT & AI",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy dựng phim & Làm chủ giao diện CapCut", desc: "• Thiết lập thông số chuẩn cho từng nền tảng (TikTok, YouTube Shorts, Facebook Reels, YouTube ngang).\n• Thao tác cắt ghép nhịp độ cao (J-cut, L-cut), quản lý Multi-track, tách nền thông minh (Auto Cutout / Chroma Key) và hiệu ứng chuyển cảnh mượt mà.\n• Thực hành: Dựng hoàn chỉnh 1 video giới thiệu sản phẩm/dịch vụ ngắn 30 giây." },
            { num: "Buổi 2", title: "Xử lý âm thanh, giọng đọc AI & Phụ đề tự động", desc: "• Kỹ thuật lọc tạp âm, cân bằng âm lượng giọng nói và nhạc nền (Audio Ducking).\n• Tạo giọng đọc AI tiếng Việt tự nhiên, truyền cảm và đồng bộ phụ đề tự động (Auto Captions) chuẩn font, màu sắc nhận diện.\n• Thực hành: Hoàn thiện video kể chuyện hoặc review có lồng tiếng AI và phụ đề bắt mắt." },
            { num: "Buổi 3", title: "Kỹ xảo Keyframe, Tracking & Hiệu ứng thị giác", desc: "• Làm chủ Keyframe để tạo chuyển động phóng to, thu nhỏ, pan/tilt mượt mà cho ảnh tĩnh và video.\n• Sử dụng Camera Tracking để gắn chữ, nhãn dán hoặc mũi tên bám theo vật thể chuyển động trong khung hình.\n• Thực hành: Dựng video hướng dẫn thao tác (Tutorial) hoặc video biến hình có hiệu ứng bám theo chủ thể." },
            { num: "Buổi 4", title: "Chỉnh màu điện ảnh (Color Grading) & Xuất file chuẩn nét", desc: "• Cân chỉnh ánh sáng, độ tương phản, cân bằng trắng và áp dụng LUT màu đồng bộ cho toàn bộ video.\n• Kỹ thuật làm mịn da, chỉnh dáng tự nhiên cho video nhân vật và tối ưu thông số xuất file (Bitrate, FPS, độ phân giải 1080p/4K) không bị vỡ nét khi đăng mạng xã hội.\n• Thực hành: Phục hồi và chỉnh màu đồng nhất cho một vlog quay trong điều kiện thiếu sáng." },
            { num: "Buổi 5", title: "Sáng tác nhạc độc quyền & Nhạc nền video với Suno AI", desc: "• Cách viết lời bài hát, nhạc hiệu (Jingle) quảng cáo và mô tả phong cách âm nhạc (Style of Music, nhạc cụ, tiết tấu, giọng hát) chuẩn xác trên Suno AI.\n• Kỹ thuật mở rộng đoạn nhạc (Extend), tạo nhạc không lời (Instrumental) không dính bản quyền và tách/ghép beat khớp nhịp dựng trên CapCut.\n• Thực hành: Sáng tác hoàn chỉnh 1 bài nhạc thương hiệu hoặc nhạc nền bắt tai để lồng ghép vào video." },
            { num: "Buổi 6", title: "Thiết kế hình ảnh, B-roll & Thumbnail thu hút bằng AI Gemini", desc: "• Ứng dụng AI Gemini tạo hình ảnh minh họa (B-roll), nhân vật đại diện và bối cảnh đồng nhất phong cách để đưa vào video CapCut.\n• Thiết kế ảnh bìa (Thumbnail) chuẩn tỷ lệ 16:9 và 9:16 với bố cục nổi bật, tăng tỷ lệ nhấp (CTR).\n• Thực hành: Tạo bộ 10 ảnh B-roll và 3 mẫu Thumbnail chuyên nghiệp cho kênh." },
            { num: "Buổi 7", title: "Thiết kế bộ nhận diện kênh & Đồ họa động (Motion Graphics)", desc: "• Kết hợp AI Gemini và CapCut thiết kế khung viền video (Frame), thanh tiêu đề (Lower Third), nút kêu gọi hành động (CTA Subscribe/Mua hàng) mang dấu ấn thương hiệu riêng.\n• Tạo mẫu dự án chuẩn (Template) để tái sử dụng nhanh cho các video sau.\n• Thực hành: Đóng gói bộ Template nhận diện kênh hoàn chỉnh." },
            { num: "Buổi 8", title: "Tự động hóa quy trình sản xuất với Google Antigravity Agent", desc: "• Thiết lập trợ lý tự động hóa Google Antigravity Agent hỗ trợ nghiên cứu xu hướng, tổng hợp ý tưởng và xuất hàng loạt kịch bản theo cấu trúc chuẩn.\n• Tự động hóa khâu tạo file phụ đề (.srt), tiêu đề SEO, mô tả video, bộ hashtag và quy trình kiểm tra lỗi trước khi xuất bản.\n• Thực hành: Xây dựng luồng làm việc tự động giúp rút ngắn đáng kể thời gian chuẩn bị nguyên liệu và tối ưu SEO video." },
            { num: "Buổi 9", title: "Dựng video bán hàng & Video quảng cáo chuyển đổi cao", desc: "• Cấu trúc dựng video quảng cáo chuẩn AIDA/PAS: Kết hợp quay thật, nhạc Suno AI, ảnh Gemini và hiệu ứng chữ nhấn mạnh ưu đãi.\n• Kỹ thuật lồng ghép đánh giá khách hàng (Feedback), so sánh trước – sau và chèn hiệu ứng âm thanh (SFX) kích thích hành động mua hàng.\n• Thực hành: Dựng hoàn chỉnh 1 video chạy quảng cáo sản phẩm/dịch vụ thực tế." },
            { num: "Buổi 10", title: "Ứng dụng thực tế", desc: "• Học viên tự sáng tác nhạc trên Suno, tạo hình ảnh bằng Gemini, xử lý tự động hóa qua Antigravity Agent và dựng hoàn chỉnh 1 video chiến dịch tổng hợp trên CapCut.\n• Tinh chỉnh chi tiết kỹ thuật, hướng dẫn cách đăng tải tối ưu thuật toán TikTok, Reels, Shorts và bàn giao bộ tài nguyên độc quyền." }
          ]
        },
        {
          id: "video-capcut",
          tabLabel: "2. Edit Video CapCut Trên Điện Thoại (8 Buổi)",
          title: "EDIT VIDEO CAPCUT TRÊN ĐIỆN THOẠI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Làm chủ giao diện CapCut Mobile & Tư duy cắt ghép nhịp điệu", desc: "• Nội dung trọng tâm: Thiết lập thông số dự án chuẩn đa nền tảng (TikTok, Reels, Shorts), làm quen không gian làm việc trên màn hình cảm ứng.\n• Kỹ thuật thực hành: Cắt, tách, nối clip mượt mà, điều chỉnh tốc độ cơ bản và nâng cao (Speed Curve / Tua biến thiên), đồng bộ nhịp cắt theo tiết tấu nhạc nền.\n• Sản phẩm sau buổi học: 01 video ngắn bắt trend biến hình hoặc vlog nhịp điệu nhanh, chuyển cảnh dứt khoát." },
            { num: "Buổi 2", title: "Kỹ thuật Keyframe, Hiệu ứng chuyển cảnh & Lớp phủ (Overlay)", desc: "• Nội dung trọng tâm: Mở khóa tư duy chuyển động tự do bằng Keyframe trên điện thoại và xử lý đa lớp hình ảnh.\n• Kỹ thuật thực hành: Tạo hiệu ứng zoom mượt, lia máy giả lập bằng Keyframe; kết hợp lớp phủ (Overlay), chế độ hòa trộn (Blend), tách nền tự động và xóa vật thể thừa.\n• Sản phẩm sau buổi học: 01 video review sản phẩm hoặc video giới thiệu dịch vụ có hiệu ứng chèn khung hình phụ và chuyển cảnh sáng tạo." },
            { num: "Buổi 3", title: "Thiết kế chữ (Typography), Phụ đề tự động & Nhãn dán", desc: "• Nội dung trọng tâm: Giữ chân người xem trong 3 giây đầu bằng hệ thống chữ rõ nét, đúng bố cục vùng an toàn (Safe Zone).\n• Kỹ thuật thực hành: Tạo phụ đề tự động tiếng Việt chuẩn xác, tùy chỉnh font chữ thương hiệu, hiệu ứng chữ chạy (Text Animation) và sử dụng Sticker điều hướng tương tác.\n• Sản phẩm sau buổi học: 01 video chia sẻ kiến thức hoặc bán hàng có phụ đề nổi bật, bố cục chuẩn hiển thị trên điện thoại." },
            { num: "Buổi 4", title: "Chỉnh màu điện ảnh (Color Grading) & Làm đẹp chủ thể", desc: "• Nội dung trọng tâm: Đồng bộ ánh sáng và màu sắc giữa các cảnh quay bằng camera điện thoại trong điều kiện thiếu sáng hoặc lệch tông.\n• Kỹ thuật thực hành: Cân chỉnh độ phơi sáng, tương phản, nhiệt độ màu, đường cong HSL; áp dụng bộ lọc màu (Filter) và công cụ làm mịn da, chỉnh dáng tự nhiên.\n• Sản phẩm sau buổi học: 01 video phong cách sống (Lifestyle) hoặc chân dung có tông màu đồng nhất, sắc nét." },
            { num: "Buổi 5", title: "Xử lý âm thanh chuyên sâu & Lồng tiếng chuẩn phòng thu", desc: "• Nội dung trọng tâm: Tối ưu chất lượng giọng nói để video nghe rõ ràng, cuốn hút ngay cả khi quay ngoài trời.\n• Kỹ thuật thực hành: Thu âm giọng đọc trực tiếp trên app, lọc tạp âm môi trường, cân bằng âm lượng (Auto Volume), chèn hiệu ứng âm thanh (SFX) và lồng nhạc nền không lấn tiếng nói.\n• Sản phẩm sau buổi học: 01 video kể chuyện (Storytelling) hoặc hướng dẫn sử dụng sản phẩm có giọng đọc truyền cảm và hiệu ứng âm thanh sinh động." },
            { num: "Buổi 6", title: "Sáng tác nhạc nền & Bài hát độc quyền trên điện thoại với Suno AI", desc: "• Nội dung trọng tâm: Tự tạo nhạc nền không lo bản quyền và bài hát mang dấu ấn thương hiệu cá nhân ngay trên trình duyệt điện thoại.\n• Kỹ thuật thực hành: Viết lời bài hát theo chủ đề bằng tiếng Việt có vần điệu; chọn thể loại nhạc (Pop, Lo-fi, Rap, Acoustic...); tinh chỉnh cấu trúc đoạn (Verse, Chorus) và tải file âm thanh chất lượng cao về máy.\n• Sản phẩm sau buổi học: 01 bản nhạc nền độc quyền hoặc bài hát giới thiệu kênh/sản phẩm để đưa trực tiếp vào CapCut." },
            { num: "Buổi 7", title: "Tạo ảnh minh họa, Thumbnail & Bối cảnh bằng AI Gemini", desc: "• Nội dung trọng tâm: Khai thác sức mạnh tạo ảnh của Google Gemini trên điện thoại để có nguồn tài nguyên hình ảnh độc đáo mà không cần tự chụp.\n• Kỹ thuật thực hành: Viết câu lệnh (Prompt) tạo ảnh nhân vật đồng nhất, ảnh minh họa theo kịch bản, thiết kế ảnh bìa (Thumbnail) thu hút lượt nhấp và mở rộng/thay đổi bối cảnh.\n• Sản phẩm sau buổi học: Bộ 5–10 hình ảnh minh họa chất lượng cao và 01 ảnh bìa chuẩn tỷ lệ 9:16 & 16:9 phục vụ dựng video." },
            { num: "Buổi 8", title: "Đồ án tổng hợp – Dựng video hoàn chỉnh kết hợp CapCut, Suno AI & Gemini", desc: "• Nội dung trọng tâm: Quy trình khép kín từ ý tưởng đến xuất bản video hoàn chỉnh hoàn toàn trên điện thoại.\n• Kỹ thuật thực hành: Kết hợp hình ảnh tạo từ Gemini, bản nhạc sáng tác từ Suno AI và kỹ thuật dựng, hiệu ứng, phụ đề trên CapCut; xuất file 1080p/4K 60fps tối ưu thuật toán hiển thị." }
          ]
        }
      ]
    },
    {
      id: "web",
      navName: "Web",
      icon: "🌐",
      badge: "Website & AI Veo 3",
      title: "Khóa Học Tạo Web Với AI Theo Yêu Cầu",
      shortDesc: "Tự tay xây dựng Website chuyên nghiệp chuẩn SEO Google trên Wix mà không cần biết lập trình: kết hợp Gemini viết bài bán hàng, tạo bộ ảnh AI độc quyền và chế tác video Veo 3 nhúng web.",
      thumbnail: "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW",
      posters: [
        "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW"
      ],
      sessionsCount: "10 Buổi / Khóa",
      priceOnline: 3500000,
      priceOffline: 4500000,
      highlights: [
        "Xây dựng Website Wix chuyên nghiệp & tối ưu giao diện Mobile Responsive (Buổi 1–4)",
        "Gemini viết Copywriting chuẩn chuyển đổi & tạo bộ ảnh AI cho Website (Buổi 5–7)",
        "Chế tác Video AI Veo 3 nhúng web & tối ưu SEO Google On-page (Buổi 8–10)"
      ],
      tracks: [
        {
          id: "web-ai-full",
          tabLabel: "Thiết Kế Web Với AI (10 Buổi)",
          title: "KHÓA HỌC THIẾT KẾ WEB VỚI AI (Wix • Gemini • Veo 3 • SEO)",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "Ứng dụng Google Gemini tạo kho hình ảnh chuyên nghiệp cho Website", desc: "Tư duy cấu trúc câu lệnh tạo ảnh quảng cáo, ảnh không gian làm việc, ảnh sản phẩm sắc nét. Kỹ thuật giữ đồng nhất phong cách màu sắc và ánh sáng xuyên suốt toàn bộ website. Tạo ảnh Hero Banner khổ ngang, ảnh nền và hình minh họa cho từng mục dịch vụ." },
            { num: "Buổi 2", title: "Thiết kế Logo & Định hình Bộ nhận diện thương hiệu với Gemini", desc: "Phân tích tâm lý màu sắc và lựa chọn phong cách Logo phù hợp ngành nghề. Dùng Gemini phác thảo và tinh chỉnh các phương án Logo, Favicon. Chốt bảng mã màu Hex và cặp Font chữ chính/phụ để áp dụng đồng bộ lên giao diện web." },
            { num: "Buổi 3", title: "Biên tập, dàn trang & Đóng gói hình ảnh chuẩn Web trên Canva", desc: "Tách nền Logo, xử lý ảnh độ phân giải cao và xuất định dạng tối ưu cho web. Thiết kế hệ thống Banner khuyến mãi, thẻ dịch vụ, ảnh đại diện chia sẻ link. Quy chuẩn kích thước và dung lượng ảnh giúp website tải nhanh dưới 2 giây." },
            { num: "Buổi 4", title: "Lên kịch bản & Tạo video giới thiệu thương hiệu bằng AI", desc: "Dùng Gemini viết kịch bản video giới thiệu doanh nghiệp/cá nhân ngắn gọn, đánh trúng tâm lý khách hàng. Ứng dụng công cụ tạo video AI tạo các cảnh quay minh họa hiện đại, chuyên nghiệp mà không cần quay phim phức tạp." },
            { num: "Buổi 5", title: "Dựng & Edit video hoàn chỉnh bằng CapCut để nhúng lên Website", desc: "Cắt ghép, lồng nhạc nền bản quyền, chèn hiệu ứng chuyển cảnh mượt mà và tạo phụ đề tự động chuẩn tiếng Việt. Kỹ thuật xuất video tối ưu dung lượng và gắn mã nhúng lên website không làm nặng trang." },
            { num: "Buổi 6", title: "Nghiên cứu từ khóa & Xây dựng kiến trúc Website chuẩn SEO Google", desc: "Tìm kiếm và phân loại bộ từ khóa khách hàng thường xuyên tra cứu trên Google. Thiết kế cấu trúc điều hướng, phân bổ từ khóa vào các thẻ tiêu đề và xây dựng nội dung trang chủ thuyết phục." },
            { num: "Buổi 7", title: "Xây dựng giao diện Website thực tế với Google Antigravity", desc: "Làm quen môi trường làm việc của Google Antigravity và cách giao tiếp với AI để sinh mã nguồn sạch. Lắp ráp bố cục các phần: Thanh điều hướng, Hero Banner, Giới thiệu, Bảng giá/Dịch vụ, Thư viện hình ảnh & Video. Tối ưu hiển thị tương thích đa thiết bị mượt mà trên cả điện thoại và máy tính." },
            { num: "Buổi 8", title: "Hoàn thiện tính năng tương tác & Tối ưu kỹ thuật SEO On-page", desc: "Tích hợp nút gọi nhanh, nút chat Zalo/Messenger nổi, biểu mẫu đăng ký tư vấn nhận thông báo về Email/Google Sheets. Cài đặt các yếu tố SEO cốt lõi: Thẻ Title, Meta Description, thẻ Alt cho toàn bộ hình ảnh, tệp sitemap.xml, robots.txt và dữ liệu có cấu trúc." },
            { num: "Buổi 9", title: "Đưa Website lên GitHub, mua & kết nối Tên miền xuất bản trực tuyến", desc: "Tạo tài khoản, khởi tạo kho lưu trữ và đẩy toàn bộ mã nguồn website lên GitHub Pages. Hướng dẫn chọn mua tên miền phù hợp tại nhà đăng ký uy tín. Cấu hình bản ghi DNS, kích hoạt chứng chỉ bảo mật HTTPS/SSL và khai báo website lên Google Search Console để Google lập chỉ mục." },
            { num: "Buổi 10", title: "Xây dựng hệ thống Antigravity Agent tự động hóa đăng bài Mạng xã hội", desc: "Thiết lập quy trình làm việc và quy tắc vận hành cho Antigravity Agent. Tự động hóa chuỗi sản xuất nội dung: Agent tự động lấy thông tin từ website → viết bài chuẩn từng nền tảng → tạo ảnh/kịch bản đi kèm. Thiết lập lịch trình tự động đăng bài và gắn liên kết điều hướng khách hàng từ mạng xã hội về website chính thức để tăng trưởng traffic bền vững." }
          ]
        }
      ]
    },
    {
      id: "theo-yeu-cau",
      navName: "Theo Yêu Cầu",
      icon: "🎯",
      badge: "",
      title: "Khóa Học THEO YÊU CẦU",
      shortDesc: "Giáo án thiết kế riêng 100% theo mục tiêu thực tế của bạn — học đúng phần mềm bạn cần, giải quyết trực tiếp file dự án, sản phẩm và công việc đang làm với lộ trình 1 kèm 1 linh hoạt.",
      thumbnail: "3d-question",
      posters: [],
      sessionsCount: "",
      priceOnline: 0,
      priceOffline: 0,
      highlights: [
        "Lộ trình cá nhân hóa 1 kèm 1: Chọn đúng kỹ năng & bài toán công việc bạn cần giải quyết",
        "Đào tạo Doanh nghiệp & Nhóm: Chuẩn hóa quy trình thiết kế, AI & truyền thông cho đội ngũ",
        "Khóa Cấp Tốc xử lý việc gấp: Cầm tay chỉ việc hoàn thành dự án ngay trong thời gian ngắn"
      ],
      tracks: [
        {
          id: "custom-personal",
          tabLabel: "Tự Thiết Kế Giáo Án Theo Nhu Cầu",
          title: "Khóa Học THEO YÊU CẦU",
          duration: "Linh hoạt",
          priceOffline: 0,
          priceOnline: 0,
          sessions: []
        }
      ]
    }
  ]
};

// Cấu hình SEO động cho từng trang theo bộ từ khóa mục tiêu
const SEO_CONFIG = {
  home: {
    title: "Khóa Học Ứng Dụng AI | Dạy Kèm 1 Kèm 1: Tạo Web AI, Photoshop, Illustrator, Edit Video Theo Yêu Cầu",
    desc: "Đào tạo 1 kèm 1 & dạy nhóm thực chiến tại Tân An, Long An & Online: Khóa học ứng dụng AI, trí tuệ nhân tạo, tạo web với AI, Photoshop, Illustrator, Edit Video theo yêu cầu."
  },
  "theo-yeu-cau": {
    title: "Khóa Học Theo Yêu Cầu 1 Kèm 1 | Thiết Kế Đồ Họa & AI Theo Nhu Cầu Riêng",
    desc: "Khóa học theo yêu cầu 1 kèm 1: Cá nhân hóa lộ trình học theo mục tiêu công việc, ngành nghề cụ thể hoặc dự án doanh nghiệp. Giáo viên qua nhà hoặc Online linh hoạt."
  },
  photoshop: {
    title: "Khóa Học Photoshop Theo Yêu Cầu | Học Thiết Kế Quảng Cáo & Ảnh Cưới Với AI 1 Kèm 1",
    desc: "Khóa học Photoshop theo yêu cầu 1 kèm 1 thực chiến (Online Zoom/Google Meet hoặc Giáo viên qua nhà). Làm chủ cắt ghép, tách nền AI, Retouch và thiết kế Banner quảng cáo."
  },
  illustrator: {
    title: "Khóa Học Illustrator Theo Yêu Cầu | Thiết Kế Vector, Ấn Phẩm In Ấn & Vẽ Minh Họa",
    desc: "Khóa học Illustrator theo yêu cầu 1 kèm 1 từ cơ bản đến chuyên sâu: Thiết kế Logo, Bộ nhận diện thương hiệu, kỹ thuật bình trang in ấn CMYK và Vẽ minh họa Concept Art."
  },
  ai: {
    title: "Khóa Học Trí Tuệ Nhân Tạo Theo Yêu Cầu | Làm Chủ Gemini, Google Vids, Suno AI, Canva",
    desc: "Khóa học trí tuệ nhân tạo theo yêu cầu: Đào tạo thực chiến Google Gemini, tạo ảnh AI, dựng video Google Vids, sáng tác nhạc Suno AI, NotebookLM và thiết kế Canva."
  },
  "edit-video": {
    title: "Khóa Học Edit Video Theo Yêu Cầu | Dựng Video AI & CapCut Thực Chiến 1 Kèm 1",
    desc: "Khóa học Edit Video theo yêu cầu: Sản xuất video TikTok, Reels, YouTube Shorts triệu view với CapCut PC/Mobile kết hợp kịch bản Gemini và nhạc nền Suno AI."
  },
  web: {
    title: "Khóa Học Tạo Web Với AI | Tự Làm Website Wix Chuẩn SEO Bằng Gemini & Veo 3",
    desc: "Khóa học tạo web với AI thực chiến 1 kèm 1: Tự tay xây dựng website chuẩn SEO Google trên máy tính & điện thoại với Wix, Gemini viết bài và video AI Veo 3."
  }
};

// Cấu hình thông tin liên hệ & từ khóa SEO mặc định của Website
const DEFAULT_SITE_SETTINGS = {
  brandName: "KHÓA HỌC ỨNG DỤNG AI",
  phone: "0916172524",
  zalo: "0916172524",
  email: "hocviendohoa2@gmail.com",
  address: "Tân An, Long An",
  joinClassMode: "game",
  joinClassExternalUrl: "",
  metaKeywords: "khóa học ứng dụng ai, khóa học trí tuệ nhân tạo theo yêu cầu, khóa học tạo web với ai, khóa học photoshop theo yêu cầu, khóa học illustrator theo yêu cầu, khóa học edit video theo yêu cầu, khóa học theo yêu cầu",
  seoKeywords: [
    { text: "Khóa học ứng dụng AI", cat: "home" },
    { text: "Khóa học trí tuệ nhân tạo theo yêu cầu", cat: "ai" },
    { text: "Khóa học tạo web với AI", cat: "web" },
    { text: "Khóa học Photoshop theo yêu cầu", cat: "photoshop" },
    { text: "Khóa học Illustrator theo yêu cầu", cat: "illustrator" },
    { text: "Khóa học Edit Video theo yêu cầu", cat: "edit-video" },
    { text: "Khóa học theo yêu cầu", cat: "theo-yeu-cau" }
  ]
};

// Cấu hình mặc định cho Form Đăng Ký & Bộ Tính Học Phí
const DEFAULT_REGISTRATION_CONFIG = {
  badgeTitle: "Đăng Ký Nhận Giáo Án",
  formTitle: "Đăng Ký Khóa Học Ứng Dụng AI",
  calcBadgeTitle: "Tính Học Phí & Liên Hệ",
  calcTitle: "Tra Cứu Học Phí Khóa Học",
  submitBtnText: "Gửi Đăng Ký Về Mail (Submit)",
  interestCourses: [
    { id: "custom", name: "Theo Yêu Cầu", icon: "", value: "Khóa học Theo yêu cầu riêng (1 kèm 1)", checked: false },
    { id: "ps", name: "Photoshop", icon: "", value: "Khóa học Photoshop theo yêu cầu", checked: false },
    { id: "ill", name: "Illustrator", icon: "", value: "Khóa học Illustrator theo yêu cầu", checked: false },
    { id: "ai", name: "Trí Tuệ Nhân Tạo (AI)", icon: "", value: "Khóa học Trí tuệ nhân tạo theo yêu cầu", checked: false },
    { id: "video", name: "Edit Video", icon: "", value: "Khóa học Edit Video theo yêu cầu", checked: false },
    { id: "web", name: "Tạo Web", icon: "", value: "Khóa học ứng dụng AI - Tạo Web với AI", checked: false },
    { id: "free", name: "Khóa Học Miễn Phí", icon: "", value: "Khóa Học Miễn Phí (Trải nghiệm / Học thử)", checked: false }
  ],
  calcCourses: [
    { id: "custom-personal", name: "Khóa học Theo Yêu Cầu - Tự Thiết Kế", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "custom-business", name: "Khóa học Theo Yêu Cầu - Doanh Nghiệp", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "custom-express", name: "Khóa học Theo Yêu Cầu - Cấp Tốc", sessions: 6, online: 2400000, offline: 3000000 },
    { id: "ps-basic", name: "Khóa học Photoshop theo yêu cầu - Cơ Bản (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ps-ads", name: "Khóa học Photoshop theo yêu cầu - Quảng cáo & AI (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ps-wedding", name: "Khóa học Photoshop theo yêu cầu - Ảnh Cưới Studio (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ill-basic", name: "Khóa học Illustrator theo yêu cầu - Cơ Bản (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ill-print", name: "Khóa học Illustrator theo yêu cầu - Ứng Dụng In Ấn (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ill-art", name: "Khóa học Illustrator theo yêu cầu - Vẽ Minh Họa (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "ai-basic", name: "Khóa học Trí tuệ nhân tạo theo yêu cầu - Toàn Diện (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "ai-media", name: "Khóa học Trí tuệ nhân tạo theo yêu cầu - Ảnh & Video (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "video-ai", name: "Khóa học Edit Video theo yêu cầu - Làm Video AI (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "video-capcut", name: "Khóa học Edit Video theo yêu cầu - CapCut (8 Buổi)", sessions: 8, online: 2800000, offline: 3600000 },
    { id: "web-ai", name: "Khóa học ứng dụng AI - Tạo Web AI (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 }
  ]
};

// Bản đồ link ảnh Google Drive CDN chính thức
const DRIVE_IMAGES_MAP = {
  "logo.png": "https://lh3.googleusercontent.com/d/1s_X_7dc3KUcq3wxxUCpxKXmzp4h67M5Y",
  "ps-1.png": "https://lh3.googleusercontent.com/d/1-oAzJ1NceKo2FGxUW5_p1YMfuYAJoPWS",
  "ps-2.png": "https://lh3.googleusercontent.com/d/1nJM7VHTGedM973fcg01-8bLPS74leaMH",
  "ps-3.png": "https://lh3.googleusercontent.com/d/1_lYeRn4BCX4xfF7r2nL9yDRbkbVXPDcP",
  "ai-ill-1.png": "https://lh3.googleusercontent.com/d/1ksxTCArLcvdCJ59FgfXqtVI5YSKuozPh",
  "ai-ill-2.png": "https://lh3.googleusercontent.com/d/1z6HcqI-970E__fO0mDBTmpYdeEpyAclN",
  "ai-ill-3.png": "https://lh3.googleusercontent.com/d/1vlFZccTbBRWrB4cjDqyrS8LueCQC4w5x",
  "ai-1.png": "https://lh3.googleusercontent.com/d/1TRwJi19o8UoAD552goQIqNrdzeE-1-PH",
  "ai-2.png": "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8",
  "video-1.png": "https://lh3.googleusercontent.com/d/1KP4hKV5826EQilrOAouW-Z0rTEyqlEdg",
  "video-2.png": "https://lh3.googleusercontent.com/d/1qnXMicjibXoy15Q5qP4FRyjJDk4O5uqZ",
  "web-1.png": "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW"
};

// Đồng bộ biến toàn cục cho trang Quản trị (admin.html)
window.SITE_DATA = SITE_DATA;
window.SEO_CONFIG = SEO_CONFIG;
window.DEFAULT_SITE_SETTINGS = DEFAULT_SITE_SETTINGS;
window.DEFAULT_REGISTRATION_CONFIG = DEFAULT_REGISTRATION_CONFIG;

// ---------- Application State ----------
let currentTab = "home";
let currentPricingMode = "online";
let activeTrackIdxMap = {
  "theo-yeu-cau": 0,
  photoshop: 0,
  illustrator: 0,
  ai: 0,
  "edit-video": 0,
  web: 0
};
let activeNotePosterIdxMap = {};
let roomLampInstance = null;
let activeModalSession = null;
let activeAddSessionContext = null;

function formatVND(amount) {
  return Number(amount || 0).toLocaleString("vi-VN") + "đ";
}

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function updatePageSEO(tabId) {
  const seo = SEO_CONFIG[tabId] || SEO_CONFIG.home;
  document.title = seo.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", seo.desc);
}

function getJoinClassLinkConfig() {
  let settings = DEFAULT_SITE_SETTINGS;
  try {
    const saved = localStorage.getItem("CUSTOM_SITE_SETTINGS");
    if (saved) {
      settings = { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(saved) };
    }
  } catch (_) {}

  if (settings.joinClassExternalUrl && settings.joinClassExternalUrl.trim()) {
    const rawUrl = settings.joinClassExternalUrl.trim();
    const href =
      /^https?:\/\//i.test(rawUrl) || rawUrl.startsWith("/") || rawUrl.startsWith("#")
        ? rawUrl
        : `https://${rawUrl}`;
    return { href, isExternal: true };
  }
  return { href: `https://zalo.me/${settings.zalo || "0916172524"}`, isExternal: true };
}

// ==========================================================================
// ARCHITECTURAL ROOM LAMP (Minimalist Suspended Pendant + Interactive Brass Pull-Cord)
// Light Theme = Lamp ON (Room Illuminated) | Dark Theme = Lamp OFF (Quiet Obsidian Room)
// ==========================================================================
class ArchitecturalRoomLamp {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.width = 420;
    this.height = 460;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Light theme = Lamp ON, Dark theme = Lamp OFF
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    this.isLightOn = theme === "light";
    this.lightIntensity = this.isLightOn ? 1.0 : 0.0;

    // Damped pendulum physics for sculptural suspended lamp
    this.lampAngle = 0;
    this.lampAngleVel = 0;
    this.cursorInfluence = 0;

    // Brass beaded pull-cord physics
    this.cordPullY = 0;
    this.cordVelY = 0;
    this.cordSwing = 0;
    this.cordSwingVel = 0;

    // Interaction flags
    this.isPullingCord = false;
    this.isDraggingShade = false;
    this.isHoveringCord = false;
    this.isHoveringShade = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.dragMoved = false;

    this.cordHitBox = null;
    this.shadeHitBox = null;

    // Gentle architectural floating dust motes visible only inside warm beam
    this.motes = Array.from({ length: 14 }, () => ({
      u: Math.random() * 2 - 1, // horizontal ratio inside cone
      v: Math.random(),         // vertical progress along cone
      r: 0.75 + Math.random() * 1.15,
      speed: 0.0008 + Math.random() * 0.0014,
      phase: Math.random() * Math.PI * 2
    }));

    this.time = 0;
    this.rafId = null;

    this.onWindowMouseMove = this.onWindowMouseMove.bind(this);
    this.onCanvasMouseMove = this.onCanvasMouseMove.bind(this);
    this.onMouseDown = this.onMouseDown.bind(this);
    this.onWindowMouseMoveDrag = this.onWindowMouseMoveDrag.bind(this);
    this.onWindowMouseUp = this.onWindowMouseUp.bind(this);
    this.onTouchStart = this.onTouchStart.bind(this);
    this.onTouchMove = this.onTouchMove.bind(this);
    this.onTouchEnd = this.onTouchEnd.bind(this);
    this.onResize = this.onResize.bind(this);
    this.loop = this.loop.bind(this);

    this.bindEvents();
    this.resize();
    this.rafId = requestAnimationFrame(this.loop);
  }

  bindEvents() {
    window.addEventListener("mousemove", this.onWindowMouseMove, { passive: true });
    window.addEventListener("resize", this.onResize, { passive: true });

    this.canvas.addEventListener("mousemove", this.onCanvasMouseMove, { passive: true });
    this.canvas.addEventListener("mousedown", this.onMouseDown);
    window.addEventListener("mousemove", this.onWindowMouseMoveDrag);
    window.addEventListener("mouseup", this.onWindowMouseUp);

    this.canvas.addEventListener("touchstart", this.onTouchStart, { passive: false });
    window.addEventListener("touchmove", this.onTouchMove, { passive: false });
    window.addEventListener("touchend", this.onTouchEnd);
    window.addEventListener("touchcancel", this.onTouchEnd);
  }

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener("mousemove", this.onWindowMouseMove);
    window.removeEventListener("resize", this.onResize);
    this.canvas.removeEventListener("mousemove", this.onCanvasMouseMove);
    this.canvas.removeEventListener("mousedown", this.onMouseDown);
    window.removeEventListener("mousemove", this.onWindowMouseMoveDrag);
    window.removeEventListener("mouseup", this.onWindowMouseUp);
    this.canvas.removeEventListener("touchstart", this.onTouchStart);
    window.removeEventListener("touchmove", this.onTouchMove);
    window.removeEventListener("touchend", this.onTouchEnd);
    window.removeEventListener("touchcancel", this.onTouchEnd);
  }

  onResize() {
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.width = rect.width;
    this.height = rect.height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  getLocalCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  hitTestCord(clientX, clientY) {
    if (!this.cordHitBox) return false;
    const { x, y } = this.getLocalCoords(clientX, clientY);
    const b = this.cordHitBox;
    return x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY;
  }

  hitTestShade(clientX, clientY) {
    if (!this.shadeHitBox) return false;
    const { x, y } = this.getLocalCoords(clientX, clientY);
    const b = this.shadeHitBox;
    return Math.hypot((x - b.cx) / b.rx, (y - b.cy) / b.ry) <= 1.15;
  }

  onWindowMouseMove(e) {
    if (this.isPullingCord || this.isDraggingShade) return;
    const rect = this.canvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const normX = Math.max(-1, Math.min(1, (e.clientX - cx) / 520));
    this.cursorInfluence = -normX * 0.032;
  }

  onCanvasMouseMove(e) {
    if (this.isPullingCord || this.isDraggingShade) return;
    this.isHoveringCord = this.hitTestCord(e.clientX, e.clientY);
    this.isHoveringShade = !this.isHoveringCord && this.hitTestShade(e.clientX, e.clientY);
    if (this.isHoveringCord || this.isHoveringShade) {
      this.canvas.style.cursor = "pointer";
    } else {
      this.canvas.style.cursor = "default";
    }
  }

  onMouseDown(e) {
    if (e.button !== 0) return;
    this.startInteraction(e.clientX, e.clientY);
  }

  onWindowMouseMoveDrag(e) {
    if (!this.isPullingCord && !this.isDraggingShade) return;
    this.moveInteraction(e.clientX, e.clientY);
  }

  onWindowMouseUp() {
    if (!this.isPullingCord && !this.isDraggingShade) return;
    this.endInteraction();
  }

  onTouchStart(e) {
    if (e.touches.length > 0) {
      const t = e.touches[0];
      if (this.hitTestCord(t.clientX, t.clientY) || this.hitTestShade(t.clientX, t.clientY)) {
        e.preventDefault();
        this.startInteraction(t.clientX, t.clientY);
      }
    }
  }

  onTouchMove(e) {
    if (!this.isPullingCord && !this.isDraggingShade) return;
    if (e.touches.length > 0) {
      e.preventDefault();
      this.moveInteraction(e.touches[0].clientX, e.touches[0].clientY);
    }
  }

  onTouchEnd() {
    if (!this.isPullingCord && !this.isDraggingShade) return;
    this.endInteraction();
  }

  startInteraction(clientX, clientY) {
    this.dragStartX = clientX;
    this.dragStartY = clientY;
    this.dragMoved = false;

    if (this.hitTestCord(clientX, clientY)) {
      this.isPullingCord = true;
      this.canvas.style.cursor = "grabbing";
    } else if (this.hitTestShade(clientX, clientY)) {
      this.isDraggingShade = true;
      this.canvas.style.cursor = "grabbing";
    }
  }

  moveInteraction(clientX, clientY) {
    const dx = clientX - this.dragStartX;
    const dy = clientY - this.dragStartY;
    if (Math.hypot(dx, dy) > 4) {
      this.dragMoved = true;
    }

    if (this.isPullingCord) {
      this.cordPullY = Math.max(0, Math.min(44, dy));
      this.cordSwing = Math.max(-0.22, Math.min(0.22, dx * 0.0035));
    } else if (this.isDraggingShade) {
      const targetAngle = Math.max(-0.24, Math.min(0.24, -dx * 0.0022));
      this.lampAngle += (targetAngle - this.lampAngle) * 0.3;
    }
  }

  endInteraction() {
    if (this.isPullingCord) {
      const shouldToggle = this.cordPullY >= 10 || !this.dragMoved;
      if (shouldToggle) {
        this.toggleLight();
      }
      this.cordVelY = -6.8;
      this.isPullingCord = false;
      this.canvas.style.cursor = this.isHoveringCord ? "pointer" : "default";
    } else if (this.isDraggingShade) {
      if (!this.dragMoved) {
        this.toggleLight();
      }
      this.isDraggingShade = false;
      this.canvas.style.cursor = this.isHoveringShade ? "pointer" : "default";
    }
  }

  triggerCordPull() {
    window.toggleLampCord();
  }

  toggleLight() {
    window.toggleLampCord();
  }

  update() {
    this.time += 0.016;

    // Smooth room illumination fade
    const targetLi = this.isLightOn ? 1.0 : 0.0;
    this.lightIntensity += (targetLi - this.lightIntensity) * 0.11;

    // Gentle automatic pendulum sway for the suspended lamp (real-time clock driven)
    const nowSec = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
    const ambientSway = Math.sin(nowSec * 1.35) * 0.065;
    if (!this.isDraggingShade) {
      const targetAngle = this.cursorInfluence + ambientSway;
      this.lampAngleVel = (this.lampAngleVel + (targetAngle - this.lampAngle) * 0.16) * 0.84;
      this.lampAngle += this.lampAngleVel;
    }

    // Spring physics for pull-cord extension & gentle phase-lagged sway
    if (!this.isPullingCord) {
      this.cordVelY = (this.cordVelY - 0.24 * this.cordPullY) * 0.76;
      this.cordPullY += this.cordVelY;
      if (Math.abs(this.cordPullY) < 0.08 && Math.abs(this.cordVelY) < 0.08) {
        this.cordPullY = 0;
        this.cordVelY = 0;
      }
      const targetSwing = -this.lampAngle * 0.65 + Math.sin(nowSec * 1.35 - 0.65) * 0.04;
      this.cordSwingVel = (this.cordSwingVel + (targetSwing - this.cordSwing) * 0.14) * 0.85;
      this.cordSwing += this.cordSwingVel;
    }

    // Update subtle serene dust motes
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      m.v += m.speed;
      if (m.v > 1) {
        m.v = 0.04;
        m.u = Math.random() * 2 - 1;
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const li = this.lightIntensity;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.scale(this.dpr, this.dpr);

    const s = Math.min(w / 400, h / 450);
    const pivotX = w * 0.5;
    const pivotY = 0;
    const floorY = h * 0.89;
    const wireLen = 112 * s;

    // 1. Subtle architectural room wall lines & baseboard horizon
    ctx.save();
    const wallLineColor = li > 0.45
      ? `rgba(22, 20, 18, ${0.055 + 0.03 * li})`
      : `rgba(240, 234, 224, ${0.065})`;
    ctx.strokeStyle = wallLineColor;
    ctx.lineWidth = 1;

    // Subtle vertical studio architectural wall panel seams
    const panelOffset = 148 * s;
    [pivotX - panelOffset, pivotX + panelOffset].forEach((px) => {
      if (px > 12 && px < w - 12) {
        const vGrad = ctx.createLinearGradient(0, 0, 0, floorY);
        vGrad.addColorStop(0, "transparent");
        vGrad.addColorStop(0.25, wallLineColor);
        vGrad.addColorStop(0.85, wallLineColor);
        vGrad.addColorStop(1, "transparent");
        ctx.strokeStyle = vGrad;
        ctx.beginPath();
        ctx.moveTo(px, 16 * s);
        ctx.lineTo(px, floorY);
        ctx.stroke();
      }
    });

    // Architectural floor / console line
    const floorLineGrad = ctx.createLinearGradient(w * 0.08, floorY, w * 0.92, floorY);
    floorLineGrad.addColorStop(0, "transparent");
    floorLineGrad.addColorStop(0.2, li > 0.45 ? "rgba(158, 119, 59, 0.25)" : "rgba(212, 180, 124, 0.16)");
    floorLineGrad.addColorStop(0.5, li > 0.45 ? "rgba(158, 119, 59, 0.42)" : "rgba(212, 180, 124, 0.24)");
    floorLineGrad.addColorStop(0.8, li > 0.45 ? "rgba(158, 119, 59, 0.25)" : "rgba(212, 180, 124, 0.16)");
    floorLineGrad.addColorStop(1, "transparent");
    ctx.strokeStyle = floorLineGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, floorY);
    ctx.lineTo(w * 0.92, floorY);
    ctx.stroke();
    ctx.restore();

    // Lamp spatial coordinates after pendulum rotation
    const sinA = Math.sin(this.lampAngle);
    const cosA = Math.cos(this.lampAngle);
    const shadeTopX = pivotX - sinA * wireLen;
    const shadeTopY = pivotY + cosA * wireLen;

    const shadeHeight = 74 * s;
    const shadeMouthRx = 86 * s;
    const shadeMouthRy = 17 * s;

    // Mouth center in world coords
    const mouthWorldX = shadeTopX - sinA * shadeHeight;
    const mouthWorldY = shadeTopY + cosA * shadeHeight;

    // 2. Ceiling Brass Canopy Rose
    const canopyGrad = ctx.createLinearGradient(pivotX - 24 * s, 0, pivotX + 24 * s, 0);
    canopyGrad.addColorStop(0, "#6f5429");
    canopyGrad.addColorStop(0.35, "#d8b87d");
    canopyGrad.addColorStop(0.7, "#9e773b");
    canopyGrad.addColorStop(1, "#4c391b");
    ctx.fillStyle = canopyGrad;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(pivotX - 22 * s, -2, 44 * s, 11 * s, [0, 0, 6 * s, 6 * s]) : ctx.rect(pivotX - 22 * s, 0, 44 * s, 9 * s);
    ctx.fill();

    // 3. Floor Light Pool (when ON) or Soft Ambient Floor Shadow (when OFF)
    const dropToFloor = Math.max(80 * s, floorY - mouthWorldY);
    const poolCenterX = mouthWorldX - Math.tan(this.lampAngle) * dropToFloor;

    if (li > 0.01) {
      ctx.save();
      ctx.translate(poolCenterX, floorY);
      ctx.scale(1, 0.17);
      const poolR = 160 * s;
      const poolGrad = ctx.createRadialGradient(0, 0, 8 * s, 0, 0, poolR);
      poolGrad.addColorStop(0, `rgba(246, 207, 128, ${0.46 * li})`);
      poolGrad.addColorStop(0.42, `rgba(242, 198, 116, ${0.22 * li})`);
      poolGrad.addColorStop(0.78, `rgba(232, 184, 96, ${0.07 * li})`);
      poolGrad.addColorStop(1, "rgba(232, 184, 96, 0)");
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.arc(0, 0, poolR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(pivotX, floorY + 2 * s);
      ctx.scale(1, 0.13);
      const shadowGrad = ctx.createRadialGradient(0, 0, 8 * s, 0, 0, 110 * s);
      shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.55)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 110 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Suspended Pendant Body (rotated around ceiling pivot)
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(this.lampAngle);

    // Volumetric Warm Architectural Light Cone (behind shade mouth)
    if (li > 0.01) {
      const coneTopY = wireLen + shadeHeight - 2 * s;
      const coneLen = dropToFloor / Math.max(0.75, cosA) + 10 * s;
      const coneSpread = shadeMouthRx * 2.15;

      const coneGrad = ctx.createLinearGradient(0, coneTopY, 0, coneTopY + coneLen);
      coneGrad.addColorStop(0, `rgba(255, 232, 174, ${0.38 * li})`);
      coneGrad.addColorStop(0.32, `rgba(248, 214, 142, ${0.19 * li})`);
      coneGrad.addColorStop(0.72, `rgba(242, 198, 116, ${0.07 * li})`);
      coneGrad.addColorStop(1, "rgba(242, 198, 116, 0)");

      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(-shadeMouthRx * 0.94, coneTopY);
      ctx.lineTo(shadeMouthRx * 0.94, coneTopY);
      ctx.lineTo(coneSpread, coneTopY + coneLen);
      ctx.lineTo(-coneSpread, coneTopY + coneLen);
      ctx.closePath();
      ctx.fill();

      // Serene floating warm dust motes inside the beam
      for (let i = 0; i < this.motes.length; i++) {
        const m = this.motes[i];
        const halfW = shadeMouthRx * 0.72 + (coneSpread - shadeMouthRx * 0.72) * m.v * 0.85;
        const mx = m.u * halfW + Math.sin(this.time * 0.9 + m.phase) * 5 * s;
        const my = coneTopY + 14 * s + m.v * (coneLen - 26 * s);
        const alpha = Math.sin(m.v * Math.PI) * 0.34 * li;
        ctx.fillStyle = `rgba(255, 240, 196, ${alpha})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r * s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft warm ambient halo emanating from the opal glass diffuser
      const haloY = wireLen + shadeHeight + 4 * s;
      const haloGrad = ctx.createRadialGradient(0, haloY, 4 * s, 0, haloY, 108 * s);
      haloGrad.addColorStop(0, `rgba(255, 249, 228, ${0.82 * li})`);
      haloGrad.addColorStop(0.3, `rgba(250, 216, 138, ${0.36 * li})`);
      haloGrad.addColorStop(0.68, `rgba(232, 184, 96, ${0.1 * li})`);
      haloGrad.addColorStop(1, "rgba(232, 184, 96, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(0, haloY, 108 * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Braided suspension cord
    ctx.strokeStyle = li > 0.45 ? "#292520" : "#5a534a";
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(0, 8 * s);
    ctx.lineTo(0, wireLen - 16 * s);
    ctx.stroke();

    // Turned Brushed-Brass Lamp Collar / Neck
    const neckGrad = ctx.createLinearGradient(-11 * s, 0, 11 * s, 0);
    neckGrad.addColorStop(0, "#5e4620");
    neckGrad.addColorStop(0.32, "#e5c88f");
    neckGrad.addColorStop(0.65, "#aa8240");
    neckGrad.addColorStop(1, "#3f2e15");
    ctx.fillStyle = neckGrad;
    ctx.beginPath();
    ctx.moveTo(-7 * s, wireLen - 20 * s);
    ctx.lineTo(7 * s, wireLen - 20 * s);
    ctx.lineTo(13 * s, wireLen + 4 * s);
    ctx.lineTo(-13 * s, wireLen + 4 * s);
    ctx.closePath();
    ctx.fill();

    // Underside of shade (warm champagne brass interior lining)
    const mouthY = wireLen + shadeHeight;
    const innerGrad = ctx.createRadialGradient(0, mouthY - 2 * s, 6 * s, 0, mouthY, shadeMouthRx);
    if (li > 0.05) {
      innerGrad.addColorStop(0, `rgba(255, 244, 210, ${0.7 + 0.3 * li})`);
      innerGrad.addColorStop(0.55, `rgba(229, 189, 112, ${0.55 + 0.45 * li})`);
      innerGrad.addColorStop(1, "#7c5e2d");
    } else {
      innerGrad.addColorStop(0, "#2b2722");
      innerGrad.addColorStop(0.7, "#1e1b18");
      innerGrad.addColorStop(1, "#12110f");
    }
    ctx.fillStyle = innerGrad;
    ctx.beginPath();
    ctx.ellipse(0, mouthY, shadeMouthRx, shadeMouthRy, 0, 0, Math.PI * 2);
    ctx.fill();

    // Opal Glass Diffuser Bulb peeking gently below the brass interior
    const bulbR = 20 * s;
    const bulbY = mouthY + 2 * s;
    const bulbGrad = ctx.createRadialGradient(-4 * s, bulbY - 4 * s, 2 * s, 0, bulbY, bulbR);
    if (li > 0.05) {
      bulbGrad.addColorStop(0, "#ffffff");
      bulbGrad.addColorStop(0.55, `rgba(255, 245, 212, ${0.65 + 0.35 * li})`);
      bulbGrad.addColorStop(1, `rgba(235, 192, 110, ${0.4 + 0.6 * li})`);
    } else {
      bulbGrad.addColorStop(0, "#4c4740");
      bulbGrad.addColorStop(0.6, "#2c2925");
      bulbGrad.addColorStop(1, "#191715");
    }
    ctx.fillStyle = bulbGrad;
    ctx.beginPath();
    ctx.arc(0, bulbY, bulbR, 0, Math.PI);
    ctx.ellipse(0, bulbY, bulbR, bulbR * 0.42, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Sculptural Matte Obsidian Dome Shade Exterior
    const shadeGrad = ctx.createLinearGradient(-shadeMouthRx, wireLen, shadeMouthRx, mouthY);
    if (li > 0.45) {
      shadeGrad.addColorStop(0, "#34302b");
      shadeGrad.addColorStop(0.32, "#1f1d1a");
      shadeGrad.addColorStop(0.75, "#151311");
      shadeGrad.addColorStop(1, "#0d0c0b");
    } else {
      shadeGrad.addColorStop(0, "#36332f");
      shadeGrad.addColorStop(0.35, "#201e1c");
      shadeGrad.addColorStop(0.75, "#141312");
      shadeGrad.addColorStop(1, "#0d0c0b");
    }

    ctx.fillStyle = shadeGrad;
    ctx.beginPath();
    ctx.moveTo(-13 * s, wireLen);
    ctx.bezierCurveTo(-56 * s, wireLen + 6 * s, -shadeMouthRx, wireLen + 36 * s, -shadeMouthRx, mouthY);
    ctx.ellipse(0, mouthY, shadeMouthRx, shadeMouthRy * 0.52, 0, Math.PI, 0, false);
    ctx.bezierCurveTo(shadeMouthRx, wireLen + 36 * s, 56 * s, wireLen + 6 * s, 13 * s, wireLen);
    ctx.closePath();
    ctx.fill();

    // Subtle satin highlight curve along left side of dome
    ctx.beginPath();
    ctx.moveTo(-17 * s, wireLen + 8 * s);
    ctx.bezierCurveTo(-48 * s, wireLen + 18 * s, -68 * s, wireLen + 40 * s, -72 * s, mouthY - 12 * s);
    ctx.strokeStyle = li > 0.45 ? "rgba(255, 248, 232, 0.14)" : "rgba(240, 234, 224, 0.16)";
    ctx.lineWidth = 2.4 * s;
    ctx.lineCap = "round";
    ctx.stroke();

    // Delicate brushed-brass lip ring tracing the lower rim of the dome
    ctx.beginPath();
    ctx.ellipse(0, mouthY, shadeMouthRx, shadeMouthRy * 0.52, 0, Math.PI, 0, false);
    ctx.strokeStyle = li > 0.25 ? "rgba(218, 184, 118, 0.72)" : "rgba(182, 152, 102, 0.38)";
    ctx.lineWidth = 1.6 * s;
    ctx.stroke();

    ctx.restore();

    // Update shade hit box in world space
    this.shadeHitBox = {
      cx: (shadeTopX + mouthWorldX) / 2,
      cy: (shadeTopY + mouthWorldY) / 2,
      rx: shadeMouthRx,
      ry: shadeHeight * 0.65
    };

    // 5. Tactile Beaded Brass Pull-Cord (Dây Giật Đèn)
    const cordLocalX = 32 * s;
    const cordLocalY = wireLen + shadeHeight + 4 * s;
    const anchorX = pivotX + cordLocalX * cosA - cordLocalY * sinA;
    const anchorY = pivotY + cordLocalX * sinA + cordLocalY * cosA;

    const cordLen = 78 * s + this.cordPullY;
    const endX = anchorX + Math.sin(this.cordSwing) * cordLen;
    const endY = anchorY + Math.cos(this.cordSwing) * cordLen;

    // Fine brass chain strand
    ctx.strokeStyle = li > 0.25 ? "#b8904a" : "#c9a86b";
    ctx.lineWidth = (this.isHoveringCord ? 1.8 : 1.3) * s;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // Individual metallic brass micro-beads along the pull chain
    const beadCount = Math.floor(cordLen / (6.5 * s));
    ctx.fillStyle = li > 0.25 ? "#d4b06b" : "#d9ba80";
    for (let i = 1; i < beadCount; i++) {
      const t = i / beadCount;
      const bx = anchorX + (endX - anchorX) * t;
      const by = anchorY + (endY - anchorY) * t;
      ctx.beginPath();
      ctx.arc(bx, by, 1.55 * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle inviting pulse ring around finial weight (especially visible in dark mode or on hover)
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 2.4);
    const ringAlpha = this.isHoveringCord ? 0.55 : li < 0.35 ? 0.16 + 0.18 * pulse : 0.15;
    ctx.beginPath();
    ctx.arc(endX, endY + 9 * s, (13 + (this.isHoveringCord ? 3 : pulse * 2.5)) * s, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(212, 180, 124, ${ringAlpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Machined Solid Brass Cylindrical / Teardrop Finial Weight
    ctx.save();
    ctx.translate(endX, endY + 9 * s);
    ctx.rotate(-this.cordSwing);
    const finialGrad = ctx.createLinearGradient(-5 * s, -8 * s, 5 * s, 8 * s);
    finialGrad.addColorStop(0, "#f7e3b2");
    finialGrad.addColorStop(0.45, "#c99f54");
    finialGrad.addColorStop(1, "#6f5122");
    ctx.fillStyle = finialGrad;
    ctx.beginPath();
    ctx.moveTo(-2.5 * s, -9 * s);
    ctx.lineTo(2.5 * s, -9 * s);
    ctx.quadraticCurveTo(5.8 * s, 0, 4.4 * s, 7.5 * s);
    ctx.quadraticCurveTo(0, 11.5 * s, -4.4 * s, 7.5 * s);
    ctx.quadraticCurveTo(-5.8 * s, 0, -2.5 * s, -9 * s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Subtle tiny editorial prompt right next to finial when idle
    ctx.save();
    ctx.font = `${Math.max(9.5, 10 * s)}px "IBM Plex Mono", monospace`;
    ctx.fillStyle = li > 0.45 ? "rgba(83, 76, 68, 0.65)" : "rgba(212, 180, 124, 0.72)";
    ctx.textAlign = "left";
    ctx.fillText(this.isLightOn ? "KÉO TẮT" : "KÉO BẬT", endX + 16 * s, endY + 12 * s);
    ctx.restore();

    // Generous hit box for effortless click/drag
    this.cordHitBox = {
      minX: Math.min(anchorX, endX) - 24 * s,
      maxX: Math.max(anchorX, endX) + 56 * s,
      minY: anchorY - 4,
      maxY: endY + 28 * s
    };

    ctx.restore();
  }

  loop() {
    this.update();
    this.draw();
    this.rafId = requestAnimationFrame(this.loop);
  }
}

window.toggleLampCord = function () {
  const isCurrentlyLight = (document.documentElement.getAttribute("data-theme") || "light") === "light";
  const nextLightOn = !isCurrentlyLight;

  if (roomLampInstance) {
    roomLampInstance.cordPullY = 28;
    roomLampInstance.cordVelY = -7.2;
    roomLampInstance.lampAngleVel += (nextLightOn ? -1 : 1) * 0.011;
    roomLampInstance.cordSwingVel += (nextLightOn ? 1 : -1) * 0.055;
    roomLampInstance.isLightOn = nextLightOn;
  }

  window.syncThemeWithLamp(nextLightOn);

  if (navigator.vibrate) {
    try {
      navigator.vibrate(18);
    } catch (_) {}
  }
};

function initRoomLamp() {
  if (roomLampInstance) {
    roomLampInstance.destroy();
    roomLampInstance = null;
  }
  const canvas = document.getElementById("aiFaceCanvas");
  if (!canvas) return;
  roomLampInstance = new ArchitecturalRoomLamp(canvas);
}

// ==========================================================================
// THEME SYNCHRONIZATION: LIGHT = LAMP ON | DARK = LAMP OFF
// ==========================================================================
window.syncThemeWithLamp = function (isLightOn) {
  const html = document.documentElement;
  const lightOn = typeof isLightOn === "string" ? isLightOn === "light" : Boolean(isLightOn);
  const nextTheme = lightOn ? "light" : "dark";
  html.setAttribute("data-theme", nextTheme);

  // Sync header switch label
  const toggleLabel = document.getElementById("themeToggleLabel");
  if (toggleLabel) {
    toggleLabel.textContent = lightOn ? "Đèn: Bật" : "Đèn: Tắt";
  }

  // Sync hero lamp readout & pull-cord button label
  const readoutEl = document.getElementById("lampStateReadout");
  if (readoutEl) {
    readoutEl.textContent = lightOn
      ? "ĐÈN ĐANG BẬT · PHÒNG SÁNG (2700K)"
      : "ĐÈN ĐANG TẮT · PHÒNG TỐI";
  }

  const pullBtn = document.getElementById("pullCordBtn");
  if (pullBtn) {
    pullBtn.textContent = lightOn ? "Tắt Đèn" : "Bật Đèn";
  }

  try {
    localStorage.setItem("preferred-theme", nextTheme);
  } catch (_) {}

  if (roomLampInstance && roomLampInstance.isLightOn !== lightOn) {
    roomLampInstance.isLightOn = lightOn;
    roomLampInstance.lampAngleVel += (lightOn ? -1 : 1) * 0.008;
  }
};

function initThemeToggle() {
  let saved = null;
  try {
    saved = localStorage.getItem("preferred-theme");
  } catch (_) {}
  // Mặc định vào phòng: Đèn đang bật (Sáng — light)
  const initialTheme = saved === "dark" ? "dark" : "light";
  window.syncThemeWithLamp(initialTheme === "light");
}

// ==========================================================================
// RENDER 6 COURSES AS LUXURY STICKY NOTES TAPED TO THE WALL
// ==========================================================================
function getNoteImages(cat) {
  const list = [];
  if (cat.thumbnail && cat.thumbnail !== "3d-question") {
    list.push(cat.thumbnail);
  }
  if (Array.isArray(cat.posters)) {
    cat.posters.forEach((p) => {
      if (p && !list.includes(p)) {
        list.push(p);
      }
    });
  }
  return list;
}

window.selectNotePoster = function (catId, imgIdx, event) {
  if (event) event.stopPropagation();
  activeNotePosterIdxMap[catId] = imgIdx;
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const images = getNoteImages(cat);
  const nextImg = images[imgIdx] || cat.thumbnail;
  const imgEl = document.getElementById(`noteImg_${catId}`);
  if (imgEl && nextImg) {
    imgEl.src = nextImg;
  }
  const zoomBtn = document.getElementById(`noteZoom_${catId}`);
  if (zoomBtn && nextImg) {
    zoomBtn.setAttribute("data-img", nextImg);
  }
  document.querySelectorAll(`[data-poster-dot="${catId}"]`).forEach((btn, idx) => {
    btn.classList.toggle("active", idx === imgIdx);
  });
};

window.openNoteLightbox = function (catId, event) {
  if (event) event.stopPropagation();
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const images = getNoteImages(cat);
  const idx = activeNotePosterIdxMap[catId] || 0;
  const imgUrl = images[idx] || cat.thumbnail;
  if (imgUrl && imgUrl !== "3d-question") {
    openLightbox(imgUrl, cat.title);
  }
};

function renderBespokeQuestionPrint(catTitle, onClickAttr) {
  return `
    <div class="bespoke-question-print" ${onClickAttr} title="${escapeAttr(catTitle)}">
      <div class="bespoke-question-ring" aria-hidden="true"></div>
      <span class="bespoke-question-glyph" aria-hidden="true">?</span>
      <span class="bespoke-question-label">BESPOKE · 1 KÈM 1</span>
    </div>
  `;
}

function renderCategoryCards() {
  return SITE_DATA.categories
    .map((cat, idx) => {
      const noteNum = String(idx + 1).padStart(2, "0");
      const isCustomCat = cat.id === "theo-yeu-cau";
      const displayPrice =
        currentPricingMode === "online" ? cat.priceOnline : cat.priceOffline;
      const modeText =
        currentPricingMode === "online"
          ? "HỌC ONLINE (ZOOM / MEET)"
          : "HỌC OFFLINE (TẬN NƠI)";

      const images = getNoteImages(cat);
      const currentImgIdx = activeNotePosterIdxMap[cat.id] || 0;
      const activeImg = images[currentImgIdx] || cat.thumbnail;

      const mediaHtml = isCustomCat
        ? `
          <div class="note-media">
            ${renderBespokeQuestionPrint(cat.title, `onclick="navigateTo('${cat.id}')"`)}
            <div class="note-poster-bar">
              <span>GIÁO ÁN CÁ NHÂN HÓA</span>
              <span>LINH HOẠT</span>
            </div>
          </div>
        `
        : `
          <div class="note-media">
            <div class="note-media-frame" onclick="navigateTo('${cat.id}')" title="Xem chi tiết ${escapeAttr(cat.title)}">
              <img id="noteImg_${cat.id}" src="${activeImg}" alt="${escapeAttr(cat.title)}" loading="lazy" />
            </div>
            <div class="note-poster-bar">
              <div class="note-poster-dots">
                ${
                  images.length > 1
                    ? images
                        .map(
                          (_, pIdx) => `
                          <button type="button"
                                  class="note-poster-dot ${pIdx === currentImgIdx ? "active" : ""}"
                                  data-poster-dot="${cat.id}"
                                  onclick="selectNotePoster('${cat.id}', ${pIdx}, event)"
                                  title="Xem ảnh ${pIdx + 1} / ${images.length}">
                            ${pIdx + 1}
                          </button>
                        `
                        )
                        .join("")
                    : `<span>01 / 01</span>`
                }
              </div>
              <button type="button" id="noteZoom_${cat.id}" class="note-zoom-btn" onclick="openNoteLightbox('${cat.id}', event)">
                Phóng to ↗
              </button>
            </div>
          </div>
        `;

      const highlightsHtml = (cat.highlights || [])
        .map(
          (h) => `
          <li class="note-highlight-item">
            <span class="note-dash" aria-hidden="true">—</span>
            <span>${h}</span>
          </li>
        `
        )
        .join("");

      const footerHtml = isCustomCat
        ? `
          <div class="note-footer">
            <div class="price-col">
              <span class="price-label">LỘ TRÌNH TÙY CHỈNH</span>
              <span class="price-value" style="font-size:1.05rem;">Thiết kế theo yêu cầu</span>
            </div>
            <button type="button" class="btn-note-action" onclick="navigateTo('${cat.id}')" aria-label="Xem thêm ${escapeAttr(cat.title)}">
              XEM THÊM →
            </button>
          </div>
        `
        : `
          <div class="note-footer">
            <div class="price-col">
              <span class="price-label">${modeText}</span>
              <span class="price-value">${formatVND(displayPrice)}</span>
            </div>
            <button type="button" class="btn-note-action" onclick="navigateTo('${cat.id}')" aria-label="Xem thêm ${escapeAttr(cat.title)}">
              XEM THÊM →
            </button>
          </div>
        `;

      const rightMeta = cat.sessionsCount || "GIÁO ÁN 1 KÈM 1";
      const badgeLabel = cat.badge || "TỰ THIẾT KẾ LỘ TRÌNH";

      return `
        <article class="wall-note" data-note-idx="${idx + 1}">
          <div class="note-tape" aria-hidden="true"></div>
          <div class="note-header-meta">
            <span class="note-number">NOTE № ${noteNum}</span>
            <span>${rightMeta}</span>
          </div>
          ${mediaHtml}
          <div class="note-body">
            <div class="note-category-tag">${badgeLabel}</div>
            <h3 class="note-title" onclick="navigateTo('${cat.id}')">${cat.title}</h3>
            <p class="note-short-desc">${cat.shortDesc}</p>
            <ul class="note-highlights">
              ${highlightsHtml}
            </ul>
            ${footerHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

// ==========================================================================
// RENDER HERO ROOM & HOME VIEW
// ==========================================================================
function renderHeroLampStage() {
  const joinLink = getJoinClassLinkConfig();
  const isLight = (document.documentElement.getAttribute("data-theme") || "light") === "light";

  return `
    <div class="lamp-room-stage" id="aiInteractiveFaceCard">
      <div class="lamp-canvas-wrap" id="aiFaceThumbArea" title="Kéo dây đèn hoặc chạm vào đèn để bật / tắt sáng">
        <canvas id="aiFaceCanvas" class="ai-face-canvas"></canvas>
      </div>
      <div class="lamp-room-caption">
        <div class="lamp-state-readout">
          <span class="lamp-indicator-dot" aria-hidden="true"></span>
          <span id="lampStateReadout">${isLight ? "ĐÈN ĐANG BẬT · PHÒNG SÁNG (2700K)" : "ĐÈN ĐANG TẮT · PHÒNG TỐI"}</span>
        </div>
        <div class="lamp-room-controls">
          <button type="button" id="pullCordBtn" onclick="toggleLampCord()" class="btn btn-outline">
            ${isLight ? "Tắt Đèn" : "Bật Đèn"}
          </button>
          <a href="${joinLink.href}" ${joinLink.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""} id="joinClassBtn" class="btn btn-primary">
            Lớp Học Online →
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderHomeView() {
  return `
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-editorial-col">
            <div class="hero-eyebrow">
              <span class="hero-eyebrow-line" aria-hidden="true"></span>
              <span>Học 1 Kèm 1 Hoặc Nhóm · Linh Hoạt Mọi Thiết Bị</span>
            </div>

            <h1 class="hero-title">
              Khóa Học
              <span class="hero-title-emphasis">Ứng Dụng AI</span>
            </h1>

            <p class="hero-desc">
              Chuyên đào tạo 1 kèm 1 &amp; dạy nhóm: <strong>Khóa học tạo web với AI</strong>, <strong>Khóa học ứng dụng AI</strong>, <strong>Khóa học Trí tuệ nhân tạo theo yêu cầu</strong>, <strong>Khóa học Photoshop theo yêu cầu</strong>, <strong>Khóa học Illustrator theo yêu cầu</strong> &amp; <strong>Khóa học Edit Video theo yêu cầu</strong>.
            </p>

            <div class="learning-modes-grid">
              <div class="mode-card">
                <span class="mode-index">01 · TRỰC TIẾP</span>
                <div class="mode-title">Học Trực Tiếp</div>
                <div class="mode-text">Giáo viên qua nhà dạy hoặc dạy tại Công ty.</div>
              </div>
              <div class="mode-card">
                <span class="mode-index">02 · TRỰC TUYẾN</span>
                <div class="mode-title">Học Online</div>
                <div class="mode-text">Học trực tiếp với Giáo viên qua Google Meet / Zoom.</div>
              </div>
            </div>

            <div class="hero-cta-group">
              <a href="#coursesSection" class="btn btn-primary" onclick="scrollToCourses(); return false;">
                Xem 6 Khóa Học Trên Tường
              </a>
              <a href="https://zalo.me/0916172524" target="_blank" rel="noopener" class="btn btn-hot">
                Zalo: 0916172524
              </a>
            </div>
          </div>

          <div class="hero-lamp-col" id="heroFaceWrapper">
            ${renderHeroLampStage()}
          </div>
        </div>
      </div>
    </section>

    <section id="coursesSection" class="container courses-section-wrapper">
      <div class="section-header-editorial">
        <div class="section-header-text">
          <span class="section-badge">06 Ghi Chú Trên Tường · Đào Tạo 1 Kèm 1 &amp; Nhóm</span>
          <h2 class="section-title">KHÓA HỌC THEO YÊU CẦU</h2>
          <p class="section-subtitle">
            Chọn hình thức học để tra cứu học phí và chạm vào từng tờ giấy ghi chú để xem chi tiết giáo trình đào tạo thực chiến:
          </p>
        </div>

        <div class="mode-switcher-bar" role="group" aria-label="Chọn hình thức học">
          <button type="button" class="mode-pill-btn ${currentPricingMode === "online" ? "active" : ""}" data-mode-btn="online" onclick="setPricingMode('online')">
            Học Online (Zoom / Meet)
          </button>
          <button type="button" class="mode-pill-btn ${currentPricingMode === "offline" ? "active" : ""}" data-mode-btn="offline" onclick="setPricingMode('offline')">
            Học Trực Tiếp (Qua nhà / Công ty)
          </button>
        </div>
      </div>

      <div class="wall-notes-board">
        <div class="categories-grid">
          ${renderCategoryCards()}
        </div>
      </div>
    </section>
  `;
}

// ==========================================================================
// RENDER DEPARTMENT / COURSE DETAIL PAGE (EDITORIAL SYLLABUS WALL)
// ==========================================================================
function renderEditorialSyllabus(cat, track, activeIdx) {
  const sessions = track.sessions || [];
  const isCustomizable = cat.id === "theo-yeu-cau";

  let gridHtml = "";
  if (sessions.length === 0 && isCustomizable) {
    gridHtml = `
      <div class="custom-syllabus-empty">
        <span class="section-badge" style="margin-bottom:4px;">GIÁO ÁN TRỐNG · SẴN SÀNG THIẾT KẾ</span>
        <h3>Bắt Đầu Viết Tờ Ghi Chú Buổi Học Đầu Tiên</h3>
        <p>
          Bạn có thể tự thêm từng buổi học theo đúng dự án, phần mềm hoặc mục tiêu công việc của mình. Sau đó gửi trực tiếp xuống biểu mẫu đăng ký để nhận tư vấn lộ trình 1 kèm 1.
        </p>
      </div>
    `;
  } else {
    gridHtml = `
      <div class="syllabus-notes-grid">
        ${sessions
          .map(
            (s, idx) => `
            <button type="button"
                    class="session-note-card"
                    onclick="openSessionModal('${cat.id}', ${activeIdx}, ${idx})"
                    title="Xem chi tiết ${escapeAttr(s.num)}: ${escapeAttr(s.title)}">
              <div class="session-note-top">
                <span class="session-note-num">${s.num}</span>
                <span class="session-note-arrow">Chi tiết →</span>
              </div>
              <div class="session-note-title">${s.title}</div>
              <div class="session-note-desc">${s.desc}</div>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  const builderBarHtml = isCustomizable
    ? `
      <div class="custom-builder-bar">
        <button type="button" class="btn btn-outline" onclick="openAddSessionModal('${cat.id}', ${activeIdx})">
          + Tạo Buổi Học Mới
        </button>
        <button type="button" class="btn btn-primary" onclick="sendCustomSyllabusToReg('${cat.id}', ${activeIdx})">
          Gửi Giáo Án Tự Thiết Kế Để Đăng Ký →
        </button>
      </div>
    `
    : "";

  return `
    <div class="syllabus-meta-bar">
      <span class="syllabus-hint">
        ${sessions.length > 0 ? `Tổng cộng ${sessions.length} mục giáo trình · Chạm từng buổi để đọc chi tiết` : "Tự do thiết kế số buổi và nội dung học theo nhu cầu"}
      </span>
    </div>
    ${gridHtml}
    ${builderBarHtml}
  `;
}

function renderDepartmentPage(cat) {
  const catIndex = SITE_DATA.categories.findIndex((c) => c.id === cat.id);
  const noteNum = String((catIndex >= 0 ? catIndex : 0) + 1).padStart(2, "0");
  const activeIdx = activeTrackIdxMap[cat.id] || 0;
  const track = cat.tracks[activeIdx] || cat.tracks[0];
  const isCustomCat = cat.id === "theo-yeu-cau";

  const postersHtml = isCustomCat
    ? `<div style="max-width:340px; width:100%;">${renderBespokeQuestionPrint(cat.title, "")}</div>`
    : (cat.posters || [])
        .map(
          (imgUrl, pIdx) => `
        <div class="poster-thumb" onclick="openLightbox('${imgUrl}', '${escapeAttr(cat.title)} — Ấn phẩm ${pIdx + 1}')">
          <img src="${imgUrl}" alt="${escapeAttr(cat.title)} - Poster ${pIdx + 1}" loading="lazy" />
          <div class="poster-thumb-cap">
            <span>ẤN PHẨM 0${pIdx + 1}</span>
            <span>PHÓNG TO ↗</span>
          </div>
        </div>
      `
        )
        .join("");

  const trackTabsHtml =
    cat.tracks.length > 1
      ? `
      <div class="track-selector-tabs" role="tablist">
        ${cat.tracks
          .map(
            (t, idx) => `
          <button type="button" class="track-tab-btn ${idx === activeIdx ? "active" : ""}" onclick="selectCategoryTrack('${cat.id}', ${idx})">
            ${t.tabLabel}
          </button>
        `
          )
          .join("")}
      </div>
    `
      : "";

  const heroBadgeText = isCustomCat
    ? `NOTE № ${noteNum} · 1 KÈM 1 THEO YÊU CẦU · TỰ THIẾT KẾ GIÁO ÁN`
    : `NOTE № ${noteNum} · ${cat.badge || "KHÓA HỌC"} · 1 KÈM 1 THEO YÊU CẦU`;

  const trackSubtitle = isCustomCat
    ? `Giờ học linh hoạt 1 kèm 1 theo học viên · Tự do tạo số buổi học và viết nội dung bạn muốn học`
    : `Thời lượng: <strong>${track.duration}</strong> · Giờ học linh hoạt theo học viên`;

  const pricingCardsHtml = isCustomCat
    ? ""
    : `
      <div class="track-pricing-cards">
        <div class="pricing-badge-box ${currentPricingMode === "online" ? "highlighted" : ""}">
          <div class="pricing-badge-mode">HỌC ONLINE (${track.duration})</div>
          <div class="pricing-badge-amount">${formatVND(track.priceOnline)}</div>
        </div>
        <div class="pricing-badge-box ${currentPricingMode === "offline" ? "highlighted" : ""}">
          <div class="pricing-badge-mode">HỌC OFFLINE (${track.duration})</div>
          <div class="pricing-badge-amount">${formatVND(track.priceOffline)}</div>
        </div>
      </div>
    `;

  return `
    <section class="container department-page">
      <div class="department-topbar">
        <button type="button" class="btn btn-outline" style="padding:8px 16px; font-size:0.74rem;" onclick="navigateTo('home')">
          ← Quay Lại Trang Chủ
        </button>
        <div class="mode-switcher-bar">
          <button type="button" class="mode-pill-btn ${currentPricingMode === "online" ? "active" : ""}" data-mode-btn="online" onclick="setPricingMode('online')">
            Giá Online
          </button>
          <button type="button" class="mode-pill-btn ${currentPricingMode === "offline" ? "active" : ""}" data-mode-btn="offline" onclick="setPricingMode('offline')">
            Giá Offline
          </button>
        </div>
      </div>

      <div class="department-hero">
        <div>
          <span class="section-badge">${heroBadgeText}</span>
          <h1 class="hero-title">${cat.title}</h1>
          <p class="hero-desc">${cat.shortDesc}</p>
          <div class="hero-cta-group">
            <button type="button" class="btn btn-primary" onclick="${isCustomCat ? `sendCustomSyllabusToReg('${cat.id}', ${activeIdx})` : `prefillCourseAndScroll('${escapeAttr(track.title)}')`}">
              Đăng Ký Học Ngay
            </button>
            <a class="btn btn-hot" href="https://zalo.me/0916172524" target="_blank" rel="noopener">
              Zalo: 0916172524
            </a>
          </div>
        </div>

        <div class="department-posters">
          ${postersHtml}
        </div>
      </div>

      ${trackTabsHtml}

      <div class="track-card">
        <div class="track-header">
          <div>
            <h2 class="track-title">${track.title}</h2>
            <div class="track-subtitle">${trackSubtitle}</div>
          </div>
          ${pricingCardsHtml}
        </div>

        ${renderEditorialSyllabus(cat, track, activeIdx)}
      </div>
    </section>
  `;
}

// ==========================================================================
// NAVIGATION & MAIN VIEW RENDERER
// ==========================================================================
function renderMainView() {
  const appRoot = document.getElementById("appViewRoot");
  if (!appRoot) return;

  const matchedCat = SITE_DATA.categories.find((c) => c.id === currentTab);
  if (matchedCat) {
    if (roomLampInstance) {
      roomLampInstance.destroy();
      roomLampInstance = null;
    }
    appRoot.innerHTML = renderDepartmentPage(matchedCat);
    return;
  }

  appRoot.innerHTML = renderHomeView();
  setTimeout(() => {
    initRoomLamp();
  }, 15);
}

window.navigateTo = function (tabId, scrollToTop = true) {
  currentTab = tabId;
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === tabId);
  });
  updatePageSEO(tabId);
  renderMainView();
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

window.setPricingMode = function (mode) {
  currentPricingMode = mode;
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-mode-btn") === mode);
  });
  renderMainView();
  updateFeeCalculator();
};

window.scrollToCourses = function () {
  if (currentTab !== "home") {
    navigateTo("home", false);
    setTimeout(() => {
      const sec = document.getElementById("coursesSection");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  } else {
    const sec = document.getElementById("coursesSection");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === "courses");
  });
};

window.selectCategoryTrack = function (catId, trackIdx) {
  activeTrackIdxMap[catId] = trackIdx;
  renderMainView();
};

// ==========================================================================
// SESSION DETAIL MODAL & CUSTOM SYLLABUS BUILDER
// ==========================================================================
window.openSessionModal = function (catId, trackIdx, sessionIdx) {
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat || !cat.tracks || !cat.tracks[trackIdx]) return;
  const track = cat.tracks[trackIdx];
  if (!track.sessions || !track.sessions[sessionIdx]) return;

  activeModalSession = { catId, trackIdx, sessionIdx };
  updateSessionModalContent();

  const modal = document.getElementById("sessionDetailModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
};

window.closeSessionModal = function (e) {
  if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains("session-modal-close")) {
    return;
  }
  const modal = document.getElementById("sessionDetailModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  activeModalSession = null;
};

window.navigateModalSession = function (delta) {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track) return;

  const newIdx = activeModalSession.sessionIdx + delta;
  if (newIdx >= 0 && newIdx < track.sessions.length) {
    activeModalSession.sessionIdx = newIdx;
    updateSessionModalContent();
  }
};

window.jumpToModalSession = function (sessionIdx) {
  if (!activeModalSession) return;
  activeModalSession.sessionIdx = sessionIdx;
  updateSessionModalContent();
};

function updateSessionModalContent() {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track) return;
  const s = track.sessions[activeModalSession.sessionIdx];
  if (!s) return;

  const badgeEl = document.getElementById("modalSessionBadge");
  const courseEl = document.getElementById("modalCourseName");
  const titleEl = document.getElementById("modalSessionTitle");
  const descEl = document.getElementById("modalSessionDesc");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  const dotsEl = document.getElementById("modalSessionDots");
  const editActions = document.getElementById("sessionEditActions");
  const deleteBtn = document.getElementById("btnDeleteCurrentSession");

  if (badgeEl) badgeEl.textContent = `${s.num} / ${track.sessions.length} Buổi`;
  if (courseEl) courseEl.textContent = track.title;
  if (titleEl) titleEl.textContent = s.title;
  if (descEl) descEl.textContent = s.desc;

  cancelEditingCurrentSession();

  const isCustom = cat.id === "theo-yeu-cau";
  if (editActions) {
    editActions.style.display = isCustom ? "flex" : "none";
  }
  if (deleteBtn) {
    deleteBtn.style.display = isCustom && track.sessions.length > 0 ? "inline-flex" : "none";
  }

  if (prevBtn) prevBtn.disabled = activeModalSession.sessionIdx === 0;
  if (nextBtn) nextBtn.disabled = activeModalSession.sessionIdx === track.sessions.length - 1;

  if (dotsEl) {
    dotsEl.innerHTML = track.sessions
      .map(
        (_, idx) => `
        <button type="button" class="modal-dot-pill ${idx === activeModalSession.sessionIdx ? "active" : ""}"
                onclick="jumpToModalSession(${idx})"
                title="Buổi ${idx + 1}"
                aria-label="Buổi ${idx + 1}">
          ${idx + 1}
        </button>
      `
      )
      .join("");
  }
}

window.startEditingCurrentSession = function () {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track || !track.sessions[activeModalSession.sessionIdx]) return;
  const s = track.sessions[activeModalSession.sessionIdx];

  const titleInp = document.getElementById("sessionEditTitleInput");
  const descInp = document.getElementById("sessionEditDescInput");
  const form = document.getElementById("sessionEditForm");
  const actions = document.getElementById("sessionEditActions");

  if (titleInp) titleInp.value = s.title;
  if (descInp) descInp.value = s.desc;
  if (form) form.style.display = "block";
  if (actions) actions.style.display = "none";
  if (titleInp) titleInp.focus();
};

window.cancelEditingCurrentSession = function () {
  const form = document.getElementById("sessionEditForm");
  const actions = document.getElementById("sessionEditActions");
  if (form) form.style.display = "none";
  if (actions && activeModalSession && activeModalSession.catId === "theo-yeu-cau") {
    actions.style.display = "flex";
  }
};

window.saveEditedCurrentSession = function () {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track || !track.sessions[activeModalSession.sessionIdx]) return;
  const s = track.sessions[activeModalSession.sessionIdx];

  const titleInp = document.getElementById("sessionEditTitleInput");
  const descInp = document.getElementById("sessionEditDescInput");
  const newTitle = titleInp ? titleInp.value.trim() : "";
  const newDesc = descInp ? descInp.value.trim() : "";

  if (!newTitle) {
    alert("Vui lòng nhập tên buổi học!");
    return;
  }

  s.title = newTitle;
  s.desc = newDesc || "Theo yêu cầu đào tạo cá nhân hóa của học viên.";

  cancelEditingCurrentSession();
  updateSessionModalContent();
  renderMainView();
  showSyllabusToast(`Đã lưu thay đổi cho ${s.num}.`);
};

window.deleteCurrentSession = function () {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track || !track.sessions[activeModalSession.sessionIdx]) return;

  if (!confirm(`Bạn có chắc muốn xóa ${track.sessions[activeModalSession.sessionIdx].num} không?`)) {
    return;
  }

  track.sessions.splice(activeModalSession.sessionIdx, 1);
  track.sessions.forEach((s, idx) => {
    s.num = `Buổi ${idx + 1}`;
  });
  track.duration = track.sessions.length > 0 ? `${track.sessions.length} Buổi` : "Linh hoạt";
  track.priceOnline = track.sessions.length * 350000;
  track.priceOffline = track.sessions.length * 450000;

  closeSessionModal();
  renderMainView();
  showSyllabusToast(`Đã xóa buổi học. Lộ trình hiện có ${track.sessions.length} buổi.`);
};

window.openAddSessionModal = function (catId, trackIdx) {
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const track = cat.tracks[trackIdx] || cat.tracks[0];
  if (!track) return;

  activeAddSessionContext = { catId, trackIdx };
  const badgeEl = document.getElementById("addSessionBadge");
  const nextNum = track.sessions.length + 1;
  if (badgeEl) badgeEl.textContent = `Tạo Buổi Học Số ${nextNum}`;

  const titleInp = document.getElementById("newSessionTitle");
  const descInp = document.getElementById("newSessionDesc");
  if (titleInp) titleInp.value = "";
  if (descInp) descInp.value = "";

  const modal = document.getElementById("addSessionModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      if (titleInp) titleInp.focus();
    }, 100);
  }
};

window.closeAddSessionModal = function (e) {
  if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains("session-modal-close")) {
    return;
  }
  const modal = document.getElementById("addSessionModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  activeAddSessionContext = null;
};

window.confirmAddSession = function () {
  if (!activeAddSessionContext) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeAddSessionContext.catId);
  if (!cat) return;
  const track = cat.tracks[activeAddSessionContext.trackIdx];
  if (!track) return;

  const titleInp = document.getElementById("newSessionTitle");
  const descInp = document.getElementById("newSessionDesc");
  const title = titleInp ? titleInp.value.trim() : "";
  const desc = descInp ? descInp.value.trim() : "";

  if (!title) {
    alert("Vui lòng nhập tên buổi học bạn muốn tạo!");
    if (titleInp) titleInp.focus();
    return;
  }

  const nextNum = `Buổi ${track.sessions.length + 1}`;
  track.sessions.push({
    num: nextNum,
    title: title,
    desc: desc || "Học 1 kèm 1 thực chiến theo yêu cầu riêng của học viên."
  });

  track.duration = `${track.sessions.length} Buổi`;
  track.priceOnline = track.sessions.length * 350000;
  track.priceOffline = track.sessions.length * 450000;

  closeAddSessionModal();
  renderMainView();
  showSyllabusToast(`Đã tạo thành công ${nextNum}: "${title}".`);
};

window.sendCustomSyllabusToReg = function (catId, trackIdx) {
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const track = cat.tracks[trackIdx] || cat.tracks[0];
  if (!track) return;

  const sessionsText = track.sessions
    .map((s) => `• ${s.num}: ${s.title}\n  - Yêu cầu học: ${s.desc}`)
    .join("\n\n");

  const modeStr =
    currentPricingMode === "online"
      ? "Học Online (1 kèm 1 qua Zoom / Meet)"
      : "Học Trực Tiếp (Qua nhà / Công ty)";
  const priceVal = currentPricingMode === "online" ? track.priceOnline : track.priceOffline;

  const fullSyllabusMsg =
    `[ĐĂNG KÝ GIÁO ÁN TỰ THIẾT KẾ 1 KÈM 1]\n` +
    `Khóa học: ${cat.title} - ${track.title}\n` +
    `Tổng thời lượng: ${track.sessions.length > 0 ? track.sessions.length + " Buổi" : "Linh hoạt theo tư vấn"}\n` +
    `Hình thức học: ${modeStr}\n` +
    `Học phí dự kiến: ${priceVal > 0 ? formatVND(priceVal) : "Trao đổi theo nhu cầu"}\n\n` +
    (sessionsText
      ? `CHI TIẾT LỘ TRÌNH TỪNG BUỔI HỌC BẠN ĐÃ THIẾT KẾ:\n${sessionsText}`
      : `Tôi muốn được tư vấn thiết kế giáo án 1 kèm 1 theo nhu cầu riêng.`);

  const regNote = document.getElementById("regNote");
  if (regNote) regNote.value = fullSyllabusMsg;

  document.querySelectorAll('input[name="regCourses"]').forEach((cb) => {
    if (cb.value.includes("yêu cầu") || cb.value.includes("Theo Yêu Cầu") || cb.value.includes("1 kèm 1")) {
      cb.checked = true;
    }
  });

  const calcSel = document.getElementById("calcCourseSelect");
  if (calcSel && track.sessions.length > 0) {
    const opt = calcSel.querySelector('option[value="custom-personal"]');
    if (opt) {
      opt.setAttribute("data-sessions", track.sessions.length);
      opt.setAttribute("data-online", track.priceOnline);
      opt.setAttribute("data-offline", track.priceOffline);
      opt.textContent = `Khóa học Theo Yêu Cầu - Tự Thiết Kế (${track.sessions.length} Buổi)`;
      calcSel.value = "custom-personal";
    }
    updateFeeCalculator();
  }

  const regTitle = document.getElementById("regFormTitle");
  if (regTitle && track.sessions.length > 0) {
    regTitle.innerHTML = `Đăng Ký Khóa Học Theo Yêu Cầu <span style="color:var(--accent); font-size:0.95rem; font-style:italic;">(${track.sessions.length} Buổi Đã Thiết Kế)</span>`;
  }

  const contactSec = document.getElementById("contactSection");
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: "smooth" });
    contactSec.classList.add("contact-section-glow");
    setTimeout(() => contactSec.classList.remove("contact-section-glow"), 2500);
  }

  showSyllabusToast(
    track.sessions.length > 0
      ? `Đã nạp ${track.sessions.length} buổi học vào biểu mẫu đăng ký bên dưới.`
      : `Đã mở biểu mẫu đăng ký khóa học theo yêu cầu.`
  );
};

let toastTimeout = null;
window.showSyllabusToast = function (msg) {
  const toast = document.getElementById("customSyllabusToast");
  const msgEl = document.getElementById("toastMessage");
  if (!toast) return;
  if (msgEl) msgEl.textContent = msg;

  toast.classList.add("show");
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
};

window.registerCurrentSessionCourse = function () {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  const track = cat ? cat.tracks[activeModalSession.trackIdx] : null;
  const courseTitle = track ? track.title : "";
  closeSessionModal();

  if (cat && cat.id === "theo-yeu-cau") {
    sendCustomSyllabusToReg(cat.id, activeModalSession.trackIdx);
  } else {
    prefillCourseAndScroll(courseTitle);
  }
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSessionModal();
    closeAddSessionModal();
    closeLightbox();
  }
});

// ==========================================================================
// FEE CALCULATOR, LIGHTBOX & REGISTRATION FORM
// ==========================================================================
window.updateFeeCalculator = function () {
  const courseSel = document.getElementById("calcCourseSelect");
  const modeSel = document.getElementById("calcModeSelect");
  const totalEl = document.getElementById("calcTotalAmount");
  const breakdownEl = document.getElementById("calcBreakdownText");
  const hintEl = document.getElementById("calcPlaceholderHint");
  if (!courseSel || !modeSel || !totalEl || !breakdownEl) return;

  const courseVal = courseSel.value;
  const modeVal = modeSel.value;

  if (!courseVal || !modeVal) {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
    if (hintEl) hintEl.style.display = "block";
    return;
  }

  const opt = courseSel.options[courseSel.selectedIndex];
  if (!opt) {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
    if (hintEl) hintEl.style.display = "block";
    return;
  }

  const sessions = parseInt(opt.getAttribute("data-sessions") || "8", 10);
  const onlinePrice = parseInt(opt.getAttribute("data-online") || "0", 10);
  const offlinePrice = parseInt(opt.getAttribute("data-offline") || "0", 10);
  const price = modeVal === "online" ? onlinePrice : offlinePrice;

  if (hintEl) hintEl.style.display = "none";

  if (price > 0 && sessions > 0) {
    totalEl.textContent = formatVND(price);
    breakdownEl.textContent = `Trọn khóa ${sessions} buổi (${formatVND(Math.round(price / sessions))}/buổi)`;
  } else if (price === 0) {
    totalEl.textContent = "Liên hệ học phí";
    breakdownEl.textContent = "Giáo trình tùy chỉnh linh hoạt";
  } else {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
    if (hintEl) hintEl.style.display = "block";
  }
};

window.prefillCourseAndScroll = function (courseName) {
  const noteEl = document.getElementById("regNote");
  if (noteEl) {
    noteEl.value = `Tư vấn khóa học: ${courseName}`;
  }
  if (courseName) {
    const norm = courseName.toLowerCase();
    document.querySelectorAll('input[name="regCourses"]').forEach((cb) => {
      const val = cb.value.toLowerCase();
      if (
        norm.includes(val) ||
        val.includes(norm) ||
        (norm.includes("trí tuệ nhân tạo") && val.includes("trí tuệ nhân tạo")) ||
        (norm.includes("photoshop") && val.includes("photoshop")) ||
        (norm.includes("illustrator") && val.includes("illustrator")) ||
        (norm.includes("video") && val.includes("video")) ||
        (norm.includes("web") && val.includes("web"))
      ) {
        cb.checked = true;
      }
    });
  }
  const contactSec = document.getElementById("contactSection");
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: "smooth" });
  }
};

window.openLightbox = function (imgSrc, caption) {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (modal && img) {
    img.src = imgSrc;
    if (cap) cap.textContent = caption || "";
    modal.classList.add("open");
  }
};

window.closeLightbox = function () {
  const modal = document.getElementById("lightboxModal");
  if (modal) modal.classList.remove("open");
};

function initContactForm() {
  const form = document.getElementById("registrationForm");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const note = document.getElementById("regNote").value.trim();
    const mode =
      document.getElementById("calcModeSelect").value === "online"
        ? "Học Online (Zoom / Google Meet)"
        : "Học Trực Tiếp (Qua nhà / Công ty)";

    const checkedCourses = Array.from(
      document.querySelectorAll('input[name="regCourses"]:checked')
    ).map((el) => el.value);

    const coursesStr =
      checkedCourses.length > 0 ? checkedCourses.join(", ") : "Khóa học ứng dụng AI";

    const feedbackBox = document.getElementById("formSuccessAlert");
    let targetEmail = "hocviendohoa2@gmail.com";
    try {
      const savedSettings = localStorage.getItem("CUSTOM_SITE_SETTINGS");
      if (savedSettings) {
        const s = JSON.parse(savedSettings);
        if (s.email) targetEmail = s.email;
      }
    } catch (_) {}

    const mailSubject = `[Đăng Ký Khóa Học Ứng Dụng AI] ${name} - ${phone}`;
    const mailBody =
      `Họ và tên: ${name}\n` +
      `Số điện thoại (Zalo): ${phone}\n` +
      `Khóa học đăng ký: ${coursesStr}\n` +
      `Hình thức học: ${mode}\n` +
      `Ghi chú thêm: ${note || "Không có"}\n`;

    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = `Đang gửi thông tin về ${targetEmail}...`;
    }

    let sentViaApi = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: mailSubject,
          "Họ Tên": name,
          "Điện thoại (Zalo)": phone,
          "Khóa học đăng ký": coursesStr,
          "Hình thức học": mode,
          "Ghi chú": note || "Không có",
          _template: "table"
        })
      });
      if (response.ok) sentViaApi = true;
    } catch (_) {
      sentViaApi = false;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi Đăng Ký Về Mail (Submit)";
    }

    if (feedbackBox) {
      feedbackBox.style.display = "block";
      feedbackBox.innerHTML = `
        <div style="font-weight:600; color:var(--emerald); margin-bottom:6px;">
          ${
            sentViaApi
              ? `Đã gửi thông tin đăng ký của ${name} về email ${targetEmail}.`
              : `Đã tạo phiếu đăng ký của ${name} gửi tới ${targetEmail}.`
          }
        </div>
        <div style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:12px;">
          Khóa học: <strong>${coursesStr}</strong> (${mode})
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="${mailtoUrl}" class="btn btn-primary" style="padding:8px 14px; font-size:0.74rem;">
            Mở ứng dụng Mail (${targetEmail})
          </a>
          <a href="https://zalo.me/0916172524" target="_blank" rel="noopener" class="btn btn-outline" style="padding:8px 14px; font-size:0.74rem;">
            Nhắn Zalo (0916172524)
          </a>
        </div>
      `;
    }

    try {
      const newLead = {
        id: "lead_" + Date.now(),
        time: new Date().toLocaleString("vi-VN"),
        name: name,
        phone: phone,
        courses: coursesStr,
        mode: mode,
        note: note || "Không có",
        status: "Mới"
      };
      const savedLeads = JSON.parse(localStorage.getItem("SUBMITTED_REGISTRATIONS") || "[]");
      savedLeads.unshift(newLead);
      localStorage.setItem("SUBMITTED_REGISTRATIONS", JSON.stringify(savedLeads));
    } catch (_) {}
  });
}

// ==========================================================================
// ADMIN CMS SYNC & GOOGLE DRIVE URL NORMALIZATION
// ==========================================================================
window.resetWebToDefaults = function () {
  localStorage.removeItem("CUSTOM_SITE_SETTINGS");
  localStorage.removeItem("CUSTOM_SEO_CONFIG");
  localStorage.removeItem("CUSTOM_SITE_DATA");
  localStorage.removeItem("CUSTOM_REGISTRATION_CONFIG");
};

function normalizeAppImageUrl(url) {
  if (!url || typeof url !== "string") return url;
  const trimmed = url.trim();
  for (const [key, driveUrl] of Object.entries(DRIVE_IMAGES_MAP)) {
    if (trimmed.includes(key)) return driveUrl;
  }
  const driveMatch = trimmed.match(/(?:\/d\/|id=)([a-zA-Z0-9_-]{25,})/);
  if (driveMatch && driveMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }
  return trimmed;
}

function loadAdminCustomData() {
  try {
    const defaultTheoYeuCau = SITE_DATA.categories.find((c) => c.id === "theo-yeu-cau");
    const defaultTheoYeuCauSlide = SITE_DATA.showcaseSlides.find((s) => s.id === "theo-yeu-cau");

    // 1. Dữ liệu khóa học & Slide
    const savedSiteData = localStorage.getItem("CUSTOM_SITE_DATA");
    if (savedSiteData) {
      const parsed = JSON.parse(savedSiteData);
      if (parsed.categories && Array.isArray(parsed.categories)) {
        parsed.categories.forEach((cat) => {
          cat.thumbnail = normalizeAppImageUrl(cat.thumbnail);
          if (Array.isArray(cat.posters)) {
            cat.posters = cat.posters.map((p) => normalizeAppImageUrl(p));
          }
        });

        const customIdx = parsed.categories.findIndex((c) => c.id === "theo-yeu-cau");
        let item = null;
        if (customIdx >= 0) {
          [item] = parsed.categories.splice(customIdx, 1);
        } else if (defaultTheoYeuCau) {
          item = JSON.parse(JSON.stringify(defaultTheoYeuCau));
        }

        if (item) {
          item.title = "Khóa Học THEO YÊU CẦU";
          item.badge = "";
          item.sessionsCount = "";
          item.thumbnail = "3d-question";
          item.posters = [];
          item.highlights = [
            "Khóa Học Theo Nhu Cầu Cá Nhân",
            "Khóa Đào Tạo Doanh Nghiệp & Nhóm",
            "Khóa Cấp Tốc Xử Lý Việc Gấp"
          ];
          item.priceOnline = 0;
          item.priceOffline = 0;
          if (!item.tracks || item.tracks.length !== 1 || (item.tracks[0].sessions && item.tracks[0].sessions.length === 10)) {
            item.tracks = [
              {
                id: "custom-personal",
                tabLabel: "Tự Thiết Kế Giáo Án Theo Nhu Cầu",
                title: "Khóa Học THEO YÊU CẦU",
                duration: "Linh hoạt",
                priceOffline: 0,
                priceOnline: 0,
                sessions: []
              }
            ];
          } else {
            item.tracks[0].title = "Khóa Học THEO YÊU CẦU";
            item.tracks[0].tabLabel = "Tự Thiết Kế Giáo Án Theo Nhu Cầu";
            item.tracks[0].duration = "Linh hoạt";
          }
          parsed.categories.push(item);
        }

        SITE_DATA.categories = parsed.categories;
        try {
          parsed.categories = SITE_DATA.categories;
          localStorage.setItem("CUSTOM_SITE_DATA", JSON.stringify(parsed));
        } catch (_) {}
      }

      if (parsed.showcaseSlides && Array.isArray(parsed.showcaseSlides)) {
        parsed.showcaseSlides.forEach((s) => {
          s.image = normalizeAppImageUrl(s.image);
        });
        if (defaultTheoYeuCauSlide && !parsed.showcaseSlides.some((s) => s.id === "theo-yeu-cau")) {
          parsed.showcaseSlides.push(defaultTheoYeuCauSlide);
        }
        SITE_DATA.showcaseSlides = parsed.showcaseSlides;
      }
    }

    // 2. Cấu hình SEO
    const savedSEO = localStorage.getItem("CUSTOM_SEO_CONFIG");
    if (savedSEO) {
      Object.assign(SEO_CONFIG, JSON.parse(savedSEO));
    }

    // 3. Thông tin liên hệ & Từ khóa chân trang
    const savedSettings = localStorage.getItem("CUSTOM_SITE_SETTINGS");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      if (settings.metaKeywords) {
        const kwMeta = document.querySelector('meta[name="keywords"]');
        if (kwMeta) kwMeta.setAttribute("content", settings.metaKeywords);
      }

      if (settings.phone) {
        document.querySelectorAll("a[href^='tel:']").forEach((el) => {
          el.setAttribute("href", `tel:${settings.phone}`);
          const floatTxt = el.querySelector(".float-text");
          if (floatTxt) floatTxt.textContent = settings.phone;
          else if (el.textContent.includes("0916172524")) {
            el.textContent = el.textContent.replace("0916172524", settings.phone);
          }
        });
      }

      if (settings.zalo) {
        document.querySelectorAll("a[href*='zalo.me']").forEach((el) => {
          el.setAttribute("href", `https://zalo.me/${settings.zalo}`);
          const floatTxt = el.querySelector(".float-text");
          if (floatTxt) floatTxt.textContent = `Zalo: ${settings.zalo}`;
          else if (el.textContent.includes("0916172524")) {
            el.textContent = el.textContent.replace("0916172524", settings.zalo);
          }
        });
      }

      if (settings.seoKeywords && Array.isArray(settings.seoKeywords) && settings.seoKeywords.length > 0) {
        const kwBox = document.querySelector(".seo-keywords-box");
        if (kwBox) {
          kwBox.innerHTML = `
            <span style="font-size:0.75rem; font-weight:700; color:var(--footer-strong);">Từ khóa nổi bật:</span>
            ${settings.seoKeywords
              .map(
                (kw) => `
              <a href="#coursesSection" class="seo-kw-tag" onclick="navigateTo('${kw.cat}')">${kw.text}</a>
            `
              )
              .join("")}
          `;
        }
      }
    }

    // 4. Cấu hình Form Đăng Ký & Bộ Tính Học Phí (chỉ ghi đè khi có tùy chỉnh từ Admin)
    const savedRegConfig = localStorage.getItem("CUSTOM_REGISTRATION_CONFIG");
    if (savedRegConfig) {
      const regConfig = JSON.parse(savedRegConfig);
      if (regConfig) {
        const regBadge = document.getElementById("regBadgeTitle");
        if (regBadge && regConfig.badgeTitle) regBadge.textContent = regConfig.badgeTitle;
        const regTitle = document.getElementById("regFormTitle");
        if (regTitle && regConfig.formTitle) regTitle.textContent = regConfig.formTitle;
        const calcBadge = document.getElementById("calcBadgeTitle");
        if (calcBadge && regConfig.calcBadgeTitle) calcBadge.textContent = regConfig.calcBadgeTitle;
        const calcTitle = document.getElementById("calcTitle");
        if (calcTitle && regConfig.calcTitle) calcTitle.textContent = regConfig.calcTitle;
        const submitBtn = document.getElementById("regSubmitBtn");
        if (submitBtn && regConfig.submitBtnText) submitBtn.textContent = regConfig.submitBtnText;

        const pillsContainer = document.getElementById("checkboxPillsContainer");
        if (pillsContainer && Array.isArray(regConfig.interestCourses) && regConfig.interestCourses.length > 0) {
          if (!regConfig.interestCourses.some((item) => item.id === "free")) {
            regConfig.interestCourses.push({
              id: "free",
              name: "Khóa Học Miễn Phí",
              icon: "",
              value: "Khóa Học Miễn Phí (Trải nghiệm / Học thử)",
              checked: false
            });
          }
          pillsContainer.innerHTML = regConfig.interestCourses
            .map(
              (item) => `
            <label class="checkbox-pill">
              <input type="checkbox" name="regCourses" value="${escapeAttr(item.value || item.name)}" ${item.checked ? "checked" : ""} />
              <span>${item.icon ? `${item.icon} ` : ""}${item.name}</span>
            </label>
          `
            )
            .join("");
        }

        const calcSel = document.getElementById("calcCourseSelect");
        if (calcSel && Array.isArray(regConfig.calcCourses) && regConfig.calcCourses.length > 0) {
          calcSel.innerHTML = `
            <option value="" selected></option>
            ${regConfig.calcCourses
              .map(
                (item) => `
              <option value="${item.id}" data-sessions="${item.sessions}" data-online="${item.online}" data-offline="${item.offline}">
                ${item.name}
              </option>
            `
              )
              .join("")}
          `;
          calcSel.value = "";
        }
      }
    }
  } catch (err) {
    console.warn("Lỗi đọc dữ liệu tùy chỉnh từ Admin:", err);
  }
}

const SITE_DATA_VERSION = "20261213_v14";

document.addEventListener("DOMContentLoaded", () => {
  try {
    if (localStorage.getItem("SITE_DATA_VERSION") !== SITE_DATA_VERSION) {
      window.resetWebToDefaults();
      localStorage.setItem("SITE_DATA_VERSION", SITE_DATA_VERSION);
    }
  } catch (_) {}
  loadAdminCustomData();
  initThemeToggle();
  const hash = (window.location.hash || "").replace("#", "");
  if (hash && SITE_DATA.categories.some((c) => c.id === hash)) {
    navigateTo(hash, false);
  } else {
    renderMainView();
  }
  updateFeeCalculator();
  initContactForm();
});
