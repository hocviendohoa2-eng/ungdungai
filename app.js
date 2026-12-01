// Dữ liệu 5 chuyên ngành khóa học từ https://kynangso.wixsite.com/kynangso (Hình ảnh lưu trữ trực tiếp trên Google Drive CDN)
const SITE_DATA = {
  showcaseSlides: [
    {
      id: "photoshop",
      label: "🎨 Photoshop",
      title: "Thiết kế Quảng cáo, Retouch & Ảnh Cưới Studio với AI",
      image: "https://lh3.googleusercontent.com/d/1_Sls2MgW2rUVhixK96nfCbiWkvgd1MBO"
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
      image: "https://lh3.googleusercontent.com/d/1XcytGhiKih-TZyr3_AZIsUJFotrnY38k"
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
      shortDesc: "Cắt ghép, tách nền AI, blend màu, xử lý ảnh cưới Studio & thiết kế banner quảng cáo.",
      thumbnail: "https://lh3.googleusercontent.com/d/1_Sls2MgW2rUVhixK96nfCbiWkvgd1MBO",
      posters: [
        "https://lh3.googleusercontent.com/d/1-oAzJ1NceKo2FGxUW5_p1YMfuYAJoPWS",
        "https://lh3.googleusercontent.com/d/1nJM7VHTGedM973fcg01-8bLPS74leaMH",
        "https://lh3.googleusercontent.com/d/1_Sls2MgW2rUVhixK96nfCbiWkvgd1MBO"
      ],
      sessionsCount: "8 Buổi / Khóa",
      priceOnline: 2800000,
      priceOffline: 3600000,
      highlights: [
        "Photoshop Cơ Bản (8 buổi)",
        "Thiết kế Quảng cáo với Photoshop & AI (8 buổi)",
        "Ghép ảnh & Xử lý Ảnh Cưới Studio (8 buổi)"
      ],
      tracks: [
        {
          id: "ps-basic",
          tabLabel: "1. Photoshop Cơ Bản",
          title: "KHÓA HỌC PHOTOSHOP CƠ BẢN",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Nền tảng cơ bản", desc: "Làm quen giao diện, quản lý Layer và các công cụ tạo vùng chọn cơ bản." },
            { num: "Buổi 2", title: "Tách nền chuyên sâu", desc: "Sử dụng Pen Tool, AI và Layer Mask để cắt ghép và tách nền không chạm ảnh gốc." },
            { num: "Buổi 3", title: "Xử lý màu & Ánh sáng", desc: "Đọc Histogram, cân bằng sáng tối và blend màu bằng các Adjustment Layer." },
            { num: "Buổi 4", title: "Retouch & Phục chế", desc: "Xóa rác, làm mịn da chuyên nghiệp và nắn chỉnh hình thể bằng Liquify." },
            { num: "Buổi 5", title: "Typography", desc: "Xử lý text, cài đặt font và các nguyên tắc dàn trang, sắp xếp chữ cơ bản." },
            { num: "Buổi 6", title: "Hiệu ứng hình ảnh", desc: "Tạo hiệu ứng chữ, bóng đổ và ánh sáng với Layer Style (Fx) và Blending Mode." },
            { num: "Buổi 7", title: "Thực chiến thiết kế", desc: "Ứng dụng tổng hợp để thiết kế Banner, Poster hoặc Thumbnail hoàn chỉnh." },
            { num: "Buổi 8", title: "Tối ưu & Tự động hóa", desc: "Dùng Smart Object làm Mockup, chạy Action tự động và các quy chuẩn xuất file." }
          ]
        },
        {
          id: "ps-ads-ai",
          tabLabel: "2. Quảng Cáo Photoshop & AI",
          title: "KHÓA HỌC Thiết Kế Quảng Cáo Với PHOTOSHOP VÀ AI",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "🚀 Khởi động Tư duy & Trợ lý AI", desc: "Làm quen giao diện Photoshop, thiết lập file chuẩn và học cách viết prompt cho Gemini để 'brainstorm' ý tưởng thiết kế." },
            { num: "Buổi 2", title: "✂️ Nền tảng Bóc tách & Cấu trúc", desc: "Dùng AI phân tích hình ảnh đối thủ; thực hành làm chủ Layer, Mặt nạ (Mask) và kỹ năng tách nền sản phẩm siêu tốc trong Photoshop." },
            { num: "Buổi 3", title: "🎨 Retouch & Biến hóa Màu sắc", desc: "Hỏi AI về tâm lý học màu sắc; thực hành xóa chi tiết thừa, làm mịn bề mặt và blend màu thương mại sắc nét." },
            { num: "Buổi 4", title: "✍️ Xây dựng Content Quảng cáo bằng AI", desc: "Dành 100% thời lượng dùng Gemini viết Copywriting (Headline, Call-to-action) và tạo prompt sinh hình ảnh nguyên liệu." },
            { num: "Buổi 5", title: "🔠 Nghệ thuật Typography", desc: "Nhờ AI gợi ý các cặp Font chữ phù hợp; thực hành sắp xếp bố cục chữ, phân cấp thị giác và tạo hiệu ứng Text bắt mắt." },
            { num: "Buổi 6", title: "🪄 Ghép ảnh (Manipulation) & Ánh sáng", desc: "Dùng AI kiểm tra logic khung hình; thực hành xử lý bóng đổ, đánh sáng, và dùng Generative Fill ghép bối cảnh chân thực." },
            { num: "Buổi 7", title: "💻 Thực chiến Thiết kế Ấn phẩm", desc: "Lắp ghép toàn bộ nguyên liệu từ AI và kỹ năng Photoshop để hoàn thiện 1 Banner hoặc Social Post chỉn chu từ A-Z." },
            { num: "Buổi 8", title: "🏆 Nghiệm thu & Trình bày Portfolio", desc: "Đóng vai khách hàng khó tính cùng Gemini để phản biện thiết kế; thực hành đưa ấn phẩm vào Mockup và tổng kết dự án." }
          ]
        },
        {
          id: "ps-wedding",
          tabLabel: "3. Ảnh Cưới Studio & AI",
          title: "KHÓA HỌC Ghép Ảnh & Xử Lý Ảnh Cưới Studio",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "🚀 Khởi động - Cảm hứng AI & Nền tảng Photoshop", desc: "Dùng Gemini để 'brainstorm' các concept ảnh cưới xu hướng; làm quen giao diện Photoshop, thiết lập hệ màu chuẩn in ấn Album." },
            { num: "Buổi 2", title: "✂️ Nghệ thuật Bóc tách Váy cưới & Tóc phức tạp", desc: "Hỏi Gemini về các phong cách váy cưới; thực hành chuyên sâu công cụ Mask, Pen tool, tách voan xuyên thấu và tóc cô dâu siêu tốc." },
            { num: "Buổi 3", title: "✨ Retouch Đỉnh cao - Da & Dáng hoàn hảo", desc: "Dùng Gemini phân tích tiêu chuẩn thẩm mỹ chân dung; thực hành kỹ thuật Frequency Separation làm mịn da cao cấp, dùng Liquify nắn chỉnh dáng và váy cưới." },
            { num: "Buổi 4", title: "🖼️ Kiến tạo Bối cảnh Studio bằng AI", desc: "Dành trọng tâm dùng Gemini viết Prompt miêu tả phông nền (cổng hoa, lâu đài, phong cảnh); thực hành dùng Generative Fill/AI tạo và mở rộng bối cảnh trong Photoshop." },
            { num: "Buổi 5", title: "🪄 Kỹ xảo Ghép nền, Khớp màu & Ánh sáng", desc: "Hỏi Gemini kiểm tra logic ánh sáng khung hình; thực hành các kỹ thuật ghép cô dâu chú rể vào nền mới, xử lý bóng đổ, khớp tone màu và tạo chiều sâu (xóa phông)." },
            { num: "Buổi 6", title: "🎨 Blend Màu (Color Grading) theo Concept", desc: "Nhờ Gemini tư vấn công thức màu theo chủ đề (Hàn Quốc trong trẻo, Vintage, Fine-Art); thực hành blend màu bằng Camera Raw và áp dụng hàng loạt (Preset)." },
            { num: "Buổi 7", title: "✍️ Marketing Studio & Nghệ thuật Typography", desc: "Dùng Gemini viết Content quảng cáo gói chụp, text chèn vào album; thực hành thiết kế Typography chữ ký bay bổng, làm Layout bìa Album và Banner chốt sale." },
            { num: "Buổi 8", title: "🏆 Tối ưu Quy trình & Nghiệm thu Photobook", desc: "Nhờ Gemini đóng vai khách hàng khó tính để feedback ảnh; thực hành dùng Action chỉnh ảnh hàng loạt, đưa ảnh vào Mockup Album cưới thực tế và tổng kết." }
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
      shortDesc: "Thiết kế Logo, Nhận diện thương hiệu, bình trang chuẩn xưởng in CMYK & Vẽ Minh Họa.",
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
        "Illustrator Cơ Bản (8 buổi)",
        "Illustrator Ứng Dụng In Ấn (8 buổi)",
        "Illustrator Vẽ Minh Họa & Concept Art (8 buổi)"
      ],
      tracks: [
        {
          id: "ill-basic",
          tabLabel: "1. Illustrator Cơ Bản",
          title: "KHÓA HỌC ILLUSTRATOR CƠ BẢN",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Nền tảng & Hình khối", desc: "Làm quen giao diện, hiểu bản chất đồ họa Vector và thực hành dựng logo/icon bằng các công cụ cắt ghép cơ bản." },
            { num: "Buổi 2", title: "Typography & Bố cục", desc: "Xử lý chữ nghệ thuật, uốn ép chữ và dàn trang thông tin hợp lý cho quảng cáo mạng xã hội." },
            { num: "Buổi 3", title: "Màu sắc & Tạo khối", desc: "Làm chủ hệ màu (RGB/CMYK) và kỹ thuật đánh bóng chân thực bằng Gradient/Mesh Tool." },
            { num: "Buổi 4", title: "Pen Tool & Đồ họa phẳng", desc: "Rèn luyện vẽ nét chính xác, đồ lại (trace) hình ảnh và vẽ minh họa nhân vật/icon (phong cách flat vector, chibi)." },
            { num: "Buổi 5", title: "Hiệu ứng & 3D Isometric", desc: "Ứng dụng Clipping Mask, Blend và các công cụ 3D cơ bản để dựng phối cảnh không gian, làm Key Visual." },
            { num: "Buổi 6", title: "Thực chiến Digital", desc: "Quản lý đa Artboard và thiết kế bộ banner chạy quảng cáo trên Facebook, Website." },
            { num: "Buổi 7", title: "Thực chiến In ấn", desc: "Thiết lập vùng an toàn (Margin), tràn lề (Bleed) và xuất file chuẩn xưởng in cho Poster, Standee." },
            { num: "Buổi 8", title: "Đồ án & Portfolio", desc: "Tự lên ý tưởng thiết kế một chiến dịch trọn vẹn, nhận chỉnh sửa trực tiếp và làm mock-up để đưa vào Portfolio." }
          ]
        },
        {
          id: "ill-print",
          tabLabel: "2. Ứng Dụng In Ấn",
          title: "KHÓA HỌC ILLUSTRATOR ỨNG DỤNG IN ẤN",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Nền tảng in ấn", desc: "Nền tảng in ấn – Thiết lập không gian làm việc, quản lý hệ màu CMYK (Bleed/Margin)." },
            { num: "Buổi 2", title: "Dựng hình Vector", desc: "Dựng hình Vector – Làm chủ các công cụ vẽ (Pen Tool, Pathfinder) và thực hành thiết kế hệ thống icon." },
            { num: "Buổi 3", title: "Xử lý Typography", desc: "Xử lý Typography – Nguyên lý sử dụng chữ, kỹ thuật rã chữ (Create Outlines) và dàn trang văn bản." },
            { num: "Buổi 4", title: "Màu sắc chuyên sâu", desc: "Màu sắc chuyên sâu – Quản lý bảng màu Pantone, xử lý Gradient và cân bằng màu để bản in không bị xỉn." },
            { num: "Buổi 5", title: "Thiết kế Pattern", desc: "Thiết kế Pattern – Kỹ thuật tạo họa tiết liền mạch (Seamless Pattern) ứng dụng cho in vải và bao bì." },
            { num: "Buổi 6", title: "Nhận diện thương hiệu", desc: "Nhận diện thương hiệu – Thiết kế chuẩn kích thước bộ ấn phẩm văn phòng (Namecard, bao thư, tiêu đề thư)." },
            { num: "Buổi 7", title: "Ấn phẩm quảng cáo (POSM)", desc: "Ấn phẩm quảng cáo (POSM) – Kỹ thuật xử lý ảnh bitmap và thiết kế các ấn phẩm khổ lớn như Poster, Standee." },
            { num: "Buổi 8", title: "Kiểm tra & Xuất file (Pre-press)", desc: "Kiểm tra & Xuất file (Pre-press) – Rà soát lỗi (Overprint, link ảnh, font), bình trang cơ bản và xuất file PDF/X chuẩn nhà in." }
          ]
        },
        {
          id: "ill-art",
          tabLabel: "3. Vẽ Minh Họa & Concept",
          title: "KHÓA HỌC ILLUSTRATOR Vẽ Minh Họa & Concept Art",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Khởi động & Tư duy hình khối (Shape-building)", desc: "Làm quen giao diện và vùng làm việc (Workspace) tối ưu cho Digital Art. Nắm vững các công cụ vẽ cơ bản và tư duy phân tích vật thể thành các mảng hình học (Shape Builder, Pathfinder)." },
            { num: "Buổi 2", title: "Pen Tool & Nghệ thuật đường nét (Line-art)", desc: "Kỹ thuật đi nét mượt mà, dứt khoát với Pen Tool, Curvature Tool và Pencil Tool. Điều chỉnh độ dày mỏng (Stroke, Width Tool) để tạo chiều sâu cho bản vẽ." },
            { num: "Buổi 3", title: "Màu sắc & Kỹ thuật đổ màu Vector", desc: "Bố cục màu sắc trong minh họa: Bánh xe màu, vòng thuần sắc và cách tạo bảng màu (Color Palette) thu hút. Ứng dụng Gradient, Mesh Tool và Live Paint để tạo khối và ánh sáng." },
            { num: "Buổi 4", title: "Minh họa Flat Design & Vector Icon", desc: "Tư duy tối giản trong thiết kế minh họa phẳng (Flat Design). Kết hợp Typography và hình ảnh để thiết kế các set icon, logo minh họa." },
            { num: "Buổi 5", title: "Thiết kế Nhân vật (Character Design) & Mascot", desc: "Tỷ lệ cơ thể trong minh họa (từ tả thực đến phong cách Chibi, Mascot). Xây dựng biểu cảm khuôn mặt và pose dáng động." },
            { num: "Buổi 6", title: "Xây dựng Môi trường (Concept Art & Isometric)", desc: "Tư duy không gian 3D và phối cảnh trong môi trường 2D. Kỹ thuật thiết lập lưới đồ thị (Grid) để vẽ môi trường Isometric cắt lớp (cutaway)." },
            { num: "Buổi 7", title: "Brush, Texture & Thổi hồn vào tác phẩm", desc: "Tạo và tùy chỉnh Art Brush, Pattern Brush để giả lập các chất liệu như màu nước, chì, mực. Ứng dụng Mask (Clipping Mask, Opacity Mask) và Blending Mode để tạo hiệu ứng ánh sáng, bóng đổ." },
            { num: "Buổi 8", title: "Hoàn thiện & Kỹ thuật xuất file chuyên nghiệp", desc: "Đánh giá và chỉnh sửa (feedback). Tối ưu hóa file làm việc, chuẩn bị file in ấn (hệ màu CMYK) và file hiển thị digital, web (hệ màu RGB). Định hướng phát triển portfolio cá nhân." }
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
      shortDesc: "Làm chủ Google Gemini, Google Vids, NotebookLM, Suno AI, Canva AI, CapCut & Wix Web.",
      thumbnail: "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8",
      posters: [
        "https://lh3.googleusercontent.com/d/1TRwJi19o8UoAD552goQIqNrdzeE-1-PH",
        "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8"
      ],
      sessionsCount: "10 Buổi / Khóa",
      priceOnline: 3500000,
      priceOffline: 4500000,
      highlights: [
        "AI Cơ Bản: Gemini, Vids, NotebookLM, Suno, Wix (10 buổi)",
        "AI Thiết Kế Hình Ảnh & Edit Video (10 buổi)"
      ],
      tracks: [
        {
          id: "ai-basic",
          tabLabel: "1. AI Cơ Bản (10 Buổi)",
          title: "KHÓA HỌC AI CƠ BẢN",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1, 2, 3", title: "Google Gemini - Prompt & Tạo Ảnh Nghệ Thuật", desc: "Bí quyết viết prompt chuẩn xác, ứng dụng sức mạnh của Gemini để lên ý tưởng và huấn luyện AI tạo ra các tác phẩm hình ảnh nghệ thuật, phục vụ đúng nhu cầu công việc." },
            { num: "Buổi 4", title: "Google Vids - Tối Ưu Hóa Dựng Video", desc: "Tối ưu hóa quy trình dựng video. Ứng dụng AI để tự động hóa và tạo video thuyết trình, marketing nhanh chóng." },
            { num: "Buổi 5", title: "NotebookLM - Trợ Lý Nghiên Cứu Đắc Lực", desc: "Biến AI thành trợ lý nghiên cứu đắc lực. Học cách tổng hợp tài liệu, phân tích thông tin và quản lý dữ liệu thông minh." },
            { num: "Buổi 6", title: "Suno AI - Sáng Tạo Âm Nhạc Không Cần Nhạc Lý", desc: "Thỏa sức sáng tạo âm nhạc! Tự tay sản xuất các bản nhạc hoàn chỉnh theo nhiều phong cách khác nhau mà không cần kiến thức nhạc lý." },
            { num: "Buổi 7, 8, 9, 10", title: "Wix Web Design - Xây Dựng Website Hoàn Chỉnh", desc: "Thực hành xây dựng website hoàn chỉnh từ con số 0. Nắm vững tư duy bố cục, thao tác kéo thả trên nền tảng Wix, tối ưu giao diện hiển thị cho cả máy tính và điện thoại. Đến cuối khóa, bạn sẽ sở hữu một website đẹp mắt của riêng mình." }
          ]
        },
        {
          id: "ai-design-video",
          tabLabel: "2. AI Hình Ảnh & Video (10 Buổi)",
          title: "KHÓA HỌC AI THIẾT KẾ HÌNH ẢNH & EDIT VIDEO",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "🔥 Prompt Engineering Cùng Gemini", desc: "Làm chủ Prompt Engineering cùng Gemini. Tư duy ứng dụng AI trong quy trình sáng tạo đồ họa. Kỹ thuật viết câu lệnh (prompt) chuyên sâu." },
            { num: "Buổi 2", title: "🔥 Kết Nối Không Gian Làm Việc AI Sang Canva", desc: "Kết nối không gian làm việc từ AI sang Canva. Chuyển hóa ý tưởng của Gemini thành các thành phần thiết kế thực tế." },
            { num: "Buổi 3", title: "🔥 Thực Chiến Thiết Kế Ấn Phẩm Truyền Thông", desc: "Quy trình thiết kế Banner, Poster, và bài đăng mạng xã hội chuẩn kích thước." },
            { num: "Buổi 4", title: "🔥 Nâng Cao Tư Duy Typography & Màu Sắc", desc: "Nâng cao Tư duy Typography & Màu sắc, xây dựng nhận diện thương hiệu thu hút thị giác." },
            { num: "Buổi 5", title: "🔥 Hoàn Thiện Bộ Thiết Kế Trên Canva", desc: "Hoàn thiện Bộ Thiết Kế: lên kịch bản với Gemini và thiết kế trọn bộ ấn phẩm trên Canva." },
            { num: "Buổi 6", title: "🎬 Khởi Tạo Video & Storyboard Với Google Vids", desc: "Khởi tạo Video & Storyboard với Google Vids, tạo video thuyết trình tự động." },
            { num: "Buổi 7", title: "🎬 Tư Duy Nhịp Độ (Pacing) & Cắt Ghép CapCut", desc: "Tư duy Nhịp độ (Pacing) & Cắt ghép CapCut. Đưa tài nguyên vào CapCut: Cắt ghép thô, loại bỏ cảnh thừa." },
            { num: "Buổi 8", title: "🎬 Kỹ Thuật Keyframe & Đồng Bộ Âm Thanh", desc: "Sử dụng Keyframe (khung hình chính) để tạo chuyển động mượt mà. Thiết kế âm thanh: Thêm nhạc nền, hiệu ứng âm thanh (sound effect)." },
            { num: "Buổi 9", title: "🎬 Hiệu Ứng Thị Giác (Masking) & Phụ Đề Tự Động", desc: "Kỹ thuật mặt nạ Masking và tính năng Auto-captions tạo phụ đề tự động sắc nét." },
            { num: "Buổi 10", title: "🎬 Xuất Bản Video Đa Nền Tảng Hoàn Chỉnh", desc: "Xuất bản Video. Thực hành sản xuất video (TikTok, Reels, Shorts, Youtube) hoàn chỉnh từ khâu lên kịch bản AI đến lúc edit xong." }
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
      shortDesc: "Sản xuất video TikTok, Reels, Shorts triệu view bằng CapCut PC/Mobile, Gemini & Suno AI.",
      thumbnail: "https://lh3.googleusercontent.com/d/1XcytGhiKih-TZyr3_AZIsUJFotrnY38k",
      posters: [
        "https://lh3.googleusercontent.com/d/1KP4hKV5826EQilrOAouW-Z0rTEyqlEdg",
        "https://lh3.googleusercontent.com/d/1XcytGhiKih-TZyr3_AZIsUJFotrnY38k"
      ],
      sessionsCount: "8 - 10 Buổi",
      priceOnline: 2800000,
      priceOffline: 3600000,
      highlights: [
        "Khóa Học Làm Video AI (10 buổi)",
        "Khóa Học Edit Video CapCut (8 buổi)"
      ],
      tracks: [
        {
          id: "video-ai",
          tabLabel: "1. Làm Video AI (10 Buổi)",
          title: "KHÓA HỌC LÀM VIDEO AI",
          duration: "10 Buổi",
          priceOffline: 4500000,
          priceOnline: 3500000,
          sessions: [
            { num: "Buổi 1", title: "Tư duy tự động hóa & Prompt với Gemini", desc: "Tổng quan về quy trình sản xuất video bằng AI. Công thức viết câu lệnh (Prompt Engineering) giúp Gemini hiểu đúng ý đồ người dùng. Thực hành: Khai thác ý tưởng video viral cho các ngách chủ đề khác nhau." },
            { num: "Buổi 2", title: "Xây dựng Kịch bản & Phân cảnh chi tiết", desc: "Dùng Gemini để viết kịch bản phân cảnh (Storyboarding) từ text thành video. Hoàn thiện 1 kịch bản video ngắn hoàn chỉnh." },
            { num: "Buổi 3", title: "Tạo bản nhạc đầu tiên với Suno AI", desc: "Giao diện và nguyên lý hoạt động của Suno AI. Cách viết prompt mô tả thể loại nhạc (Pop, Cinematic, Lofi...) và cảm xúc. Tạo nhạc nền không bản quyền và các đoạn nhạc." },
            { num: "Buổi 4", title: "Kỹ thuật âm thanh nâng cao & Tùy biến nhạc", desc: "Sử dụng tính năng Extend để kéo dài và phát triển cấu trúc bài hát (Verse, Chorus, Outro). Kết hợp giọng hát AI (AI Vocals) và điều chỉnh nhịp điệu phù hợp với video. Xuất file chất lượng cao và chuẩn bị tài nguyên." },
            { num: "Buổi 5", title: "Làm chủ không gian làm việc CapCut", desc: "Quản lý dự án, import tài nguyên hình ảnh, video và âm thanh (từ Suno). Các công cụ cắt ghép cơ bản, điều chỉnh tốc độ và pacing (nhịp độ video)." },
            { num: "Buổi 6", title: "Kỹ thuật chuyển động nâng cao (Keyframe & Masking)", desc: "Ứng dụng Keyframe để tạo chuyển động mượt mà cho hình ảnh và text. Sử dụng Masking (Mặt nạ) để tạo các hiệu ứng biến mất, lồng ghép khung hình sáng tạo. Áp dụng Keyframe và Masking vào dự án thực tế." },
            { num: "Buổi 7", title: "Xử lý phụ đề tự động & Hiệu ứng chữ động", desc: "Sử dụng tính năng Auto-captions (Phụ đề tự động) chính xác và nhanh chóng. Thiết kế typo, hiệu ứng chữ (Text animations) theo phong cách hiện đại." },
            { num: "Buổi 8", title: "Xử lý âm thanh tổng hợp & Hiệu ứng chuyển cảnh", desc: "Đồng bộ hóa nhạc Suno, giọng đọc AI và Sound Effects (SFX) để tăng cảm xúc. Sử dụng transitions (chuyển cảnh) và bộ lọc hiệu ứng (Effects) hợp lý, không lạm dụng." },
            { num: "Buổi 9", title: "Chỉnh màu (Color Grading) & Tối ưu hóa đa nền tảng", desc: "Kỹ thuật chỉnh màu giúp video điện ảnh và bắt mắt hơn. Thiết lập thông số Export (Xuất file) tối ưu cho TikTok, YouTube Shorts, Reels và Facebook." },
            { num: "Buổi 10", title: "Tổng duyệt cuối khóa & Hỗ trợ chuyên sâu", desc: "Nhận xét, sửa lỗi trực tiếp 1 kèm 1. Tư vấn định hướng phát triển kênh và chia sẻ tài nguyên." }
          ]
        },
        {
          id: "video-capcut",
          tabLabel: "2. Edit Video CapCut (8 Buổi)",
          title: "KHÓA HỌC EDIT VIDEO CAPCUT",
          duration: "8 Buổi",
          priceOffline: 3600000,
          priceOnline: 2800000,
          sessions: [
            { num: "Buổi 1", title: "Làm quen giao diện & Thao tác cắt ghép cơ bản", desc: "Tổng quan giao diện làm việc của CapCut (PC, Mobile). Quản lý Media: Cách import video, hình ảnh, âm thanh. Công cụ chỉnh sửa cốt lõi: Cắt, xóa, và sắp xếp các đoạn clip. Thực hành: Dựng thô một video ngắn từ các source nguyên bản." },
            { num: "Buổi 2", title: "Xử lý âm thanh (Audio) & Tiêu đề (Text)", desc: "Âm thanh: Thêm nhạc nền, hiệu ứng âm thanh, ghi âm giọng nói. Kỹ thuật xử lý: Khớp nhạc (Beat sync), điều chỉnh âm lượng, fade in/out và lọc tạp âm. Văn bản: Thêm text, áp dụng hiệu ứng chữ, và sử dụng tính năng tạo phụ đề tự động (Auto-captions)." },
            { num: "Buổi 3", title: "Hiệu ứng (Effects) & Chuyển cảnh (Transitions)", desc: "Chuyển cảnh: Áp dụng các hiệu ứng chuyển tiếp giữa các clip để tạo sự mượt mà. Hiệu ứng: Cách sử dụng Hiệu ứng Video (Video Effects) và Hiệu ứng Cơ thể (Body Effects). Chèn nhãn dán (Stickers) và các thành phần đồ họa có sẵn." },
            { num: "Buổi 4", title: "Điều chỉnh tốc độ & Kỹ thuật Keyframe", desc: "Tốc độ: Tua nhanh, làm chậm (Slo-mo) và làm quen với Đồ thị tốc độ (Speed Curve). Keyframe: Nguyên lý hoạt động của Keyframe. Ứng dụng Keyframe để tạo các chuyển động cơ bản cho video hoặc hình ảnh (Zoom in/out, Panning)." },
            { num: "Buổi 5", title: "Lớp phủ (Overlay) & Mặt nạ (Masking)", desc: "Lớp phủ (PIP): Kỹ thuật chèn nhiều video/hình ảnh chồng lên nhau trong cùng một khung hình. Mặt nạ (Mask): Các loại mặt nạ cơ bản (chia nửa, hình tròn, v.v.) để ẩn/hiện các phần của video. Kết hợp Mask và Overlay để làm video nhân bản hoặc hiệu ứng lồng ghép." },
            { num: "Buổi 6", title: "Chỉnh màu (Color Grading) & Tách nền", desc: "Chỉnh màu cơ bản: Cân bằng sáng, độ tương phản, độ bão hòa, nhiệt độ màu. Sử dụng Bộ lọc (Filters) và bảng màu (LUTs) để tạo phong cách điện ảnh. Xóa nền: Kỹ thuật xóa phông xanh (Chroma Key) và tính năng xóa nền tự động của CapCut." },
            { num: "Buổi 7", title: "Tracking & Các công cụ tự động nâng cao", desc: "Bám sát mục tiêu (Tracking): Gắn text, hình ảnh hoặc sticker chuyển động theo một vật thể trong video. Xử lý lỗi video: Chống rung (Stabilize) cho các source quay tay. Sử dụng các công cụ làm đẹp và một số tính năng AI hỗ trợ rảnh tay của CapCut." },
            { num: "Buổi 8", title: "Thực hành dự án cuối khóa & Xuất file tối ưu", desc: "Học viên vận dụng toàn bộ kỹ năng để hoàn thiện một dự án thực tế (Ví dụ: Video TikTok/Reels, Vlog, hoặc Video bài giảng). Thiết lập thông số xuất file (Độ phân giải, Tốc độ khung hình, Format) chuẩn xác cho từng nền tảng mạng xã hội." }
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
      shortDesc: "Xây dựng Website Wix kết hợp Gemini viết nội dung, tạo ảnh AI, làm video Veo 3 & SEO Google.",
      thumbnail: "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW",
      posters: [
        "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW"
      ],
      sessionsCount: "10 Buổi / Khóa",
      priceOnline: 3500000,
      priceOffline: 4500000,
      highlights: [
        "Wix Web + Mobile Responsive (Buổi 1-4)",
        "Copywriting & Tạo ảnh Web bằng Gemini (Buổi 5-7)",
        "Video AI Veo 3 & Tối ưu SEO Google (Buổi 8-10)"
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
            { num: "Buổi 1", title: "Khởi tạo & Làm quen giao diện Wix (Phần 1: Nền tảng)", desc: "Tạo tài khoản và phân tích cấu trúc website cơ bản. Cách chọn template phù hợp với ngành nghề. Thao tác kéo - thả, thêm xóa các element (text, ảnh, nút bấm)." },
            { num: "Buổi 2", title: "Tùy chỉnh Layout & Trải nghiệm người dùng (Phần 1: Nền tảng)", desc: "Quản lý Section, Header, Footer và điều hướng Menu. Thêm các tính năng tương tác: Form liên hệ, bản đồ, nút gọi/chat. Thực hành căn chỉnh bố cục gọn gàng." },
            { num: "Buổi 3", title: "Tối ưu Mobile & Quản lý Media (Phần 1: Nền tảng)", desc: "Chuyển đổi và tinh chỉnh giao diện trên giao diện điện thoại (Mobile Responsive). Cách quản lý thư viện hình ảnh/video trên Wix. Thêm hiệu ứng cuộn và animation cơ bản." },
            { num: "Buổi 4", title: "Hoàn thiện & Xuất bản Website (Phần 1: Nền tảng)", desc: "Rà soát lỗi giao diện tổng thể. Hướng dẫn kết nối tên miền (Domain) và cấu hình hosting của Wix. Publish (Xuất bản) website và kiểm tra trực tiếp." },
            { num: "Buổi 5", title: "Tư duy Prompt & Viết Copywriting (Phần 2: Gemini Copywriting)", desc: "Cấu trúc câu lệnh (Prompt) chuẩn để Gemini hiểu đúng ngữ cảnh. Sử dụng Gemini để viết nội dung Website: Giới thiệu (About Us), Slogan, Mô tả sản phẩm/dịch vụ. Lên ý tưởng bài viết Blog chuẩn bị cho SEO." },
            { num: "Buổi 6", title: "Kỹ thuật Prompt Hình ảnh cơ bản (Phần 3: Tạo ảnh AI)", desc: "Nguyên lý tạo ảnh bằng AI: Bố cục, phong cách nghệ thuật, ánh sáng, màu sắc. Thực hành gõ prompt tạo các bức ảnh minh họa cơ bản." },
            { num: "Buổi 7", title: "Thực hành tạo Tài nguyên ảnh cho Web (Phần 3: Tạo ảnh AI)", desc: "Dùng Gemini tạo Banner chính (Hero image), ảnh bài viết, icon, hoặc ảnh nền cho website Wix. Mẹo chỉnh sửa, cắt cúp và tối ưu dung lượng ảnh trước khi tải lên web." },
            { num: "Buổi 8", title: "Khám phá Veo 3 & Kịch bản Video (Phần 4: Chế tác Video Veo 3)", desc: "Giới thiệu giao diện và cách hoạt động của công cụ tạo video AI Veo 3. Phối hợp với Gemini để viết kịch bản video ngắn (Promo, Intro web). Cách thiết lập prompt chuyển động (motion prompt) trong Veo 3." },
            { num: "Buổi 9", title: "Sản xuất & Nhúng Video lên Web (Phần 4: Chế tác Video Veo 3)", desc: "Thực hành tạo các đoạn video clip từ kịch bản đã chuẩn bị. Ghép nối các đoạn video ngắn thành một clip hoàn chỉnh. Xuất file video và nhúng trực tiếp lên website Wix." },
            { num: "Buổi 10", title: "SEO On-page cơ bản & Tổng kết (Phần 5: Tối ưu SEO Google)", desc: "Tối ưu hóa thẻ Tiêu đề (Title), Mô tả (Meta Description) và URL trên hệ thống Wix SEO Wiz. Cập nhật thẻ Alt cho hình ảnh (đã tạo bằng Gemini). Khai báo website với Google và nghiệm thu toàn bộ dự án website 10 buổi." }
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
      shortDesc: "Chương trình thiết kế riêng 1 kèm 1 theo ngành nghề, giải quyết trực tiếp sản phẩm, thương hiệu & công việc thực tế của bạn.",
      thumbnail: "3d-question",
      posters: [],
      sessionsCount: "",
      priceOnline: 0,
      priceOffline: 0,
      highlights: [
        "Khóa Học Theo Nhu Cầu Cá Nhân",
        "Khóa Đào Tạo Doanh Nghiệp & Nhóm",
        "Khóa Cấp Tốc Xử Lý Việc Gấp"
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

// State
let currentTab = "home"; // 'home', 'theo-yeu-cau', 'photoshop', 'illustrator', 'ai', 'edit-video', 'web'
let currentPricingMode = "online"; // 'online' | 'offline'
let currentShowcaseIdx = 0;
let activeTrackIdxMap = {
  "theo-yeu-cau": 0,
  photoshop: 0,
  illustrator: 0,
  ai: 0,
  "edit-video": 0,
  web: 0
};

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

// Cấu hình SEO động cho từng trang theo bộ từ khóa mục tiêu
const SEO_CONFIG = {
  home: {
    title: "Khóa Học Ứng Dụng AI | Trí Tuệ Nhân Tạo, Tạo Web AI, Photoshop, Illustrator, Edit Video Theo Yêu Cầu",
    desc: "Đào tạo 1 kèm 1 & dạy nhóm: Khóa học ứng dụng AI, Khóa học trí tuệ nhân tạo theo yêu cầu, Khóa học tạo web với AI, Khóa học Photoshop theo yêu cầu, Khóa học Illustrator theo yêu cầu, Khóa học Edit Video theo yêu cầu."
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

function updatePageSEO(tabId) {
  const seo = SEO_CONFIG[tabId] || SEO_CONFIG.home;
  document.title = seo.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", seo.desc);
}

// Switch Page View
function navigateTo(tabId, scrollToTop = true) {
  if (aiFaceInstance) {
    aiFaceInstance.destroy();
    aiFaceInstance = null;
  }
  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.destroy();
    mochiSyllabusInstance = null;
  }
  currentTab = tabId;

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === tabId);
  });

  updatePageSEO(tabId);
  renderMainView();

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Switch Global Pricing Mode
function setPricingMode(mode) {
  currentPricingMode = mode;
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-mode-btn") === mode);
  });
  renderMainView();
  updateFeeCalculator();
}

// Render Hero Showcase
function renderHeroShowcase() {
  const slide = SITE_DATA.showcaseSlides[currentShowcaseIdx];
  const tabsHtml = SITE_DATA.showcaseSlides
    .map(
      (s, idx) => `
      <button class="showcase-tab ${idx === currentShowcaseIdx ? "active" : ""}" onclick="selectShowcase(${idx})">
        ${s.label}
      </button>
    `
    )
    .join("");

  return `
    <div class="hero-showcase">
      <div class="showcase-tabs">${tabsHtml}</div>
      <div class="showcase-Display" onclick="openLightbox('${slide.image}', '${slide.title}')">
        <img src="${slide.image}" alt="${slide.title}" loading="eager" />
      </div>
      <div class="showcase-caption">
        <div class="showcase-caption-info">
          <h4>${slide.title}</h4>
        </div>
        <button class="btn btn-primary" style="padding: 7px 14px; font-size: 0.8rem;" onclick="navigateTo('${slide.id}')">
          Chi tiết →
        </button>
      </div>
    </div>
  `;
}

window.selectShowcase = function (idx) {
  currentShowcaseIdx = idx;
  const container = document.getElementById("heroShowcaseWrapper");
  if (container) {
    container.innerHTML = renderHeroShowcase();
  }
};

// Bảng màu Mochi theo từng loại bánh (Hồng Dâu, Vàng Xoài, Xanh Matcha, Trắng)
const MOCHI_PALETTES = {
  white: {
    c0: [255, 255, 255],
    c1: [255, 255, 255],
    c2: [246, 247, 252],
    c3: [232, 236, 248],
    c4: [220, 226, 242],
    stroke: [203, 213, 225, 0.7],
    rim: [244, 114, 182, 0.14]
  },
  pink: {
    c0: [255, 255, 255],
    c1: [255, 228, 238],
    c2: [254, 202, 222],
    c3: [251, 165, 196],
    c4: [244, 114, 155],
    stroke: [244, 114, 182, 0.75],
    rim: [244, 63, 94, 0.28]
  },
  yellow: {
    c0: [255, 255, 255],
    c1: [254, 248, 210],
    c2: [254, 232, 150],
    c3: [250, 204, 95],
    c4: [234, 179, 50],
    stroke: [245, 158, 11, 0.75],
    rim: [234, 88, 12, 0.25]
  },
  matcha: {
    c0: [255, 255, 255],
    c1: [236, 253, 240],
    c2: [198, 246, 208],
    c3: [150, 228, 168],
    c4: [95, 200, 125],
    stroke: [34, 197, 94, 0.75],
    rim: [22, 163, 74, 0.26]
  }
};

// Cho Bé Mochi ăn bánh (Hồng dâu, Vàng xoài, Xanh matcha)
window.feedAIFace = function (flavor, btnEl) {
  if (aiFaceInstance) {
    aiFaceInstance.feed(flavor);
  }

  // Hiệu ứng bánh bay từ icon vào miệng Mochi
  const thumbArea = document.getElementById("aiFaceThumbArea");
  if (thumbArea && btnEl) {
    const thumbRect = thumbArea.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();

    const flyingEl = document.createElement("div");
    flyingEl.className = `flying-snack snack-${flavor}`;
    const startX = btnRect.left - thumbRect.left + btnRect.width / 2 - 16;
    const startY = btnRect.top - thumbRect.top + 6;
    flyingEl.style.left = `${startX}px`;
    flyingEl.style.top = `${startY}px`;
    thumbArea.appendChild(flyingEl);

    const targetX = thumbRect.width / 2 + 12;
    const targetY = thumbRect.height / 2 + 20;

    requestAnimationFrame(() => {
      flyingEl.style.transform = `translate(${targetX - startX}px, ${targetY - startY}px) scale(0.35)`;
      flyingEl.style.opacity = "0";
    });

    setTimeout(() => {
      flyingEl.remove();
    }, 450);
  }
};

// Đổi cảm xúc nhân vật chính (😄 Vui vẻ, 😍 Thả tim, 😎 Siêu ngầu, 😜 Tinh nghịch)
window.setMochiEmotion = function (emotion) {
  if (aiFaceInstance) {
    aiFaceInstance.setEmotion(emotion);
  }
};

// Biến quản lý khuôn mặt AI tương tác
let aiFaceInstance = null;

// Render Nhân vật AI Mochi 3D tương tác (Hero section bên phải)
function getJoinClassLinkConfig() {
  let settings = DEFAULT_SITE_SETTINGS;
  try {
    const saved = localStorage.getItem("CUSTOM_SITE_SETTINGS");
    if (saved) {
      settings = { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(saved) };
    }
  } catch (e) {}

  if (settings.joinClassExternalUrl && settings.joinClassExternalUrl.trim()) {
    const rawUrl = settings.joinClassExternalUrl.trim();
    const href = /^https?:\/\//i.test(rawUrl) || rawUrl.startsWith("/") || rawUrl.startsWith("#")
      ? rawUrl
      : `https://${rawUrl}`;
    return { href, isExternal: true };
  }
  return { href: "https://zalo.me/0916172524", isExternal: true };
}

window.toggleLampCord = function () {
  if (aiFaceInstance) {
    aiFaceInstance.triggerCordPull();
  }
};

function render3dQuestionMarkHtml(extraStyle = "") {
  const depthOffsets = [-8, -6, -4, -2, 0, 2, 4, 6, 8];
  const layersHtml = depthOffsets
    .map((z, idx) => {
      const isFront = idx === depthOffsets.length - 1;
      const isBack = idx === 0;
      const fill = isFront
        ? "url(#q3dFrontGrad)"
        : isBack
          ? "#1e1b4b"
          : idx < 4
            ? "#312e81"
            : "#4f46e5";
      const stroke = isFront ? "rgba(255,255,255,0.75)" : "rgba(129,140,248,0.28)";
      return `
        <svg class="q3d-layer ${isFront ? "q3d-front" : ""}" viewBox="0 0 120 150" aria-hidden="true"
             style="transform: translateZ(${z}px);">
          ${isFront ? `
          <defs>
            <linearGradient id="q3dFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="30%" stop-color="#67e8f9" />
              <stop offset="68%" stop-color="#818cf8" />
              <stop offset="100%" stop-color="#f472b6" />
            </linearGradient>
          </defs>` : ""}
          <path d="M36 52 C36 27 52 16 66 16 C83 16 95 27 95 43 C95 57 85 65 74 73 C66 79 65 84 65 94 L50 94 C50 79 54 71 65 63 C74 56 79 51 79 43 C79 34 73 29 65 29 C56 29 51 35 51 45 L36 52 Z"
                fill="${fill}" stroke="${stroke}" stroke-width="${isFront ? 2 : 1}" stroke-linejoin="round" />
          <circle cx="57.5" cy="119" r="11" fill="${fill}" stroke="${stroke}" stroke-width="${isFront ? 2 : 1}" />
        </svg>
      `;
    })
    .join("");

  return `
    <div class="thumb-3d-question-box" ${extraStyle ? `style="${extraStyle}"` : ""} title="Khóa học thiết kế giáo án theo yêu cầu riêng">
      <div class="question-ambient-glow"></div>
      <div class="question-halo-ring"></div>
      <div class="question-sparkle q-sp-1"></div>
      <div class="question-sparkle q-sp-2"></div>
      <div class="question-sparkle q-sp-3"></div>
      <div class="question-mark-3d-wrap">
        <div class="q3d-extrude-stack">
          ${layersHtml}
        </div>
      </div>
    </div>
  `;
}

function renderInteractiveFaceCard() {
  const joinLink = getJoinClassLinkConfig();
  return `
    <article class="category-card ai-face-card" id="aiInteractiveFaceCard">
      <div class="category-thumb ai-face-thumb" id="aiFaceThumbArea">
        <canvas id="aiFaceCanvas" class="ai-face-canvas"></canvas>
      </div>
      <div class="category-body ai-face-body">
        <span class="price-value" id="aiFaceStatusText" style="display:none;"></span>
        <div class="category-footer" style="padding-top: 0; border-top: none; display:flex; gap:10px; align-items:center; width:100%;">
          <button type="button" id="pullCordBtn" onclick="toggleLampCord()" class="btn btn-outline" style="padding:9px 14px; font-size:0.84rem; flex:1; text-align:center; justify-content:center; white-space:nowrap; cursor:pointer;">
            💡 Giật Dây
          </button>
          <a href="${joinLink.href}" ${joinLink.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} id="joinClassBtn" class="btn btn-primary" style="padding:9px 14px; font-size:0.84rem; text-decoration:none; flex:1; text-align:center; justify-content:center; white-space:nowrap;">
            💻 Lớp Học Online →
          </a>
        </div>
      </div>
    </article>
  `;
}

// Render Các Ô Khóa Học (Khung thẻ chuẩn thiết kế & màu sắc Kỹ Năng Số)
function renderCategoryCards() {
  const courseCardsHtml = SITE_DATA.categories
    .map((cat) => {
      const isCustomCat = cat.id === "theo-yeu-cau";
      const displayPrice =
        currentPricingMode === "online" ? cat.priceOnline : cat.priceOffline;
      const modeText =
        currentPricingMode === "online"
          ? "HỌC ONLINE (ZOOM/MEET)"
          : "HỌC OFFLINE (TẬN NƠI)";
      const subItems = cat.highlights
        .map(
          (h) => `
        <div class="subcourse-item">
          <svg class="check-svg" width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="20" height="20" rx="4" fill="#10b981"/>
            <path d="M5 10.5L8.5 14L15 6.5" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>${h}</span>
        </div>
      `
        )
        .join("");

      const thumbContent = isCustomCat
        ? render3dQuestionMarkHtml()
        : `
          <img src="${cat.thumbnail}" alt="${cat.title}" loading="lazy" />
          ${cat.badge ? `<span class="category-tag">${cat.icon} ${cat.badge}</span>` : ""}
          ${cat.sessionsCount ? `<span class="category-count-badge">${cat.sessionsCount}</span>` : ""}
        `;

      const footerContent = isCustomCat
        ? `
          <div class="category-footer" style="justify-content: flex-end;">
            <button class="btn btn-cat-action" onclick="navigateTo('${cat.id}')" aria-label="Xem thêm ${cat.title}">
              XEM THÊM →
            </button>
          </div>
        `
        : `
          <div class="category-footer">
            <div class="price-col">
              <span class="price-label">${modeText}</span>
              <span class="price-value">${formatVND(displayPrice)}</span>
            </div>
            <button class="btn btn-cat-action" onclick="navigateTo('${cat.id}')" aria-label="Xem thêm ${cat.title}">
              XEM THÊM →
            </button>
          </div>
        `;

      return `
        <article class="category-card">
          <div class="category-thumb" onclick="navigateTo('${cat.id}')" style="cursor:pointer;" title="Xem chi tiết ${cat.title}">
            ${thumbContent}
          </div>
          <div class="category-body">
            <h3 class="category-title" onclick="navigateTo('${cat.id}')">${cat.title}</h3>
            <div class="category-subcourses">
              ${subItems}
            </div>
            ${footerContent}
          </div>
        </article>
      `;
    })
    .join("");

  return courseCardsHtml;
}

// Cuộn mượt đến mục Khóa Học Theo Yêu Cầu
window.scrollToCourses = function () {
  if (currentTab !== "home") {
    navigateTo("home", false);
    setTimeout(() => {
      const sec = document.getElementById("coursesSection");
      if (sec) {
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  } else {
    const sec = document.getElementById("coursesSection");
    if (sec) {
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === "courses");
  });
};

// Lớp điều khiển Bóng Đèn Bàn Tương Tác (Nhìn theo con trỏ + Dây giật sáng/tối + Khớp di chuyển được)
class InteractiveLampTracker {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.transparentBg = options.transparentBg !== undefined ? Boolean(options.transparentBg) : true;
    this.shiftLeftForDock = Boolean(options.shiftLeftForDock);
    this.statusEl = document.getElementById(options.statusId || "aiFaceStatusText");
    this.hintEl = document.getElementById("aiFaceDragHint");

    this.width = options.defaultWidth || 320;
    this.height = options.defaultHeight || 310;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Đồng bộ với nền web: mới vào web nền trắng -> đèn tắt, khi kéo dây sang nền tối -> đèn sáng
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    this.isLightOn = currentTheme === "dark";
    this.lightIntensity = this.isLightOn ? 1.0 : 0.0;

    // Vật lý dây giật sáng tối
    this.cordPullY = 0;
    this.cordVelY = 0;
    this.cordAngle = 0;
    this.cordVelAngle = 0;
    this.isPullingCord = false;
    this.isHoveringCord = false;
    this.cordHitBox = null;

    // Khớp đèn có thể di chuyển (base, elbow, head)
    this.baseOffsetX = 0;
    this.elbowOffsetX = 0;
    this.elbowOffsetY = 0;
    this.headOffsetX = 0;
    this.headOffsetY = 0;
    this.activeJoint = null; // "base" | "elbow" | "head" | null
    this.hoveredJoint = null;
    this.jointDragOrigin = { x: 0, y: 0, startOffX: 0, startOffY: 0 };
    this.jointHitBoxes = [];

    // Vật lý nhún nhẹ đầu đèn khi bấm / giật dây
    this.headBounce = 0;
    this.headBounceVel = 0;
    this.dragTiltX = 0;
    this.dragTiltY = 0;
    this.isDraggingLamp = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.currentDragX = 0;
    this.currentDragY = 0;
    this.dragMoved = false;

    // Nhìn theo con trỏ chuột
    this.targetGazeX = 0;
    this.targetGazeY = 0;
    this.gazeX = 0;
    this.gazeY = 0;
    this.lastMouseMoveTime = Date.now();

    // Tự động nhìn ngó tự nhiên khi chuột đứng yên
    this.idleTargetX = 0;
    this.idleTargetY = 0;
    this.nextIdleShift = 0;

    // Chớp mắt tự nhiên
    this.blinkProgress = 0;
    this.isBlinking = false;
    this.nextBlinkTime = Date.now() + 2600;
    this.blinkStartTime = 0;

    // Cảm xúc nhân vật bóng đèn
    this.currentEmotion = "normal";
    this.blushUntil = 0;

    this.statusTimer = null;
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

    this.init();
  }

  init() {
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

  unbindEvents() {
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

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.statusTimer) {
      clearTimeout(this.statusTimer);
      this.statusTimer = null;
    }
    this.unbindEvents();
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

  getCanvasCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  isPointOnCord(clientX, clientY) {
    if (!this.cordHitBox) return false;
    const { x, y } = this.getCanvasCoords(clientX, clientY);
    const b = this.cordHitBox;
    return x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY;
  }

  findHitJoint(clientX, clientY) {
    const { x, y } = this.getCanvasCoords(clientX, clientY);
    for (let i = this.jointHitBoxes.length - 1; i >= 0; i--) {
      const j = this.jointHitBoxes[i];
      if (Math.hypot(x - j.x, y - j.y) <= j.r) {
        return j.name;
      }
    }
    return null;
  }

  onWindowMouseMove(e) {
    if (this.isPullingCord || this.isDraggingLamp || this.activeJoint) return;
    this.lastMouseMoveTime = Date.now();
    const rect = this.canvas.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    this.targetGazeX = Math.max(-1, Math.min(1, (e.clientX - centerX) / 260));
    this.targetGazeY = Math.max(-1, Math.min(1, (e.clientY - centerY) / 190));
  }

  onCanvasMouseMove(e) {
    if (this.isPullingCord || this.isDraggingLamp || this.activeJoint) return;
    const hitJoint = this.findHitJoint(e.clientX, e.clientY);
    const overCord = !hitJoint && this.isPointOnCord(e.clientX, e.clientY);
    this.hoveredJoint = hitJoint;
    this.isHoveringCord = overCord;
    if (hitJoint) {
      this.canvas.style.cursor = "grab";
    } else if (overCord) {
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
    if (!this.isPullingCord && !this.isDraggingLamp && !this.activeJoint) return;
    this.moveInteraction(e.clientX, e.clientY);
  }

  onWindowMouseUp() {
    if (!this.isPullingCord && !this.isDraggingLamp && !this.activeJoint) return;
    this.endInteraction();
  }

  onTouchStart(e) {
    if (e.touches.length > 0) {
      e.preventDefault();
      const touch = e.touches[0];
      this.startInteraction(touch.clientX, touch.clientY);
    }
  }

  onTouchMove(e) {
    if (!this.isPullingCord && !this.isDraggingLamp && !this.activeJoint) return;
    if (e.touches.length > 0) {
      e.preventDefault();
      const touch = e.touches[0];
      this.moveInteraction(touch.clientX, touch.clientY);
    }
  }

  onTouchEnd() {
    if (!this.isPullingCord && !this.isDraggingLamp && !this.activeJoint) return;
    this.endInteraction();
  }

  startInteraction(clientX, clientY) {
    this.dragStartX = clientX;
    this.dragStartY = clientY;
    this.currentDragX = clientX;
    this.currentDragY = clientY;
    this.dragMoved = false;

    if (this.hintEl) {
      this.hintEl.style.opacity = "0";
    }

    const hitJoint = this.findHitJoint(clientX, clientY);
    if (hitJoint) {
      this.activeJoint = hitJoint;
      this.hoveredJoint = hitJoint;
      if (hitJoint === "base") {
        this.jointDragOrigin = { x: clientX, y: clientY, startOffX: this.baseOffsetX, startOffY: 0 };
      } else if (hitJoint === "elbow") {
        this.jointDragOrigin = { x: clientX, y: clientY, startOffX: this.elbowOffsetX, startOffY: this.elbowOffsetY };
      } else {
        this.jointDragOrigin = { x: clientX, y: clientY, startOffX: this.headOffsetX, startOffY: this.headOffsetY };
      }
      this.canvas.style.cursor = "grabbing";
    } else if (this.isPointOnCord(clientX, clientY)) {
      this.isPullingCord = true;
      this.canvas.style.cursor = "grabbing";
    } else {
      this.isDraggingLamp = true;
      this.canvas.classList.add("is-dragging");
      this.canvas.style.cursor = "grabbing";
    }
  }

  moveInteraction(clientX, clientY) {
    this.currentDragX = clientX;
    this.currentDragY = clientY;
    const dx = clientX - this.dragStartX;
    const dy = clientY - this.dragStartY;
    if (Math.hypot(dx, dy) > 4) {
      this.dragMoved = true;
    }

    if (this.activeJoint) {
      const s = Math.min(this.width / 340, this.height / 310);
      const jdx = (clientX - this.jointDragOrigin.x) / Math.max(0.5, s);
      const jdy = (clientY - this.jointDragOrigin.y) / Math.max(0.5, s);
      if (this.activeJoint === "base") {
        this.baseOffsetX = Math.max(-58, Math.min(58, this.jointDragOrigin.startOffX + jdx));
      } else if (this.activeJoint === "elbow") {
        this.elbowOffsetX = Math.max(-70, Math.min(70, this.jointDragOrigin.startOffX + jdx));
        this.elbowOffsetY = Math.max(-55, Math.min(55, this.jointDragOrigin.startOffY + jdy));
      } else if (this.activeJoint === "head") {
        this.headOffsetX = Math.max(-85, Math.min(85, this.jointDragOrigin.startOffX + jdx));
        this.headOffsetY = Math.max(-55, Math.min(70, this.jointDragOrigin.startOffY + jdy));
      }
      return;
    }

    if (this.isPullingCord) {
      const clampedDy = Math.max(0, Math.min(46, dy));
      this.cordPullY = clampedDy;
      this.cordAngle = Math.max(-0.22, Math.min(0.22, dx * 0.004));
    } else if (this.isDraggingLamp) {
      this.dragTiltX = Math.max(-1, Math.min(1, dx / 120));
      this.dragTiltY = Math.max(-1, Math.min(1, dy / 120));
      this.targetGazeX = this.dragTiltX;
      this.targetGazeY = this.dragTiltY;
    }
  }

  endInteraction() {
    if (this.activeJoint) {
      this.activeJoint = null;
      this.canvas.style.cursor = this.hoveredJoint ? "grab" : "default";
      return;
    }

    if (this.isPullingCord) {
      const pulledEnough = this.cordPullY >= 10 || !this.dragMoved;
      if (pulledEnough) {
        this.toggleLight();
      }
      this.cordVelY = -6.5;
      this.isPullingCord = false;
      this.canvas.style.cursor = this.isHoveringCord ? "pointer" : "default";
    }

    if (this.isDraggingLamp) {
      if (!this.dragMoved) {
        this.headBounceVel = 0.08;
        this.isBlinking = true;
        this.blinkStartTime = Date.now();
      }
      this.isDraggingLamp = false;
      this.dragTiltX = 0;
      this.dragTiltY = 0;
      this.canvas.classList.remove("is-dragging");
      this.canvas.style.cursor = this.isHoveringCord ? "pointer" : "default";
    }
  }

  triggerCordPull() {
    this.cordPullY = 26;
    this.cordVelY = -7.5;
    this.toggleLight();
  }

  toggleLight() {
    this.isLightOn = !this.isLightOn;
    this.headBounceVel = this.isLightOn ? -0.1 : 0.09;
    this.cordVelAngle += (Math.random() > 0.5 ? 1 : -1) * 0.05;
    if (typeof window.syncThemeWithLamp === "function") {
      window.syncThemeWithLamp(this.isLightOn);
    }
    this.setStatus(
      this.isLightOn ? "💡 Đèn đã bật (nền tối)!" : "☀️ Đèn đã tắt (nền sáng)!",
      2800
    );
    if (navigator.vibrate) {
      try { navigator.vibrate(25); } catch (_) {}
    }
  }

  setEmotion(emotion) {
    if (this.currentEmotion === emotion) {
      this.currentEmotion = "normal";
    } else {
      this.currentEmotion = emotion;
    }
    this.headBounceVel = -0.07;
  }

  setStatus(text, duration = 0) {
    if (!this.statusEl) return;
    if (this.statusTimer) {
      clearTimeout(this.statusTimer);
      this.statusTimer = null;
    }
    this.statusEl.textContent = text;
    if (duration > 0) {
      this.statusTimer = setTimeout(() => {
        if (this.statusEl) {
          this.statusEl.textContent = "";
        }
      }, duration);
    }
  }

  update() {
    const now = Date.now();

    // Nội suy độ sáng tối mượt mà
    const targetLight = this.isLightOn ? 1.0 : 0.0;
    this.lightIntensity += (targetLight - this.lightIntensity) * 0.14;

    // Khi chuột đứng yên -> tự động liếc nhìn tự nhiên
    if (now - this.lastMouseMoveTime > 2000 && !this.isPullingCord && !this.isDraggingLamp && !this.activeJoint) {
      if (now > this.nextIdleShift) {
        this.idleTargetX = (Math.random() - 0.5) * 1.15;
        this.idleTargetY = (Math.random() - 0.45) * 0.85;
        this.nextIdleShift = now + 1800 + Math.random() * 2400;
      }
      this.targetGazeX = this.idleTargetX;
      this.targetGazeY = this.idleTargetY;
    }

    // Nội suy hướng nhìn
    this.gazeX += (this.targetGazeX - this.gazeX) * 0.12;
    this.gazeY += (this.targetGazeY - this.gazeY) * 0.12;

    // Chớp mắt tự nhiên
    if (now > this.nextBlinkTime && !this.isBlinking) {
      this.isBlinking = true;
      this.blinkStartTime = now;
    }
    if (this.isBlinking) {
      const elapsed = now - this.blinkStartTime;
      const blinkDuration = 170;
      if (elapsed < blinkDuration) {
        this.blinkProgress = Math.sin((elapsed / blinkDuration) * Math.PI);
      } else {
        this.blinkProgress = 0;
        this.isBlinking = false;
        this.nextBlinkTime = now + 2800 + Math.random() * 3400;
      }
    }

    // Vật lý lò xo dây giật
    if (!this.isPullingCord) {
      const k = 0.22;
      const damp = 0.78;
      this.cordVelY = (this.cordVelY - k * this.cordPullY) * damp;
      this.cordPullY += this.cordVelY;
      if (Math.abs(this.cordPullY) < 0.08 && Math.abs(this.cordVelY) < 0.08) {
        this.cordPullY = 0;
        this.cordVelY = 0;
      }
    }

    // Đu đưa nhẹ của dây giật theo chuyển động đầu đèn
    const targetSwing = -this.gazeX * 0.08;
    this.cordVelAngle = (this.cordVelAngle + (targetSwing - this.cordAngle) * 0.12) * 0.86;
    this.cordAngle += this.cordVelAngle;

    // Nhún nhẹ đầu đèn
    this.headBounceVel = (this.headBounceVel - this.headBounce * 0.2) * 0.8;
    this.headBounce += this.headBounceVel;
  }

  drawBulbEyes(ctx, bulbX, bulbY, bulbR) {
    const px = this.gazeX * (bulbR * 0.24);
    const py = this.gazeY * (bulbR * 0.18);
    const eyeSpacing = bulbR * 0.42;
    const eyeY = bulbY - bulbR * 0.04 + py;
    const eyeStroke = this.lightIntensity > 0.35 ? "#1e1b2e" : "#cbd5e1";

    [-1, 1].forEach((dir) => {
      const eyeX = bulbX + dir * eyeSpacing + px;
      if (this.blinkProgress > 0.65) {
        ctx.beginPath();
        ctx.moveTo(eyeX - bulbR * 0.16, eyeY);
        ctx.lineTo(eyeX + bulbR * 0.16, eyeY);
        ctx.lineWidth = Math.max(1.6, bulbR * 0.11);
        ctx.strokeStyle = eyeStroke;
        ctx.lineCap = "round";
        ctx.stroke();
      } else {
        const er = bulbR * 0.19;
        const eh = er * (1 - this.blinkProgress * 0.9);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.ellipse(eyeX, eyeY, er, eh, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(30, 27, 46, 0.35)";
        ctx.stroke();

        const pupilOffsetX = this.gazeX * (er * 0.42);
        const pupilOffsetY = this.gazeY * (er * 0.42);
        ctx.fillStyle = "#18181b";
        ctx.beginPath();
        ctx.arc(eyeX + pupilOffsetX, eyeY + pupilOffsetY, er * 0.56, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(eyeX + pupilOffsetX - er * 0.18, eyeY + pupilOffsetY - er * 0.2, er * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  draw() {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.scale(this.dpr, this.dpr);

    const w = this.width;
    const h = this.height;
    const li = this.lightIntensity;

    // Tỷ lệ và vị trí trung tâm đèn (trong suốt, hòa vào nền web, không bị che/cắt mép)
    const s = Math.min(w / 380, h / 320);
    const centerX = w * 0.52;
    const baseY = h * 0.87;

    // Tọa độ các khớp (kết hợp vị trí kéo của người dùng)
    const baseJointX = centerX + (52 + this.baseOffsetX) * s;
    const baseJointY = baseY - 10 * s;
    const elbowX = baseJointX + (26 + this.elbowOffsetX) * s;
    const elbowY = baseY - (118 - this.elbowOffsetY) * s;
    const headPivotX = elbowX + (-52 + this.headOffsetX) * s + this.gazeX * 10 * s;
    const headPivotY = elbowY + (-78 + this.headOffsetY) * s + this.gazeY * 6 * s;
    const headCenterX = headPivotX - 32 * s;
    const headCenterY = headPivotY + 4 * s;
    const headTilt = this.gazeX * 0.32 + this.gazeY * 0.12 + this.headBounce;

    // 1. BÓNG ĐỔ & VÙNG SÁNG TRÊN SÀN (Đồng bộ theo hướng chiếu từ đầu đèn xuống sàn)
    const floorCenterX = centerX + (34 + this.baseOffsetX) * s;
    const floorShadowGrad = ctx.createRadialGradient(
      floorCenterX - 10 * s, baseY + 4 * s, 6 * s,
      floorCenterX - 10 * s, baseY + 4 * s, 96 * s
    );
    floorShadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.45)");
    floorShadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = floorShadowGrad;
    ctx.beginPath();
    ctx.ellipse(floorCenterX - 10 * s, baseY + 4 * s, 96 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
    const dropY = Math.max(40 * s, baseY - headCenterY);
    if (li > 0.01) {
      const poolX = headCenterX - dropY * Math.tan(headTilt);
      const poolRx = 104 * s;
      const poolRy = 18 * s;
      ctx.save();
      ctx.translate(poolX, baseY);
      ctx.scale(1, poolRy / poolRx);
      const poolGrad = ctx.createRadialGradient(0, 0, 4 * s, 0, 0, poolRx);
      if (isLightTheme) {
        poolGrad.addColorStop(0, `rgba(245, 158, 11, ${0.58 * li})`);
        poolGrad.addColorStop(0.4, `rgba(251, 191, 36, ${0.36 * li})`);
        poolGrad.addColorStop(0.75, `rgba(253, 224, 71, ${0.18 * li})`);
        poolGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
      } else {
        poolGrad.addColorStop(0, `rgba(254, 240, 138, ${0.42 * li})`);
        poolGrad.addColorStop(0.45, `rgba(253, 224, 71, ${0.22 * li})`);
        poolGrad.addColorStop(0.8, `rgba(250, 204, 21, ${0.08 * li})`);
        poolGrad.addColorStop(1, "rgba(250, 204, 21, 0)");
      }
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.arc(0, 0, poolRx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. CHÂN ĐẾ ĐÈN
    const baseGrad = ctx.createLinearGradient(floorCenterX - 56 * s, baseY - 8 * s, floorCenterX + 56 * s, baseY + 10 * s);
    baseGrad.addColorStop(0, "#2b3040");
    baseGrad.addColorStop(0.5, "#191c26");
    baseGrad.addColorStop(1, "#0e1017");
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.ellipse(floorCenterX, baseY, 56 * s, 11 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // 3. THÂN ĐÈN (2 THANH KHỚP)
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(baseJointX, baseJointY);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(headPivotX, headPivotY);
    ctx.strokeStyle = "#181b24";
    ctx.lineWidth = 9 * s;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(baseJointX - 1.5 * s, baseJointY);
    ctx.lineTo(elbowX - 1.5 * s, elbowY);
    ctx.lineTo(headPivotX - 1.5 * s, headPivotY);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 2 * s;
    ctx.stroke();

    // Hàm vẽ khớp vàng (có highlight khi hover/kéo)
    const drawGoldJoint = (jx, jy, r, withDash = false, isHighlighted = false) => {
      if (withDash || isHighlighted) {
        ctx.save();
        ctx.setLineDash(isHighlighted ? [] : [2.5 * s, 3.5 * s]);
        ctx.beginPath();
        ctx.arc(jx, jy, r + (isHighlighted ? 7 * s : 5.5 * s), 0, Math.PI * 2);
        ctx.strokeStyle = isHighlighted ? "rgba(254, 240, 138, 0.85)" : "rgba(253, 224, 71, 0.45)";
        ctx.lineWidth = (isHighlighted ? 2 : 1.2) * s;
        ctx.stroke();
        ctx.restore();
      }
      const jg = ctx.createRadialGradient(jx - r * 0.3, jy - r * 0.3, 1, jx, jy, r);
      jg.addColorStop(0, "#fef08a");
      jg.addColorStop(0.55, "#f59e0b");
      jg.addColorStop(1, "#92400e");
      ctx.fillStyle = jg;
      ctx.beginPath();
      ctx.arc(jx, jy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#14161f";
      ctx.beginPath();
      ctx.arc(jx, jy, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
    };

    // 4. ĐẦU ĐÈN + CHỤP ĐÈN + BÓNG ĐÈN (XOAY NHÌN THEO CON TRỎ)
    ctx.save();
    ctx.translate(headCenterX, headCenterY);
    ctx.rotate(headTilt);

    const shadeRx = 54 * s;
    const shadeRy = 44 * s;
    const bulbY = 14 * s;
    const bulbR = 16 * s;

    // Chùm ánh sáng hình nón tỏa xuống khớp với vùng sáng tròn dưới chân đèn
    if (li > 0.01) {
      const coneLen = Math.min(260 * s, dropY / Math.max(0.5, Math.cos(headTilt)) + 6 * s);
      const coneGrad = ctx.createLinearGradient(0, bulbY, 0, coneLen);
      if (isLightTheme) {
        coneGrad.addColorStop(0, `rgba(245, 158, 11, ${0.48 * li})`);
        coneGrad.addColorStop(0.45, `rgba(251, 191, 36, ${0.28 * li})`);
        coneGrad.addColorStop(0.8, `rgba(253, 224, 71, ${0.12 * li})`);
        coneGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
      } else {
        coneGrad.addColorStop(0, `rgba(254, 240, 138, ${0.36 * li})`);
        coneGrad.addColorStop(0.5, `rgba(253, 224, 71, ${0.16 * li})`);
        coneGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
      }
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(-shadeRx * 0.85, 16 * s);
      ctx.lineTo(shadeRx * 0.85, 16 * s);
      ctx.lineTo(shadeRx * 1.9, coneLen);
      ctx.lineTo(-shadeRx * 1.9, coneLen);
      ctx.closePath();
      ctx.fill();

      const haloGrad = ctx.createRadialGradient(0, bulbY, bulbR * 0.3, 0, bulbY, bulbR * 3.1);
      if (isLightTheme) {
        haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * li})`);
        haloGrad.addColorStop(0.35, `rgba(253, 224, 71, ${0.72 * li})`);
        haloGrad.addColorStop(0.7, `rgba(245, 158, 11, ${0.35 * li})`);
        haloGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
      } else {
        haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * li})`);
        haloGrad.addColorStop(0.35, `rgba(254, 240, 138, ${0.55 * li})`);
        haloGrad.addColorStop(0.7, `rgba(250, 204, 21, ${0.2 * li})`);
        haloGrad.addColorStop(1, "rgba(250, 204, 21, 0)");
      }
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(0, bulbY, bulbR * 3.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mặt trong chụp đèn
    ctx.fillStyle = li > 0.2 ? "#26231d" : "#11131a";
    ctx.beginPath();
    ctx.ellipse(0, 14 * s, shadeRx * 0.96, 15 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bóng đèn tròn ở giữa
    const bulbGrad = ctx.createRadialGradient(-bulbR * 0.25, bulbY - bulbR * 0.25, 1, 0, bulbY, bulbR);
    if (li > 0.05) {
      bulbGrad.addColorStop(0, "#ffffff");
      bulbGrad.addColorStop(0.65, `rgba(254, 249, 195, ${0.5 + 0.5 * li})`);
      bulbGrad.addColorStop(1, `rgba(250, 204, 21, ${0.35 + 0.65 * li})`);
    } else {
      bulbGrad.addColorStop(0, "#64748b");
      bulbGrad.addColorStop(0.7, "#475569");
      bulbGrad.addColorStop(1, "#334155");
    }
    ctx.fillStyle = bulbGrad;
    ctx.beginPath();
    ctx.arc(0, bulbY, bulbR, 0, Math.PI * 2);
    ctx.fill();

    // Đôi mắt trên bóng đèn nhìn theo con trỏ
    this.drawBulbEyes(ctx, 0, bulbY, bulbR);

    // Chụp đèn (Vỏ ngoài hình vòm)
    const shadeGrad = ctx.createLinearGradient(-shadeRx, -shadeRy, shadeRx, 18 * s);
    shadeGrad.addColorStop(0, "#2f3545");
    shadeGrad.addColorStop(0.45, "#1b1f2a");
    shadeGrad.addColorStop(1, "#0f1219");
    ctx.fillStyle = shadeGrad;
    ctx.beginPath();
    ctx.arc(0, 14 * s, shadeRx, Math.PI, 0, false);
    ctx.quadraticCurveTo(0, 2 * s, -shadeRx, 14 * s);
    ctx.closePath();
    ctx.fill();

    // Đường sáng phản chiếu trên chụp đèn
    ctx.beginPath();
    ctx.arc(0, 14 * s, shadeRx * 0.82, Math.PI * 1.15, Math.PI * 1.65, false);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 2.4 * s;
    ctx.lineCap = "round";
    ctx.stroke();

    // Viền vàng ở miệng chụp đèn
    ctx.beginPath();
    ctx.ellipse(0, 14 * s, shadeRx, 14 * s, 0, 0, Math.PI);
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 2.2 * s;
    ctx.stroke();

    // Ốc vàng trên chụp đèn (khớp đầu đèn)
    const headScrewLocalX = shadeRx * 0.56;
    const headScrewLocalY = -12 * s;
    drawGoldJoint(
      headScrewLocalX,
      headScrewLocalY,
      6.5 * s,
      false,
      this.hoveredJoint === "head" || this.activeJoint === "head"
    );

    ctx.restore();

    // Vẽ khớp chân đế & khớp khuỷu tay (sau khi vẽ thân để nổi bật)
    drawGoldJoint(baseJointX, baseJointY, 8.5 * s, false, this.hoveredJoint === "base" || this.activeJoint === "base");
    drawGoldJoint(elbowX, elbowY, 9.5 * s, true, this.hoveredJoint === "elbow" || this.activeJoint === "elbow");

    // Cập nhật vùng tương tác của 3 khớp (theo thứ tự ưu tiên)
    const headJointScreenX = headCenterX + headScrewLocalX * Math.cos(headTilt) - headScrewLocalY * Math.sin(headTilt);
    const headJointScreenY = headCenterY + headScrewLocalX * Math.sin(headTilt) + headScrewLocalY * Math.cos(headTilt);
    this.jointHitBoxes = [
      { name: "base", x: baseJointX, y: baseJointY, r: 18 * s },
      { name: "elbow", x: elbowX, y: elbowY, r: 20 * s },
      { name: "head", x: headJointScreenX, y: headJointScreenY, r: 20 * s }
    ];

    // 5. SỢI DÂY GIẬT SÁNG TỐI (CHỈ CÓ SỢI DÂY, KHÔNG CÓ NHÃN CHỮ)
    const anchorX = headCenterX - Math.sin(headTilt) * (bulbY + bulbR * 0.85);
    const anchorY = headCenterY + Math.cos(headTilt) * (bulbY + bulbR * 0.85);
    const cordLen = 68 * s + this.cordPullY;
    const weightX = anchorX + Math.sin(this.cordAngle) * cordLen;
    const weightY = anchorY + Math.cos(this.cordAngle) * cordLen;

    // Sợi dây
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.lineTo(weightX, weightY);
    ctx.strokeStyle = li > 0.2 ? "#fde047" : "#94a3b8";
    ctx.lineWidth = (this.isHoveringCord ? 2.4 : 1.8) * s;
    ctx.stroke();

    // Vòng gợn sóng quanh quả nặng
    ctx.beginPath();
    ctx.arc(weightX, weightY + 6 * s, 14 * s, 0, Math.PI * 2);
    ctx.strokeStyle = li > 0.2 ? "rgba(253, 224, 71, 0.22)" : "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Quả nặng giọt nước màu vàng
    const dropGrad = ctx.createRadialGradient(weightX - 2 * s, weightY + 3 * s, 1, weightX, weightY + 6 * s, 9 * s);
    dropGrad.addColorStop(0, "#fef08a");
    dropGrad.addColorStop(0.55, "#f59e0b");
    dropGrad.addColorStop(1, "#92400e");
    ctx.fillStyle = dropGrad;
    ctx.beginPath();
    ctx.ellipse(weightX, weightY + 6 * s, 5.5 * s, 8.5 * s, this.cordAngle, 0, Math.PI * 2);
    ctx.fill();

    // Vùng click/kéo cho sợi dây
    this.cordHitBox = {
      minX: Math.min(anchorX, weightX) - 18 * s,
      maxX: Math.max(anchorX, weightX) + 18 * s,
      minY: anchorY - 4,
      maxY: weightY + 24 * s
    };

    ctx.restore();
  }

  loop() {
    this.update();
    this.draw();
    this.rafId = requestAnimationFrame(this.loop);
  }
}

class AIFaceTracker extends InteractiveLampTracker {
  constructor(canvas) {
    super(canvas, {
      transparentBg: true,
      shiftLeftForDock: false,
      statusId: "aiFaceStatusText",
      defaultWidth: 320,
      defaultHeight: 310
    });
  }
}

class MochiSyllabusTracker extends InteractiveLampTracker {
  constructor(canvas) {
    super(canvas, {
      transparentBg: true,
      shiftLeftForDock: false,
      statusId: "mochiStatusText",
      defaultWidth: 380,
      defaultHeight: 330
    });
  }
}

// Khởi tạo Khuôn Mặt AI Tương Tác
function initInteractiveFace() {
  if (aiFaceInstance) {
    aiFaceInstance.destroy();
    aiFaceInstance = null;
  }
  const canvas = document.getElementById("aiFaceCanvas");
  if (!canvas) return;
  aiFaceInstance = new AIFaceTracker(canvas);
}

// View Mode for Course Sessions: "mochi" (Interactive Mochi Face Mascot & Speech Bubbles) or "list" (Traditional text list)
let currentSessionViewMode = "mochi";
let activeModalSession = null; // { catId, trackIdx, sessionIdx }
let mochiSyllabusInstance = null;

// Switch active track inside a category page
window.selectCategoryTrack = function (catId, trackIdx) {
  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.destroy();
    mochiSyllabusInstance = null;
  }
  activeTrackIdxMap[catId] = trackIdx;
  renderMainView();
};

// Switch session display mode: Mochi mascot or traditional list
window.setSessionViewMode = function (mode) {
  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.destroy();
    mochiSyllabusInstance = null;
  }
  currentSessionViewMode = mode;
  renderMainView();
};

// Open Session Detail Modal (Centered on Screen)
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

// Close Session Detail Modal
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

// Navigate to previous or next session inside modal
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

// Jump directly to specific session from navigation dots
window.jumpToModalSession = function (sessionIdx) {
  if (!activeModalSession) return;
  activeModalSession.sessionIdx = sessionIdx;
  updateSessionModalContent();
};

// Update Modal DOM Content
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
  const deleteBtn = document.getElementById("btnDeleteCurrentSession");

  if (badgeEl) badgeEl.innerHTML = `💬 ${s.num} / ${track.sessions.length} Buổi`;
  if (courseEl) courseEl.textContent = track.title;
  if (titleEl) titleEl.textContent = s.title;
  if (descEl) descEl.textContent = s.desc;

  // Reset form chỉnh sửa về trạng thái xem ban đầu
  cancelEditingCurrentSession();

  if (deleteBtn) {
    deleteBtn.style.display = track.sessions.length > 1 ? "inline-flex" : "none";
  }

  if (prevBtn) {
    prevBtn.disabled = activeModalSession.sessionIdx === 0;
  }
  if (nextBtn) {
    nextBtn.disabled = activeModalSession.sessionIdx === track.sessions.length - 1;
  }

  if (dotsEl) {
    dotsEl.innerHTML = track.sessions
      .map(
        (_, idx) => `
        <button class="modal-dot-pill ${idx === activeModalSession.sessionIdx ? "active" : ""}" 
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

// Chỉnh sửa trực tiếp nội dung buổi học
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
  if (actions) actions.style.display = "flex";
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
  showSyllabusToast(`💾 Đã lưu thay đổi cho ${s.num}!`);

  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.blushUntil = Date.now() + 3000;
  }
};

window.deleteCurrentSession = function () {
  if (!activeModalSession) return;
  const cat = SITE_DATA.categories.find((c) => c.id === activeModalSession.catId);
  if (!cat) return;
  const track = cat.tracks[activeModalSession.trackIdx];
  if (!track || track.sessions.length <= 1) {
    alert("Khóa học cần ít nhất 1 buổi học!");
    return;
  }

  if (!confirm(`Bạn có chắc muốn xóa ${track.sessions[activeModalSession.sessionIdx].num} không?`)) {
    return;
  }

  track.sessions.splice(activeModalSession.sessionIdx, 1);
  track.sessions.forEach((s, idx) => {
    s.num = `Buổi ${idx + 1}`;
  });
  track.duration = `${track.sessions.length} Buổi`;
  track.priceOnline = track.sessions.length * 350000;
  track.priceOffline = track.sessions.length * 450000;

  closeSessionModal();
  renderMainView();
  showSyllabusToast(`🗑️ Đã xóa buổi học. Lộ trình còn ${track.sessions.length} buổi.`);
};

// Modal Thêm Buổi Học Mới (+)
let activeAddSessionContext = null;

window.openAddSessionModal = function (catId, trackIdx) {
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const track = cat.tracks[trackIdx] || cat.tracks[0];
  if (!track) return;

  activeAddSessionContext = { catId, trackIdx };
  const badgeEl = document.getElementById("addSessionBadge");
  const nextNum = track.sessions.length + 1;
  if (badgeEl) badgeEl.textContent = `➕ Tạo Buổi Học Số ${nextNum}`;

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
  showSyllabusToast(`🎉 Đã tạo thành công ${nextNum}: "${title}"!`);

  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.blushUntil = Date.now() + 4000;
  }
};

// Gửi nội dung tự thiết kế để đăng ký khóa học
window.sendCustomSyllabusToReg = function (catId, trackIdx) {
  const cat = SITE_DATA.categories.find((c) => c.id === catId);
  if (!cat) return;
  const track = cat.tracks[trackIdx] || cat.tracks[0];
  if (!track) return;

  const sessionsText = track.sessions
    .map((s) => `• ${s.num}: ${s.title}\n  - Yêu cầu học: ${s.desc}`)
    .join("\n\n");

  const modeStr = currentPricingMode === "online" ? "Học Online (1 kèm 1 qua Zoom / Meet)" : "Học Trực Tiếp (Qua nhà / Công ty)";
  const priceVal = currentPricingMode === "online" ? track.priceOnline : track.priceOffline;

  const fullSyllabusMsg = `[ĐĂNG KÝ GIÁO ÁN TỰ THIẾT KẾ 1 KÈM 1]\n` +
    `Khóa học: ${cat.title} - ${track.title}\n` +
    `Tổng thời lượng: ${track.sessions.length} Buổi\n` +
    `Hình thức học: ${modeStr}\n` +
    `Học phí dự kiến: ${formatVND(priceVal)}\n\n` +
    `CHI TIẾT LỘ TRÌNH TỪNG BUỔI HỌC BẠN ĐÃ THIẾT KẾ:\n` +
    `${sessionsText}`;

  // 1. Ghi vào ô Ghi chú nhu cầu học
  const regNote = document.getElementById("regNote");
  if (regNote) {
    regNote.value = fullSyllabusMsg;
  }

  // 2. Tự động chọn Khóa học Quan Tâm
  document.querySelectorAll('input[name="regCourses"]').forEach((cb) => {
    if (cb.value.includes("yêu cầu") || cb.value.includes("Theo Yêu Cầu") || cb.value.includes("1 kèm 1")) {
      cb.checked = true;
    }
  });

  // 3. Cập nhật bảng tính học phí
  const calcSel = document.getElementById("calcCourseSelect");
  if (calcSel) {
    let opt = calcSel.querySelector('option[value="custom-personal"]');
    if (opt) {
      opt.setAttribute("data-sessions", track.sessions.length);
      opt.setAttribute("data-online", track.priceOnline);
      opt.setAttribute("data-offline", track.priceOffline);
      opt.textContent = `Khóa học Theo Yêu Cầu - Tự Thiết Kế (${track.sessions.length} Buổi)`;
      calcSel.value = "custom-personal";
    }
    updateFeeCalculator();
  }

  // 4. Cập nhật tiêu đề form đăng ký
  const regTitle = document.getElementById("regFormTitle");
  if (regTitle) {
    regTitle.innerHTML = `Đăng Ký Khóa Học Theo Yêu Cầu <span style="color:var(--primary); font-size:0.95rem;">(${track.sessions.length} Buổi Đã Thiết Kế)</span>`;
  }

  // 5. Cuộn mượt đến form đăng ký và nhấp nháy hiệu ứng
  const contactSec = document.getElementById("contactSection");
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: "smooth" });
    contactSec.classList.add("contact-section-glow");
    setTimeout(() => {
      contactSec.classList.remove("contact-section-glow");
    }, 2800);
  }

  showSyllabusToast(`🚀 Đã nạp ${track.sessions.length} buổi học vào Form Đăng Ký bên dưới!`);
};

// Toast notification helper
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
  }, 3500);
};

// Register course from inside session modal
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

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSessionModal();
    closeAddSessionModal();
  }
});

function initMochiCourseTracker() {
  if (mochiSyllabusInstance) {
    mochiSyllabusInstance.destroy();
    mochiSyllabusInstance = null;
  }
  const canvas = document.getElementById("mochiCourseCanvas");
  if (!canvas) return;
  mochiSyllabusInstance = new MochiSyllabusTracker(canvas);
}

// Render Interactive Bé Mochi Mascot & Floating Speech Bubbles
function renderInteractiveMochiSyllabus(cat, track, activeIdx) {
  const sessions = track.sessions || [];
  const total = sessions.length;
  const half = Math.ceil(total / 2);

  const leftSessions = sessions.slice(0, half);
  const rightSessions = sessions.slice(half);

  const formatBadgeNum = (num) => {
    let s = num || "";
    if (s.includes(",")) {
      const numbers = s.match(/\d+/g);
      if (numbers && numbers.length > 1) {
        return `Buổi ${numbers[0]}-${numbers[numbers.length - 1]}`;
      }
    }
    return s;
  };

  const leftBubblesHtml = leftSessions
    .map((s, idx) => {
      const realIdx = idx;
      const displayNum = formatBadgeNum(s.num);
      const delay = ((idx * 0.35) % 2.5).toFixed(1);
      return `
        <button class="mochi-speech-bubble bubble-left" 
                style="animation-delay: -${delay}s;" 
                onclick="openSessionModal('${cat.id}', ${activeIdx}, ${realIdx})"
                title="Xem chi tiết ${s.num}: ${s.title}"
                aria-label="Xem chi tiết ${s.num}: ${s.title}">
          <span class="bubble-icon">💬</span>
          <span class="bubble-text">${displayNum}</span>
        </button>
      `;
    })
    .join("");

  const rightBubblesHtml = rightSessions
    .map((s, idx) => {
      const realIdx = half + idx;
      const displayNum = formatBadgeNum(s.num);
      const delay = (((idx + half) * 0.4) % 2.5).toFixed(1);
      return `
        <button class="mochi-speech-bubble bubble-right" 
                style="animation-delay: -${delay}s;" 
                onclick="openSessionModal('${cat.id}', ${activeIdx}, ${realIdx})"
                title="Xem chi tiết ${s.num}: ${s.title}"
                aria-label="Xem chi tiết ${s.num}: ${s.title}">
          <span class="bubble-icon">💬</span>
          <span class="bubble-text">${displayNum}</span>
        </button>
      `;
    })
    .join("");

  const isCustomizable = cat.id === "theo-yeu-cau";
  const customBuilderBarHtml = isCustomizable
    ? `
      <div class="mochi-custom-builder-bar">
        <button type="button" class="builder-btn-add" onclick="openAddSessionModal('${cat.id}', ${activeIdx})">
          <span>➕</span> Tạo Buổi Học Mới (+)
        </button>
        <button type="button" class="builder-btn-submit" onclick="sendCustomSyllabusToReg('${cat.id}', ${activeIdx})">
          <span>🚀</span> Gửi Giáo Án Tự Thiết Kế Để Đăng Ký
        </button>
      </div>
    `
    : "";

  return `
    <div class="mochi-interactive-stage">
      <!-- Cột bóng nói chuyện bên trái -->
      <div class="mochi-bubbles-col mochi-bubbles-left">
        ${leftBubblesHtml}
      </div>

      <!-- Trung tâm: Đèn AI tương tác (Không khung nền, chỉ hiện nền của web) -->
      <div class="mochi-character-box">
        <canvas id="mochiCourseCanvas" class="mochi-canvas"></canvas>
      </div>

      <!-- Cột bóng nói chuyện bên phải -->
      <div class="mochi-bubbles-col mochi-bubbles-right">
        ${rightBubblesHtml}
      </div>
    </div>
    ${customBuilderBarHtml}
  `;
}

// Expand / Collapse all sessions in current track (for list mode)
window.toggleAllSessions = function (expand) {
  document.querySelectorAll(".session-item").forEach((el) => {
    el.classList.toggle("expanded", expand);
  });
};

// Render Department Page (Compact with Sub-Course Tabs & Interactive Mochi Syllabus)
function renderDepartmentPage(cat) {
  const activeIdx = activeTrackIdxMap[cat.id] || 0;
  const track = cat.tracks[activeIdx] || cat.tracks[0];

  const postersHtml = cat.id === "theo-yeu-cau"
    ? render3dQuestionMarkHtml("border-radius: var(--radius-xl); height: 195px; width: 100%; max-width: 320px; box-shadow: 0 14px 40px rgba(0,0,0,0.3); border: 1.5px solid rgba(99,102,241,0.35);")
    : cat.posters
        .map(
          (imgUrl) => `
        <div class="poster-thumb" onclick="openLightbox('${imgUrl}', '${cat.title}')">
          <img src="${imgUrl}" alt="${cat.title}" loading="lazy" />
        </div>
      `
        )
        .join("");

  const trackTabsHtml =
    cat.tracks.length > 1
      ? `
      <div class="track-selector-tabs">
        ${cat.tracks
          .map(
            (t, idx) => `
          <button class="track-tab-btn ${idx === activeIdx ? "active" : ""}" onclick="selectCategoryTrack('${cat.id}', ${idx})">
            ${t.tabLabel}
          </button>
        `
          )
          .join("")}
      </div>
    `
      : "";

  const heroBadgeText = cat.id === "theo-yeu-cau"
    ? `${cat.icon} 1 Kèm 1 Theo Yêu Cầu • Tự Thiết Kế Giáo Án`
    : `${cat.icon} ${cat.badge} • 1 Kèm 1 Theo Yêu Cầu`;

  const trackSubtitle = cat.id === "theo-yeu-cau"
    ? `📅 Giờ học linh hoạt 1 kèm 1 theo học viên • Tự do tạo số buổi học và viết nội dung bạn muốn học`
    : `⏱️ Thời lượng: <strong>${track.duration}</strong> • 📅 Giờ học linh hoạt theo học viên (Chạm vào từng buổi để xem chi tiết)`;

  const pricingCardsHtml = cat.id === "theo-yeu-cau"
    ? ""
    : `
      <div class="track-pricing-cards">
        <div class="pricing-Badge-box ${currentPricingMode === "online" ? "highlighted" : ""}">
          <div class="pricing-Badge-mode">🚀 HỌC ONLINE (${track.duration})</div>
          <div class="pricing-Badge-amount">${formatVND(track.priceOnline)}</div>
        </div>
        <div class="pricing-Badge-box ${currentPricingMode === "offline" ? "highlighted" : ""}">
          <div class="pricing-Badge-mode">🚀 HỌC OFFLINE (${track.duration})</div>
          <div class="pricing-Badge-amount">${formatVND(track.priceOffline)}</div>
        </div>
      </div>
    `;

  return `
    <section class="container" style="padding-top: 18px;">
      <div style="margin-bottom: 14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <button class="btn btn-outline" style="padding:7px 14px; font-size:0.82rem;" onclick="navigateTo('home')">
          ← Trang Chủ
        </button>
        <div class="mode-switcher-bar" style="margin:0;">
          <button class="mode-pill-btn ${currentPricingMode === "online" ? "active" : ""}" onclick="setPricingMode('online')">
            💻 Giá Online
          </button>
          <button class="mode-pill-btn ${currentPricingMode === "offline" ? "active" : ""}" onclick="setPricingMode('offline')">
            🏠 Giá Offline
          </button>
        </div>
      </div>

      <div class="department-hero">
        <div>
          <span class="hero-pill">${heroBadgeText}</span>
          <h1 class="hero-title" style="font-size: clamp(1.4rem, 2.8vw, 2.1rem);">${cat.title}</h1>
          <p class="hero-desc">${cat.shortDesc}</p>
          <div class="hero-cta-group">
            <button class="btn btn-primary" onclick="${cat.id === 'theo-yeu-cau' ? `sendCustomSyllabusToReg('${cat.id}', ${activeIdx})` : `prefillCourseAndScroll('${track.title}')`}">
              ✍️ Đăng Ký Học Ngay
            </button>
            <a class="btn btn-hot" href="https://zalo.me/0916172524" target="_blank" rel="noopener">
              💬 Zalo: 0916172524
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
            <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:4px;">
              ${trackSubtitle}
            </div>
          </div>

          ${pricingCardsHtml}
        </div>

        <!-- Interactive Mochi Header -->
        <div class="mochi-syllabus-header-bar">
          <div class="mochi-hint-pill">
            <span class="mochi-hint-sparkle">💬</span> Chạm bóng nói để xem chi tiết buổi học
          </div>
        </div>

        ${renderInteractiveMochiSyllabus(cat, track, activeIdx)}
      </div>
    </section>
  `;
}

// Render Main View
function renderMainView() {
  const appRoot = document.getElementById("appViewRoot");
  if (!appRoot) return;

  const matchedCat = SITE_DATA.categories.find((c) => c.id === currentTab);
  if (matchedCat) {
    appRoot.innerHTML = renderDepartmentPage(matchedCat);
    setTimeout(() => {
      initMochiCourseTracker();
    }, 20);
    return;
  }

  // Home View (Concise, Mobile-First & Intuitive)
  appRoot.innerHTML = `
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="hero-pill">
              <span class="pulse-dot"></span>
              <span>Học 1 Kèm 1 Hoặc Nhóm • Linh Hoạt Mọi Thiết Bị</span>
            </div>
            <h1 class="hero-title">
              Khóa Học <span class="text-gradient">Ứng Dụng AI</span>
            </h1>
            <p class="hero-desc">
              Chuyên đào tạo 1 kèm 1 & dạy nhóm: <strong>Khóa học tạo web với AI</strong>, <strong>Khóa học ứng dụng AI</strong>, <strong>Khóa học Trí tuệ nhân tạo theo yêu cầu</strong>, <strong>Khóa học Photoshop theo yêu cầu</strong>, <strong>Khóa học Illustrator theo yêu cầu</strong> & <strong>Khóa học Edit Video theo yêu cầu</strong>.
            </p>

            <div class="learning-modes-grid">
              <div class="mode-card">
                <div class="mode-card-header">
                  <div class="mode-title">👉 Học Trực Tiếp</div>
                </div>
                <div class="mode-text">Giáo viên qua nhà dạy hoặc dạy tại Công ty.</div>
              </div>
              <div class="mode-card">
                <div class="mode-card-header">
                  <div class="mode-title">👉 Học Online</div>
                </div>
                <div class="mode-text">Học trực tiếp với Giáo viên qua Google Meet / Zoom.</div>
              </div>
            </div>

            <div class="hero-cta-group">
              <a href="#coursesSection" class="btn btn-primary" onclick="scrollToCourses(); return false;">
                🔥 Xem Khóa Học Theo Yêu Cầu
              </a>
              <a href="https://zalo.me/0916172524" target="_blank" rel="noopener" class="btn btn-hot">
                💬 Zalo: 0916172524
              </a>
            </div>
          </div>

          <div id="heroFaceWrapper">
            ${renderInteractiveFaceCard()}
          </div>
        </div>
      </div>
    </section>

    <section id="coursesSection" class="container courses-section-wrapper">
      <div class="section-header">
        <span class="section-badge">🎯 Đào Tạo 1 Kèm 1 & Nhóm</span>
        <h2 class="section-title">KHÓA HỌC THEO YÊU CẦU</h2>
        <p class="section-subtitle">
          Chọn hình thức học để tra cứu học phí và xem chi tiết giáo trình đào tạo thực chiến:
        </p>
      </div>

      <div class="mode-switcher-bar">
        <button class="mode-pill-btn ${currentPricingMode === "online" ? "active" : ""}" data-mode-btn="online" onclick="setPricingMode('online')">
          💻 Học Online (Zoom / Meet)
        </button>
        <button class="mode-pill-btn ${currentPricingMode === "offline" ? "active" : ""}" data-mode-btn="offline" onclick="setPricingMode('offline')">
          🏠 Học Trực Tiếp (Qua nhà / Công ty)
        </button>
      </div>

      <div class="categories-grid">
        ${renderCategoryCards()}
      </div>
    </section>
  `;

  // Khởi tạo khuôn mặt AI tương tác khi ở trang chủ
  setTimeout(() => {
    initInteractiveFace();
  }, 10);
}

// Fee Calculator Update
window.updateFeeCalculator = function () {
  const courseSel = document.getElementById("calcCourseSelect");
  const modeSel = document.getElementById("calcModeSelect");
  const totalEl = document.getElementById("calcTotalAmount");
  const breakdownEl = document.getElementById("calcBreakdownText");
  if (!courseSel || !modeSel || !totalEl || !breakdownEl) return;

  const courseVal = courseSel.value;
  const modeVal = modeSel.value;

  // Nếu chưa chọn khóa học hoặc chưa chọn hình thức học -> không hiện gì
  if (!courseVal || !modeVal) {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
    return;
  }

  const opt = courseSel.options[courseSel.selectedIndex];
  if (!opt) {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
    return;
  }

  const sessions = parseInt(opt.getAttribute("data-sessions") || "8", 10);
  const onlinePrice = parseInt(opt.getAttribute("data-online") || "0", 10);
  const offlinePrice = parseInt(opt.getAttribute("data-offline") || "0", 10);
  const price = modeVal === "online" ? onlinePrice : offlinePrice;

  if (price > 0 && sessions > 0) {
    totalEl.textContent = formatVND(price);
    breakdownEl.textContent = `Trọn khóa ${sessions} buổi (${formatVND(Math.round(price / sessions))}/buổi)`;
  } else if (price === 0) {
    totalEl.textContent = "Liên hệ học phí";
    breakdownEl.textContent = "Giáo trình tùy chỉnh linh hoạt";
  } else {
    totalEl.textContent = "";
    breakdownEl.textContent = "";
  }
};

window.prefillCourseAndScroll = function (courseName) {
  const noteEl = document.getElementById("regNote");
  if (noteEl) {
    noteEl.value = `Tư vấn khóa học: ${courseName}`;
  }
  // Tích chọn checkbox tương ứng nếu có
  if (courseName) {
    const norm = courseName.toLowerCase();
    document.querySelectorAll('input[name="regCourses"]').forEach((cb) => {
      const val = cb.value.toLowerCase();
      if (norm.includes(val) || val.includes(norm) || (norm.includes("trí tuệ nhân tạo") && val.includes("trí tuệ nhân tạo"))) {
        cb.checked = true;
      }
    });
  }
  const contactSec = document.getElementById("contactSection");
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: "smooth" });
  }
};

// Lightbox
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

// Registration Form -> Gửi nội dung đăng ký về email: hocviendohoa2@gmail.com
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
      checkedCourses.length > 0
        ? checkedCourses.join(", ")
        : "Khóa học ứng dụng AI";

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
      submitBtn.textContent = "⏳ Đang gửi thông tin về hocviendohoa2@gmail.com...";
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
      if (response.ok) {
        sentViaApi = true;
      }
    } catch (err) {
      sentViaApi = false;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "🚀 Gửi Đăng Ký (Submit)";
    }

    if (feedbackBox) {
      feedbackBox.style.display = "block";
      feedbackBox.innerHTML = `
        <div style="font-weight:800; color:var(--emerald); margin-bottom:6px;">
          🎉 ${
            sentViaApi
              ? `Đã gửi thông tin đăng ký của ${name} về email ${targetEmail}!`
              : `Đã tạo phiếu đăng ký của ${name} gửi tới ${targetEmail}!`
          }
        </div>
        <div style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:10px;">
          • Khóa học: <strong>${coursesStr}</strong> (${mode})
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="${mailtoUrl}" class="btn btn-primary" style="padding:7px 13px; font-size:0.8rem;">
            📧 Gửi trực tiếp bằng ứng dụng Mail (${targetEmail})
          </a>
          <a href="https://zalo.me/0916172524" target="_blank" rel="noopener" class="btn btn-outline" style="padding:7px 13px; font-size:0.8rem;">
            💬 Nhắn Zalo (0916172524)
          </a>
        </div>
      `;
    }

    // Tự động lưu đơn đăng ký vào hệ thống quản trị nội bộ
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

window.syncThemeWithLamp = function (isLightOn) {
  const html = document.documentElement;
  const lightOn = typeof isLightOn === "string" ? isLightOn === "dark" : Boolean(isLightOn);
  const next = lightOn ? "dark" : "light";
  html.setAttribute("data-theme", next);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = lightOn ? "🌙" : "☀️";
  }
  try {
    localStorage.setItem("preferred-theme", next);
  } catch (_) {}
  [aiFaceInstance, mochiSyllabusInstance].forEach((inst) => {
    if (inst && inst.isLightOn !== lightOn) {
      inst.isLightOn = lightOn;
      inst.headBounceVel = lightOn ? -0.1 : 0.09;
    }
  });
};

function initThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  if (!btn) return;
  const html = document.documentElement;

  // Mặc định mới vào web là nền trắng (light) và đèn tắt; kéo dây sang nền tối (dark) thì đèn sáng
  const saved = localStorage.getItem("preferred-theme");
  const initialTheme = saved ? saved : "light";
  window.syncThemeWithLamp(initialTheme === "dark");

  btn.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    window.syncThemeWithLamp(next === "dark");
  });
}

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
  badgeTitle: "📬 Đăng Ký Nhận Giáo Án",
  formTitle: "Đăng Ký Khóa Học Ứng Dụng AI",
  calcBadgeTitle: "🧮 Tính Học Phí & Liên Hệ",
  calcTitle: "Tra Cứu Học Phí Khóa Học",
  submitBtnText: "🚀 Gửi Đăng Ký Về Mail (Submit)",
  interestCourses: [
    { id: "custom", name: "Theo Yêu Cầu", icon: "🎯", value: "Khóa học Theo yêu cầu riêng (1 kèm 1)", checked: false },
    { id: "ps", name: "Photoshop", icon: "🎨", value: "Khóa học Photoshop theo yêu cầu", checked: true },
    { id: "ill", name: "Illustrator", icon: "✒️", value: "Khóa học Illustrator theo yêu cầu", checked: false },
    { id: "ai", name: "Trí Tuệ Nhân Tạo (AI)", icon: "🤖", value: "Khóa học Trí tuệ nhân tạo theo yêu cầu", checked: false },
    { id: "video", name: "Edit Video", icon: "🎬", value: "Khóa học Edit Video theo yêu cầu", checked: false },
    { id: "web", name: "Tạo Web", icon: "🌐", value: "Khóa học ứng dụng AI - Tạo Web với AI", checked: false },
    { id: "free", name: "Khóa Học Miễn Phí", icon: "🎁", value: "Khóa Học Miễn Phí (Trải nghiệm / Học thử)", checked: false }
  ],
  calcCourses: [
    { id: "custom-personal", name: "Khóa học Theo Yêu Cầu - Tự Thiết Kế (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "custom-business", name: "Khóa học Theo Yêu Cầu - Doanh Nghiệp (10 Buổi)", sessions: 10, online: 3500000, offline: 4500000 },
    { id: "custom-express", name: "Khóa học Theo Yêu Cầu - Cấp Tốc (6 Buổi)", sessions: 6, online: 2400000, offline: 3000000 },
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

// Đưa ra scope toàn cục để trang Quản trị (admin.html) và toàn web sử dụng đồng bộ làm Mặc Định
window.SITE_DATA = SITE_DATA;
window.SEO_CONFIG = SEO_CONFIG;
window.DEFAULT_SITE_SETTINGS = DEFAULT_SITE_SETTINGS;
window.DEFAULT_REGISTRATION_CONFIG = DEFAULT_REGISTRATION_CONFIG;

// Hàm khôi phục toàn bộ nội dung web về mặc định gốc
window.resetWebToDefaults = function () {
  localStorage.removeItem("CUSTOM_SITE_SETTINGS");
  localStorage.removeItem("CUSTOM_SEO_CONFIG");
  localStorage.removeItem("CUSTOM_SITE_DATA");
  localStorage.removeItem("CUSTOM_REGISTRATION_CONFIG");
};

// Bản đồ link ảnh Google Drive CDN chính thức
const DRIVE_IMAGES_MAP = {
  "logo.png": "https://lh3.googleusercontent.com/d/1HRW4vE9oSS_FnoU5rU1dsLcqL5Z9gnUc",
  "ps-1.png": "https://lh3.googleusercontent.com/d/1-oAzJ1NceKo2FGxUW5_p1YMfuYAJoPWS",
  "ps-2.png": "https://lh3.googleusercontent.com/d/1nJM7VHTGedM973fcg01-8bLPS74leaMH",
  "ps-3.png": "https://lh3.googleusercontent.com/d/1_Sls2MgW2rUVhixK96nfCbiWkvgd1MBO",
  "ai-ill-1.png": "https://lh3.googleusercontent.com/d/1ksxTCArLcvdCJ59FgfXqtVI5YSKuozPh",
  "ai-ill-2.png": "https://lh3.googleusercontent.com/d/1z6HcqI-970E__fO0mDBTmpYdeEpyAclN",
  "ai-ill-3.png": "https://lh3.googleusercontent.com/d/1vlFZccTbBRWrB4cjDqyrS8LueCQC4w5x",
  "ai-1.png": "https://lh3.googleusercontent.com/d/1TRwJi19o8UoAD552goQIqNrdzeE-1-PH",
  "ai-2.png": "https://lh3.googleusercontent.com/d/1CNjcRxW4Oy3X98lZAeklc-nXp6ZFKWb8",
  "video-1.png": "https://lh3.googleusercontent.com/d/1KP4hKV5826EQilrOAouW-Z0rTEyqlEdg",
  "video-2.png": "https://lh3.googleusercontent.com/d/1XcytGhiKih-TZyr3_AZIsUJFotrnY38k",
  "web-1.png": "https://lh3.googleusercontent.com/d/1GJv4ZKb9s7X9wkGu7BAUuxHl8Dk74tiW"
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

// Nạp dữ liệu tùy chỉnh từ Trang Quản Trị (admin.html)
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

        // Luôn đảm bảo "theo-yeu-cau" tồn tại, đứng ở vị trí thứ 6 (hàng 2 cột 3) và chuẩn hóa đúng yêu cầu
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

        // Lưu lại để đồng bộ vĩnh viễn trong localStorage của trình duyệt
        try {
          parsed.categories = SITE_DATA.categories;
          localStorage.setItem("CUSTOM_SITE_DATA", JSON.stringify(parsed));
        } catch (e) {}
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
      const parsedSEO = JSON.parse(savedSEO);
      Object.assign(SEO_CONFIG, parsedSEO);
    }

    // 3. Thông tin liên hệ & Từ khóa chân trang
    const savedSettings = localStorage.getItem("CUSTOM_SITE_SETTINGS");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);

      // Cập nhật thẻ meta keywords nếu có
      if (settings.metaKeywords) {
        const kwMeta = document.querySelector('meta[name="keywords"]');
        if (kwMeta) kwMeta.setAttribute("content", settings.metaKeywords);
      }

      // Cập nhật SĐT, Zalo
      if (settings.phone) {
        document.querySelectorAll("a[href^='tel:']").forEach((el) => {
          el.setAttribute("href", `tel:${settings.phone}`);
          const floatTxt = el.querySelector(".float-text");
          if (floatTxt) floatTxt.textContent = settings.phone;
          else if (el.textContent.includes("0916172524")) el.textContent = settings.phone;
        });
      }

      if (settings.zalo) {
        document.querySelectorAll("a[href*='zalo.me']").forEach((el) => {
          el.setAttribute("href", `https://zalo.me/${settings.zalo}`);
          const floatTxt = el.querySelector(".float-text");
          if (floatTxt) floatTxt.textContent = `Zalo: ${settings.zalo}`;
          else if (el.textContent.includes("Zalo")) {
            el.innerHTML = `💬 Zalo: ${settings.zalo}`;
          }
        });
      }

      // Cập nhật Footer Keywords
      if (settings.seoKeywords && Array.isArray(settings.seoKeywords) && settings.seoKeywords.length > 0) {
        const kwBox = document.querySelector(".seo-keywords-box");
        if (kwBox) {
          kwBox.innerHTML = `
            <span style="font-size:0.75rem; font-weight:700; color:var(--footer-strong);">Từ khóa nổi bật:</span>
            ${settings.seoKeywords.map(kw => `
              <a href="#coursesSection" class="seo-kw-tag" onclick="navigateTo('${kw.cat}')">${kw.text}</a>
            `).join("")}
          `;
        }
      }
    }

    // 4. Cấu hình Form Đăng Ký & Mục Khóa Học Quan Tâm (Checkbox Pills)
    const savedRegConfig = localStorage.getItem("CUSTOM_REGISTRATION_CONFIG");
    const regConfig = savedRegConfig ? JSON.parse(savedRegConfig) : DEFAULT_REGISTRATION_CONFIG;

    if (regConfig) {
      // Cập nhật tiêu đề form
      const regBadge = document.getElementById("regBadgeTitle");
      if (regBadge && regConfig.badgeTitle) regBadge.textContent = regConfig.badgeTitle;
      const regTitle = document.getElementById("regFormTitle");
      if (regTitle && regConfig.formTitle) regTitle.textContent = regConfig.formTitle;
      const calcBadge = document.getElementById("calcBadgeTitle");
      if (calcBadge && regConfig.calcBadgeTitle) calcBadge.textContent = regConfig.calcBadgeTitle;
      const calcTitle = document.getElementById("calcTitle");
      if (calcTitle) {
        if (regConfig.calcTitle === "Tra Cứu Học Phí Khóa Học Theo Yêu Cầu") {
          regConfig.calcTitle = "Tra Cứu Học Phí Khóa Học";
          try {
            localStorage.setItem("CUSTOM_REGISTRATION_CONFIG", JSON.stringify(regConfig));
          } catch(e) {}
        }
        calcTitle.textContent = regConfig.calcTitle || "Tra Cứu Học Phí Khóa Học";
      }
      const submitBtn = document.getElementById("regSubmitBtn");
      if (submitBtn && regConfig.submitBtnText) submitBtn.textContent = regConfig.submitBtnText;

      // Render lại danh sách Checkbox Pills
      const pillsContainer = document.getElementById("checkboxPillsContainer");
      if (pillsContainer && Array.isArray(regConfig.interestCourses) && regConfig.interestCourses.length > 0) {
        if (!regConfig.interestCourses.some(item => item.id === "free")) {
          regConfig.interestCourses.push({
            id: "free",
            name: "Khóa Học Miễn Phí",
            icon: "🎁",
            value: "Khóa Học Miễn Phí (Trải nghiệm / Học thử)",
            checked: false
          });
        }
        pillsContainer.innerHTML = regConfig.interestCourses.map(item => `
          <label class="checkbox-pill">
            <input type="checkbox" name="regCourses" value="${item.value || item.name}" ${item.checked ? "checked" : ""} />
            <span>${item.icon || "📌"} ${item.name}</span>
          </label>
        `).join("");
      }

      // Render lại danh sách Dropdown Tra Cứu Học Phí (để trống khi chưa chọn)
      const calcSel = document.getElementById("calcCourseSelect");
      if (calcSel && Array.isArray(regConfig.calcCourses) && regConfig.calcCourses.length > 0) {
        calcSel.innerHTML = `
          <option value="" selected></option>
          ${regConfig.calcCourses.map(item => `
            <option value="${item.id}" data-sessions="${item.sessions}" data-online="${item.online}" data-offline="${item.offline}">
              ${item.name}
            </option>
          `).join("")}
        `;
        calcSel.value = "";
      }

      // Đảm bảo dropdown hình thức học cũng để trống khi chưa chọn
      const modeSel = document.getElementById("calcModeSelect");
      if (modeSel && !modeSel.querySelector('option[value=""]')) {
        const blankOpt = document.createElement("option");
        blankOpt.value = "";
        blankOpt.selected = true;
        modeSel.insertBefore(blankOpt, modeSel.firstChild);
        modeSel.value = "";
      } else if (modeSel) {
        modeSel.value = "";
      }
    }
  } catch (err) {
    console.warn("Lỗi đọc dữ liệu tùy chỉnh từ Admin:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadAdminCustomData();
  const hash = (window.location.hash || "").replace("#", "");
  if (hash && SITE_DATA.categories.some((c) => c.id === hash)) {
    navigateTo(hash, false);
  } else {
    renderMainView();
  }
  updateFeeCalculator();
  initContactForm();
  initThemeToggle();
});
