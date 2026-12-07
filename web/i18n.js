/* Tom's Car — English mode (0.9.10, #83).
   The screens are written in Vietnamese; when Settings → Language = English this file
   translates every text, placeholder, aria-label and title on screen as it is drawn.
   Exact phrases first, then "prefix + rest", then " · " pieces, then number patterns. */
(function () {
  const RAW = `
Lật cổ điển đen trắng|Classic black flip
Bảng sân bay (lật số)|Airport board (flip)
Lật kính trong suốt|Clear glass flip
Lật neon|Neon flip
Lật chuyển màu theo giờ|Colour-by-hour flip
Lật gỗ cổ|Old wood flip
Widget kính|Glass widgets
Hiện giây|Show seconds
Thêm 2 ô giây lật bên phải (các kiểu lật mới)|Two flip tiles for seconds on the right (new flip clocks)
Tiếng lật số|Flip sound
Kêu nhẹ "tách" mỗi khi đổi phút|A soft click each time the minute changes
Kiểu chữ đồng hồ và widget|Clock and widget font
Cho các kiểu lật mới và Widget kính|For the new flip clocks and Glass widgets
Mảnh|Thin
Đậm|Bold
Bo tròn|Rounded
Cổ điển|Classic
Kính nhuộm theo hình nền|Glass tinted by the wallpaper
Kính ngả theo màu hình địa danh, không có hình thì theo màu trời trong ngày|The glass takes the colour of the place photo, or of the sky at that hour
Kính trong suốt|Clear glass
Gương viền chrome|Chrome-rimmed mirror
Khối 3D nổi One UI|One UI 3D block
Kính + vòng tốc độ|Glass + speed ring
Số gương chrome|Chrome mirror number
Số trong suốt viền trắng|Clear number, white outline
Số One UI bóng dài|One UI long-shadow number
Số kính khắc nổi|Etched glass number
Đậm chống nắng|Bold for bright sun
Minh Triết (nam, miền Nam)|Minh Triết (male, southern)
Thục Đoan (nữ, miền Nam)|Thục Đoan (female, southern)
Thái Sơn (nam, miền Nam)|Thái Sơn (male, southern)
Bộ icon nút tròn|Round button icons
Samsung 3D|Samsung 3D
Kính sáng|Light glass
Kính tối|Dark glass
🚧 Cảnh báo cầu / hầm thấp|🚧 Low bridge / height limit warning
Chiều cao xe|Van height
Chưa nhập|Not set
Đo từ mặt đất tới chỗ cao nhất, tính luôn giá mui / thang trên mui|From the ground to the highest point, roof rack / ladder included
🚇 Vô hầm thì bản đồ tối lại|🚇 Dark map in tunnels
XEM TRƯỚC THANH NHẠC · ĐỔI KIỂU LÀ THẤY LIỀN|MUSIC BAR PREVIEW · CHANGES SHOW AT ONCE
Hiệu ứng thời tiết màn hình chờ|Idle screen weather effects
Mưa có hạt mưa và giọt đọng trên kính, mưa phùn, giông chớp nhẹ, gió lá bay, sương mù, nắng có tia, đêm có sao|Rain with drops and drops on the glass, drizzle, storm with a soft flash, wind with leaves, fog, sun rays, stars at night
Mọi kiểu|Every style
Chỉ 3D|3D only
Sắp xếp màn hình|Arrange screen
Sắp Xếp|Arrange
Dời bảng tốc độ, nút trợ lý, 3 thanh trên cùng và 4 tab — cũng mở được bằng cách bấm giữ ⚙|Move the speed panel, assistant button, the 3 top bars and the 4 tabs — also by holding ⚙
Kéo các thanh tới chỗ Tom muốn · giữ Shift để thả tự do · phím mũi tên để nhích|Drag the bars where you like · hold Shift to drop freely · arrow keys nudge
Canh đều thanh trên|Align top bars
Về chỗ cũ|Reset
Xong|Done
Đã khoá chỗ các thanh|Positions locked
Đã đưa về chỗ cũ|Back to the original places
Đã canh 3 thanh trên cùng một hàng|The 3 top bars are lined up
Chỗ đó đụng thanh khác — đặt lại chỗ cũ|That spot overlaps another bar — put back
Giao diện màn hình chính|Main screen look
Tự đổi theo giờ|Change by time of day
Phẳng|Flat
Kính Nổi|Floating Glass
Kính Lỏng|Liquid Glass
Giấy|Paper
Carbon|Carbon
Gỗ & Da|Wood & Leather
Bộ icon các nút|Button icon set
Riêng với giao diện ở trên · Tự đổi: ngày một bộ, đêm một bộ|Separate from the look above · Auto: one set by day, one by night
Tự đổi ngày/đêm|Day/night
Bộ icon ban ngày|Day icon set
Bộ icon ban đêm|Night icon set
Đèn nền táp lô|Dashboard backlight
Kim loại xước|Brushed metal
Kính nổi|Floating glass
Đất sét mềm|Soft clay
Gốm sứ trắng|White porcelain
Neon đêm|Night neon
Tối liền khối|Solid dark
Gỗ phong|Maple wood
Nổi 3D (One UI 8.5)|Raised 3D (One UI 8.5)
Nổi mềm (One UI 9)|Soft raised (One UI 9)
Kính bóng sáng (One UI 9.5)|Bright glossy glass (One UI 9.5)
Nền đen màu nhấn (One UI 9.5)|Black with accent (One UI 9.5)
4 tab dọc bên trái|4 tabs down the left side
Tắt = nằm ngang dưới đồng hồ (như cũ)|Off = across, under the clock (as before)
4 tab tự thu nhỏ khi xe chạy|Shrink the 4 tabs while driving
Chạy trên ~10 km/g 3 giây thì thành 4 nút icon vuông, đậu ~5 giây thì hiện chữ lại|Over ~10 km/h for 3 s they become 4 square icon buttons; ~5 s stopped and the words come back
🗺 Báo Bản Đồ Sai|🗺 Report Map Error
App ghi lại chỗ này trong chuyến đi (giữ 30 ngày). Gửi chuyến đi cho mình để sửa.|The app notes this spot in the trip (kept 30 days). Send the trip so it can be fixed.
Tên đường sai|Wrong road name
Tốc độ sai|Wrong speed limit
Chỉ đường sai|Wrong directions
Đường cấm / không đi được|Road closed / no entry
Kẹt xe vẽ sai|Traffic drawn wrong
Chuyện khác|Something else
chưa rõ · giữ để sửa|unknown · hold to fix
số Tom sửa|Tom's number
↺ Bỏ số mình sửa, lấy lại theo bản đồ|↺ Remove my number, use the map again
Đã bỏ số Tom sửa — lấy lại theo bản đồ|Removed your number — using the map again
Chưa bắt được con đường — chạy thêm chút rồi thử lại|Road not found yet — drive a little and try again
Chưa rõ giới hạn tốc độ|Speed limit unknown
Lịch nghỉ học (School Zone)|School holidays (School Zone)
Nạp Lịch Mới|Load New List
Đã nạp lịch nghỉ học mới|New school holiday list loaded
File không đọc được (không phải JSON)|Can't read the file (not JSON)
File không đúng dạng lịch nghỉ học|The file is not a school holiday list
Biển tốc độ|Speed limit sign
Sửa Số Đường Này|Fix This Road
Không rõ thì hiện "--", hai bản đồ ghi khác nhau thì hiện "?". Bấm giữ bảng tốc độ để sửa số cho đường đang chạy.|Unknown shows "--", two maps that disagree show "?". Hold the speed panel to fix the number for this road.
🚗 Các Chuyến Đi|🚗 Trips
⚑ Đánh Dấu Chỗ Này|⚑ Mark This Spot
⚑ Đã đánh dấu chỗ này|⚑ Marked this spot
Dạ, đã đánh dấu|OK, marked
🚗 Chuyến Đi|🚗 Trips
CÁC CHUYẾN ĐI|TRIPS
Các chuyến đi|Trips
Mở Danh Sách|Open List
Gửi lần ghi hiện tại|Send the current recording
Tìm theo đường, khu, chỗ… (vd Caroline Springs)|Search by road, suburb, place… (e.g. Caroline Springs)
Khoá gõ khi xe chạy — nói "Hey Tom, chuyến đi hôm qua"|Typing locked while driving — say "Hey Tom, yesterday's trip"
Chọn nhiều|Select
Huỷ chọn|Cancel
Tất cả|All
⚑ Có đánh dấu|⚑ Marked
⚠ Có trục trặc|⚠ Had problems
➤ Có chỉ đường|➤ With directions
có chỉ đường|with directions
Hôm nay|Today
Hôm qua|Yesterday
phút|min
☆ Giữ lại|☆ Keep
⭐ Đang giữ|⭐ Kept
📤 Gửi|📤 Send
Xoá|Delete
Đang mở chuyến…|Opening trip…
⚑ Tom đánh dấu|⚑ Tom marked
↻ Tính lại đường|↻ Rerouted
Quay lại danh sách|Back to list
Tìm chuyến đi|Search trips
Tua lại chuyến đi|Replay trip
Chưa có chuyến nào — chạy xe rồi đậu hơn 3 phút là app tự lưu chuyến.|No trips yet — drive, then park for over 3 minutes and the app saves the trip.
Đang tắt "Ghi chuyến đi" trong Cài Đặt.|"Record trips" is off in Settings.
Không có chuyến nào khớp.|No matching trips.
Dạ, không thấy chuyến nào như vậy|Sorry, I can't find a trip like that
Dạ, đây là chuyến đi|Here's the trip
tới nơi|arrival
bấm giữ để đổi kiểu|hold to change the style
Biển đường Úc|Australian road sign
Chạm để bỏ qua · khoảng 1,5 giây|Tap to skip · about 1.5 seconds
Cảnh báo|Alerts
Gọn|Compact
Hai múi giờ|Two time zones
Hoặc bấm giữ thanh thời tiết để đổi|Or hold the weather bar to switch
Hoặc bấm giữ thanh để đổi|Or hold the bar to switch
Hoặc bấm giữ đồng hồ để đổi|Or hold the clock to switch
Hạ nhạc khi trợ lý nói|Lower music while the assistant speaks
Kiểu chữ đồng hồ|Clock font
Kiểu thanh "Đang chạy trên"|"Now on" bar style
Kiểu thanh đồng hồ|Clock bar style
Kiểu thanh thời tiết|Weather bar style
Kéo qua phải để thoát hẳn|Slide right to quit
Kéo để dời|Drag to move
Kéo để dời thanh nhạc|Drag to move the music bar
Kéo để dời đĩa nhạc|Drag to move the music disc
Kính ghép lại|Glass assembles
Logo xoay|Spinning logo
Bầu trời mở ra|Sky opens
Ngẫu nhiên|Random
Lịch tờ|Tear-off calendar
Kim|Hands
Số lớn|Big digits
Táp lô|Dashboard
Chữ|Text
La bàn|Compass
Thông tin xe|Car info
Kính mờ|Frosted glass
Bầu trời sống|Live sky
Mấy giờ tới|Next hours
Đồng hồ xe|Car gauge
Hiệu ứng 3D|3D effect
Modern: kính nổi, nút lún khi bấm · Retro: bóng gương, kệ kính soi gương · máy nóng hoặc pin yếu tự về phẳng|Modern: raised glass, buttons sink when pressed · Retro: glossy, mirror shelf · goes flat when the phone is hot or the battery is low
Riêng cho giọng trợ lý / chỉ đường — không đổi âm lượng nhạc · có nút 🗣 cạnh giờ tới nơi|For the assistant / directions voice only — music volume stays the same · 🗣 button next to the arrival time
Tắt = nhạc giữ nguyên, trợ lý nói chồng lên nhạc|Off = music stays, the assistant talks over it
Tự học đường Tom hay đi (từ lần thứ 2 trở đi) · chỉ lưu trong máy này|Learns the way Tom usually drives (from the 2nd time) · kept only on this phone
Trượt để thoát hẳn|Slide to quit
Âm lượng trợ lý|Assistant volume
Trợ lý|Assistant
⭐ Đường quen|⭐ Usual way
Đường quen|Usual way
Chưa có|None yet
Đã xoá các đường quen|Usual ways cleared
Siêu trăng|Super moon
Trăng xanh|Blue moon
Rằm Trung Thu|Mid-Autumn moon
Rằm tháng Giêng|First full moon of the year
Trăng non|New moon
Trăng lưỡi liềm đầu tháng|Waxing crescent
Trăng thượng huyền|First quarter
Trăng khuyết sắp tròn|Waxing gibbous
Trăng tròn|Full moon
Trăng khuyết sau rằm|Waning gibbous
Trăng hạ huyền|Last quarter
Trăng lưỡi liềm cuối tháng|Waning crescent
Sắp mưa|Rain soon
Mưa lớn|Heavy rain
Gió mạnh|Strong wind
Trời nóng|Hot
UV rất cao|Very high UV
Giông bão|Thunderstorm
Chạy chậm, giữ khoảng cách|Slow down, keep your distance
Đang có giông · chạy chậm lại|Storm now · slow down
Bùng binh, đi thẳng.|At the roundabout, go straight.
Xoá|Clear
3D (Modern / Retro)|3D (Modern / Retro)
3D theo kiểu Modern / Retro ở Giao Diện|3D follows Modern / Retro in Appearance
Hôm nay|Today
Dạ|OK
Dạ, phát nhạc nè|OK, playing music
Dạ, đã bật Dịu Mắt|OK, calm mode on
Dạ, đã tắt|OK, turned off
Dạ, không có tin nhắn mới|No new messages
Dạ, hết chặng ghé rồi|No more stops
Dạ, mình chưa ghi chỗ đậu xe nào|I haven't saved a parking spot yet
Dạ, mình chưa hiểu. Bạn nói lại giúp mình nha|Sorry, I didn't get that. Please say it again
Dạ, mình vẫn chưa hiểu. Bạn bấm nút mic thử lại nha|Sorry, I still didn't get that. Tap the mic and try again
Dạ, mở danh sách đài vùng này|OK, opening local radio stations
Dạ, đang tìm trạm xăng gần nhất|OK, finding the nearest fuel station
Đang bật Riêng Tư nên không đọc tin nhắn|Privacy mode is on, so I won't read messages
Rằm|Full moon
Mùng 1|New moon
Tết|Lunar New Year
Mặc định 24h|Default 24h
Mặc định km/g|Default km/h
Nhạc chào khi mở app|Welcome chime
Khoảng 2 giây · không kêu khi máy để im lặng hoặc đang phát nhạc|About 2 seconds · silent when the phone is muted or music is playing
Kiểu nhạc chào|Chime style
Bấm là nghe thử|Tap to preview
Âm lượng nhạc chào|Chime volume
So với âm lượng nhạc của máy|Relative to the phone's music volume
Chế Độ Riêng Tư|Privacy Mode
Giấu tên người gọi, nội dung tin nhắn, thông tin khách|Hide caller names, message text and customer details
Từ chối thì tự nhắn lại|Auto-reply when declining
"Mình đang lái xe, lát gọi lại nha"|"I'm driving, I'll call you back"
Tự xoá tin nhắn đã lưu (WhatsApp, Messenger…)|Auto-delete saved messages (WhatsApp, Messenger…)
Tin bắt từ thông báo|Messages caught from notifications
Kiểu đồng hồ màn hình chờ|Idle clock style
HTC là kiểu gợi ý|HTC is the suggested style
Tên địa danh to|Big place name
Hiện tên nơi đang đậu xe thật to, như app thời tiết Yahoo|Show where you're parked in big letters, like the Yahoo weather app
Hình địa danh làm nền|Place photo background
Lấy hình của nơi đó từ Wikipedia / Wikimedia Commons (cần mạng)|Photo of the place from Wikipedia / Wikimedia Commons (needs internet)
Hiện ngày âm lịch, Rằm, mùng 1, Tết — cả tiếng Việt lẫn tiếng Anh|Show the lunar date, full moon, new moon, Lunar New Year — in both languages
Kiểu số tốc độ|Speed number style
Chọn là đổi ngay trên màn hình Hành Trình|Changes right away on the Drive screen
Cỡ số tốc độ|Speed number size
Vòng cung giới hạn quanh số|Limit arc around the number
Gần chạm giới hạn thì vòng gần kín|The ring nearly closes near the limit
Kiểu số tự đổi theo giao diện|Number style follows the theme
Giao diện Úc → Biển Báo Úc, Synthwave → Neon…|Australian theme → road sign, Synthwave → Neon…
Xe chạy thì nền đứng yên, mờ và tối hơn|While driving the background stays still, dimmer and darker
Hạt mưa li ti + giọt đọng trên kính; xe chạy tự tắt|Fine rain and drops on the glass; off while driving
Độ rõ thanh dưới cùng|Bottom bar visibility
Trợ lý, nhiệt máy, bình điện, ô Sắp Tới|Assistant, coolant, battery, Coming Up box
Độ rõ thanh nhạc|Music bar visibility
Chỉnh riêng với thanh dưới|Set separately from the bottom bar
Tự mờ sau 5 giây|Dim after 5 seconds
Chạm là sáng lại; cảnh báo quan trọng tự sáng|Tap to brighten; important alerts brighten by themselves
Ánh sáng chạy viền|Running edge light
Tắt cho đỡ nhức mắt khi lái|Turn off to rest your eyes while driving
Kiểu đồng hồ (thanh trên cùng)|Clock style (top bar)
Chạm đồng hồ để phóng to kiểu Lật|Tap the clock for the big flip clock
Đồng hồ tự đổi theo giao diện|Clock follows the theme
Hiện thứ, ngày|Show day and date
vd T7 14/11|e.g. Sat 14/11
Hai múi giờ SA / VIC|Two time zones SA / VIC
Khi gần hoặc qua biên giới SA|Near or across the SA border
Thêm giờ Việt Nam|Add Vietnam time
Dấu ":" nhấp nháy|Blinking ":"
Xe chạy thì tự đứng yên|Still while driving
App nhạc mặc định|Default music app
Bấm ▶ khi chưa có nhạc là phát app này (không cần thoát ra)|▶ with nothing playing starts this app (no need to leave)
Tự phát nhạc khi mở Tom’s Car|Play music when Tom’s Car opens
Phát tiếp bài đang nghe dở|Resume what was playing
Theo Tom’s Jukebox|Follow Tom’s Jukebox
Màu thanh thời gian, sóng nhạc, nút… lấy theo giao diện đang chọn bên Tom’s Jukebox|Progress bar, music wave and button colours follow the theme chosen in Tom’s Jukebox
Sóng nhạc trên viên thuốc|Music wave on the pill
Xe chạy thì sóng tự dịu lại|The wave calms down while driving
Giọng miền Nam (thu sẵn)|Southern voice (recorded)
Câu cố định (chỉ đường, cảnh báo, trả lời ngắn) đọc bằng giọng thu sẵn; câu có tên riêng vẫn dùng giọng Google|Fixed phrases (directions, alerts, short replies) use the recorded voice; sentences with names still use the Google voice
Tắt = chỉ gọi bằng nút mic / nút Bluetooth vô lăng|Off = only the mic button / steering-wheel Bluetooth button
Thấp = ít gọi nhầm nhất|Low = fewest false wake-ups
Tạm tắt "Hey Tom" khi nhạc to|Pause "Hey Tom" when music is loud
Đỡ bị gọi nhầm vì tiếng nhạc từ loa|Fewer false wake-ups from the speakers
Đồng hồ taplô thường chỉ cao hơn thực tế vài km/g|Dashboard speedos usually read a few km/h high
Mỗi 2 tuần|Every 2 weeks
Theo km đã chạy|By distance driven
Bản đồ chính|Main map
Dùng khi chỉ đường và chia màn hình|Used for directions and split screen
Road Trip + Bản Đồ|Road Trip + Map
Hình đại diện địa điểm|Place pictures
Hình bạn chụp → Wikimedia Commons → biển báo|Your photo → Wikimedia Commons → road sign
Giới hạn ước tính khi thiếu dữ liệu|Estimated limit when data is missing
50 khu dân cư / 100 ngoài thị trấn — có chữ "ước tính" dưới biển|50 built-up / 100 outside towns — marked "estimated" under the sign
Nhắc nghỉ chân mỗi|Rest reminder every
Theo giờ lái liên tục|By continuous driving time
Tắt thì nền là cảnh low-poly như cũ (đổi trong Giao Diện)|Off = low-poly scene as before (change in Themes)
Trên 10 km/g: nền low-poly đổi sang bản đồ, Tìm Chỗ / Liên Lạc tự về bản đồ|Above 10 km/h: the low-poly scene switches to the map; Find Places / Contacts go back to the map
Rẽ trái, rẽ phải, vòng xoay… bằng giọng Việt|Turn left, turn right, roundabouts… spoken
Dữ liệu OpenStreetMap — có thể thiếu chỗ|OpenStreetMap data — may miss some
Theo hướng xe: hướng chạy luôn ở phía trên, như Google Maps|Heading up: the direction of travel is always at the top, like Google Maps
Tự ghi chỗ đậu hơn 3 phút — chỉ lưu trong máy này, không gửi đi đâu|Logs stops longer than 3 minutes — kept on this phone only, never sent anywhere
Bật Dịu Mắt thì tự giảm|Lower automatically in Calm mode
Đồng hồ km kiểu cuộn|Rolling odometer
Trip A, Trip B, km tới chặng kế, vòng % chuyến|Trip A, Trip B, km to the next stop, trip % ring
Nhắc luật khi qua tiểu bang khác|State rules when crossing a border
Đọc to + hiện trên màn hình|Spoken + shown on screen
Trừ thanh tác vụ; 1 app thì phóng to hết|Leaves the taskbar; one app fills the screen
Nút nổi Tom’s Car|Tom’s Car floating button
Mờ 50% trên app khác — bấm là về Tom’s Car, kéo để dời, bấm giữ để ẩn|50% see-through over other apps — tap to return to Tom’s Car, drag to move, long-press to hide
Dải Tom’s Car ở mép|Tom’s Car edge strip
Nút về Tom’s Car, trợ lý, đổi Workspace|Back to Tom’s Car, assistant, switch Workspace
Ẩn thanh tác vụ DeX|Hide the DeX taskbar
Khi dùng Workspace (nếu máy cho phép)|While using a Workspace (if the phone allows)
Tự mở lại app bị tắt/văng|Reopen apps that close or crash
Đường Úc (mặc định)|Aussie Road (default)
Đồng Quê Wimmera|Wimmera Countryside
Ven Biển|Coast
Rừng Dandenong|Dandenong Forest
Vùng Nho Yarra|Yarra Vineyards
Núi Tuyết|Snowy Mountains
Mùa Thu Lá Vàng|Golden Autumn
Đồng Lúa Mì|Wheat Fields
Sài Gòn|Saigon
Miền Tây|Mekong Delta
Kính Mờ|Frosted Glass
Tối Giản (HUD)|Minimal (HUD)
Buồng Lái Máy Bay|Aircraft Cockpit
Thành Phố Đêm|Night City
Thể Thao (Rally)|Sport (Rally)
Thư Giãn|Relax
Neon Úc|Aussie Neon
Trung Tâm (Đức Bà)|City Centre (Notre-Dame)
Sài Gòn Về Đêm|Saigon at Night
Mưa Chiều|Afternoon Rain
Chợ Bến Thành|Bến Thành Market
Sài Gòn Xưa|Old Saigon
Cà Phê Sáng|Morning Coffee
Tết Miền Nam|Southern Tết
Không dữ liệu|No data
Nhẹ Nhàng|Gentle
Hiện Đại|Modern
Nổ Máy|Engine Start
Nhỏ|Small
Vừa|Medium
Lớn|Large
7 ngày|7 days
30 ngày|30 days
Không xoá|Never
Đang dùng|In use
Giọng Google|Google voice
Thục Đoan (nữ)|Thục Đoan (female)
Thái Sơn (nam)|Thái Sơn (male)
Mặc định|Default
Thấp|Low
Cao|High
2 giờ|2 hours
3 giờ|3 hours
Chặng Đi|Outbound
Chặng Về|Return
Hay Dùng|Favourites
Khác|Other
Đang Phát|Now Playing
Album / Nghệ Sĩ|Albums / Artists
Úc|Australia
Việt Nam|Vietnam
Thật|Realistic
Thể Thao|Sport
Xe Điện Tương Lai|Future EV
Cổ Điển 70|Classic 70s
Xe Tải Đường Dài|Long-haul Truck
Không Taplô (HUD)|No Dashboard (HUD)
Theo Giao Diện|Follow Theme
Cổ Điển|Classic
Tối Giản|Minimal
Vòng Lồng|Nested Rings
Retro Xưa|Retro
Gốc|Original
Nhật Ký|Log
Số LED|LED Digits
Kim Đồng Hồ|Analog
Biển Báo Úc|Aussie Road Sign
Lật HTC|HTC Flip
Kim Nhỏ|Small Analog
Chung|General
Xe & OBD-II|Car & OBD-II
Nhạc|Music
Ngôn ngữ, giờ, cách mở app, riêng tư, cuộc gọi|Language, time, opening apps, privacy, calls
Mở app vào thẳng|Open the app on
Luôn vào tab này sau màn hình chào|Always open this tab after the splash screen
Logo + phiên bản, tự vào Màn Hình Chính sau 3 giây, chạm để vào sớm|Logo + version, goes to Home after 3 seconds, tap to skip
Nhớ mọi lựa chọn khi thoát|Remember all choices on exit
Giao diện, tính năng, Workspace, chặng Road Trip…|Themes, features, Workspaces, Road Trip stops…
Kiểu màn hình, số tốc độ, mưa, làm mờ, dịu mắt|Screen style, speed number, rain, dimming, calm mode
App nhạc mặc định, thanh nhạc kiểu Tom’s Jukebox|Default music app, Tom’s Jukebox style music bar
Giọng nói tiếng Việt, "Hey Tom", độ nhạy|Voice, "Hey Tom", sensitivity
Cục OBD-II, hồ sơ xe, nguồn tốc độ, nhắc bảo dưỡng|OBD-II dongle, vehicle profile, speed source, service reminders
App bản đồ, chia màn hình, quãng đường, km, hình, giới hạn|Map app, split screen, distance, km, pictures, limits
Workspace trên Samsung DeX|Workspaces on Samsung DeX
✓ là đã cấp, ⚠ là còn thiếu — bấm Cấp Quyền để mở chỗ cấp|✓ granted, ⚠ missing — tap Grant to open the setting
Để hiện tên bài, thời gian|To show the song and time
Tốc độ, tên đường, Road Trip|Speed, street names, Road Trip
Pin tai nghe, OBD-II|Headphone battery, OBD-II
Thanh nhạc + tin WhatsApp, Messenger…|Music bar + WhatsApp, Messenger messages…
Nhật ký cuộc gọi + SMS + danh bạ|Call log + SMS + contacts
Tab Liên Lạc|Contacts tab
Nghe / từ chối cuộc gọi, gửi SMS|Answer / decline calls, send SMS
Thanh gọi mỏng, tự nhắn lại|Slim call bar, auto-reply
Trợ lý giọng nói|Voice assistant
Bộ đọc Google, tải 1 lần, chạy offline|Google speech engine, download once, works offline
Nhắc hẹn cạnh đồng hồ|Appointments next to the clock
Lịch (Google Calendar)|Calendar (Google Calendar)
Đọc bài đang phát / thông báo|Read now playing / notifications
Quyền đọc bài đang phát|Now-playing access
Dùng bộ đọc Google (có tiếng Việt, chạy offline)|Uses the Google speech engine (works offline)
Máy chưa có bộ đọc Google — tải "Speech Services by Google"|No Google speech engine — install "Speech Services by Google"
Cần cho app không chịu phóng to|Needed for apps that won't resize
Hiện trên app khác|Display over other apps
Dải Tom’s Car trên Waze (bản sau)|Tom’s Car strip over Waze (later version)
Đơn vị tốc độ|Speed unit
Cuộc gọi đến: thanh mỏng, không đọc tên, riêng tư|Incoming calls: slim bar, names not spoken, private
Không đọc tên ra loa — chỉ báo "Có cuộc gọi"|Names not spoken — just "Incoming call"
Giới hạn tốc độ theo vùng + báo trước + biển to khi đổi|Speed limits by area + warnings + big sign on change
Nhắc nghỉ chân sau |Rest reminder in 
Hướng Dẫn|Guide
Mở DeX Labs|Open DeX Labs
Tải Giọng Việt|Download Vietnamese voice
Khoá gõ khi xe chạy — bấm nút bên dưới hoặc nói "Hey Tom, tìm…"|Typing locked while driving — tap a button below or say "Hey Tom, find…"
Gõ tên hoặc địa chỉ|Type a name or address
Gõ tên hoặc địa chỉ (vd: Hungry Jack’s Horsham)|Type a name or address (e.g. Hungry Jack’s Horsham)
Bấm một nút để tìm|Tap a button to search
Nguồn: OpenStreetMap · logo: trang web các hãng|Source: OpenStreetMap · logos: brand websites
Tìm Chỗ Gần Đây|Nearby Places
Nghỉ Chân|Rest Stops
Café|Café
Thời tiết|Weather
Đậu Xe|Park
Gọi Thử|Test Call
Danh Sách 32 Mục|32-Item List
Mở Lại App|Restart App
Road Trip + Bản Đồ|Road Trip + Map
Đang tìm vị trí…|Finding location…
Điện thoại --|Phone --
Ghé|Stop
Màn Hình Chính|Home
➤ Hành Trình|➤ Drive
➤ Hành Trình ▸|➤ Journeys ▸
Hành Trình|Drive
HÀNH TRÌNH|JOURNEYS
🗺 Road Trip|🗺 Road Trip
Liên Lạc|Contacts
Tìm Chỗ|Find Places
Tìm chỗ|Find places
Cài Đặt|Settings
WORKSPACE ▸|WORKSPACE ▸
Hiện Workspace|Show Workspace
Ẩn Workspace|Hide Workspace
+ Tạo Workspace Đầu Tiên|+ Create First Workspace
1. Chọn 1, 2 hoặc 3 app (Waze, nhạc, YouTube…)|1. Pick 1, 2 or 3 apps (Waze, music, YouTube…)
2. Đặt tên, chọn có mở Road Trip không|2. Name it, choose whether Road Trip opens too
3. Lên xe bấm một cái là các app tự mở|3. In the car, one tap opens all the apps
Mở Workspace|Open Workspace
Đi đâu?|Where to?
Đi đâu? Gõ tên chỗ hoặc địa chỉ|Where to? Type a place or address
Đậu xe rồi gõ — hoặc nói "Hey Tom, đi tới…"|Type when parked — or say "Hey Tom, go to…"
Đậu xe rồi gõ nha|Type when parked
+ Thêm điểm dừng|+ Add a stop
Đi|Go
Đi ➤|Go ➤
Nói địa chỉ|Say an address
Xoá chữ|Clear text
🏠 Nhà|🏠 Home
💼 Chỗ làm|💼 Work
💼 Chỗ Làm|💼 Work
🅿 Xe đậu|🅿 Parked car
Cây xăng|Fuel
Cà phê|Coffee
Quán ăn|Restaurants
Đồ ăn nhanh|Fast food
Siêu thị|Supermarket
Siêu Thị|Supermarket
Nhà thuốc|Pharmacy
Bãi đậu|Parking
Nhà vệ sinh|Toilets
Nhà Vệ Sinh|Toilets
Sạc xe điện|EV charging
Bệnh viện|Hospital
Nhà thờ|Church
Khách sạn|Hotel
Sửa xe|Car repair
Công viên|Park
Bưu điện|Post office
Trạm Xăng|Fuel
Trạm xăng|Fuel station
Nghỉ Chân|Rest Stop
Chỗ nghỉ chân|Rest area
Chỗ nghỉ chân (Rest Area)|Rest area
Dọc đường đi · chạm để thêm điểm dừng|Along the route · tap to add a stop
Không thấy chỗ nào|Nothing found
Không thấy chỗ nào trong 30 km|Nothing within 30 km
Đang mở|Open
Đã đóng|Closed
Đang mở cửa|Open now
Đã đóng cửa|Closed now
Giờ mở: chưa rõ|Hours unknown
Đóng|Close
Huỷ|Cancel
Hủy|Cancel
Lưu|Save
Sửa|Edit
Xoá|Delete
🗑 Xoá|🗑 Delete
Thêm|Add
+ Thêm|+ Add
Tìm|Search
Mở|Open
Tắt|Off
Bật|On
Đã bật|On
Chưa bật|Off
Luôn bật|Always on
Luôn nhớ|Always
Quay lại|Back
Thu gọn|Collapse
Mở Rộng|Expand
Phóng to|Zoom in
Thu nhỏ|Zoom out
Về vị trí xe|Back to the car
Xem cả chuyến|Show the whole trip
Kiểu bản đồ|Map style
Tự Động|Auto
Tối|Dark
Sáng|Light
Địa Hình|Terrain
Vệ Tinh|Satellite
Hướng Bắc|North up
Theo hướng xe|Heading up
Bản Đồ|Map
🗺 Bản Đồ|🗺 Map
Bản đồ|Map
🏔 Cảnh Low-Poly|🏔 Low-Poly Scene
Con Đường|Road
NHIỆT MÁY|COOLANT
BÌNH ĐIỆN|BATTERY
KM/G|KM/H
CHẶNG GHÉ KẾ|NEXT STOP
SẮP TỚI|COMING UP
Chạm để đóng|Tap to close
Đóng màn hình chờ|Close the idle screen
Thanh dưới + thanh nhạc tự mờ sau 5 giây — chạm để sáng lại|Bottom bar and music bar dim after 5 seconds — tap to brighten
Chưa phát nhạc|Nothing playing
NHẠC|MUSIC
⚠ Cấp quyền|⚠ Grant access
Bài kế|Next track
Bài trước|Previous track
Đài kế|Next station
Đài trước|Previous station
Bấm ▶ để phát|Tap ▶ to play
Nhạc|Music
Nhạc & Radio|Music & Radio
Danh sách phát|Playlists
Danh Sách Phát|Playlists
Yêu thích|Favourites
Yêu Thích|Favourites
Tất Cả|All
Trộn bài|Shuffle
Trộn tất cả bài|Shuffle all
Tìm bài, nghệ sĩ|Search songs, artists
Tìm đài|Search stations
Tìm podcast|Search podcasts
Nghe đài vùng này|Local radio
Đang tải danh sách đài…|Loading stations…
Không tìm thấy đài|No stations found
Thư viện trống|Library empty
Đã Theo Dõi|Following
Đã theo dõi|Following
Tập Mới|New Episodes
Thâu đài đang nghe|Record this station
Lùi 15 giây|Back 15 seconds
Tới 30 giây|Forward 30 seconds
Trợ lý giọng nói|Voice assistant
Trợ lý đang nghe|Assistant is listening
Đang nghe… nói lệnh|Listening… say a command
Đóng trợ lý|Close assistant
Nói để trả lời…|Speak to reply…
Băng chỉ đường|Direction banner
Băng chỉ đường — chạm để đổi cỡ|Direction banner — tap to resize
Băng chỉ đường gọn — chạm để đổi cỡ|Compact banner — tap to resize
Chỉ đường đang ẩn — chạm để hiện|Directions hidden — tap to show
Đang chờ GPS…|Waiting for GPS…
Giờ tới — chạm để hiện nút|Arrival — tap for buttons
Dừng|Stop
Dừng Chỉ Đường|Stop Navigation
Bắt Đầu|Start
Huỷ đường đi|Cancel route
Tóm tắt đường đi|Route summary
Tránh thu phí|Avoid tolls
Tránh cao tốc|Avoid motorways
Tránh phà|Avoid ferries
💲 thu phí|💲 tolls
Không thu phí|No tolls
Nhanh nhất|Fastest
Ngắn hơn|Shorter
Đường khác|Other route
Mở bằng Google Maps|Open in Google Maps
Mở bằng Waze|Open in Waze
Gửi ETA|Send ETA
Gửi giờ tới bằng tin nhắn|Send arrival time by SMS
Đọc chỉ đường|Voice directions
Đang tìm đường…|Finding a route…
Đang tìm…|Searching…
Tới nơi|Arrived
TỚI NƠI|ARRIVED
DỰ KIẾN TỚI NƠI|ESTIMATED ARRIVAL
Thêm làm điểm dừng|Add as a stop
Đi tới đây|Go here
Bỏ điểm này|Remove this stop
Biển tốc độ ở đây là bao nhiêu?|What is the speed limit here?
Báo số tốc độ sai|Report wrong speed limit
ước tính|estimated
Ước tính · |Estimated ·
🏠 Nhà|🏠 Home
Nhà|Home
Chỗ Làm|Work
Chỗ làm|Work
Đang lưu: |Saved:
Chưa lưu|Not saved
Gõ địa chỉ|Type an address
Gõ địa chỉ, ví dụ 12 Nova Ave Truganina|Type an address, e.g. 12 Nova Ave Truganina
📡 Dùng vị trí hiện tại|📡 Use current location
🗺 Chọn trên bản đồ|🗺 Pick on the map
Đặt Nhà|Set Home
Đặt Chỗ Làm|Set Work
Nhà (điểm xuất phát Road Trip)|Home (Road Trip start point)
Chưa lưu — gõ địa chỉ, dùng vị trí hiện tại hoặc chọn trên bản đồ|Not saved — type an address, use the current location or pick on the map
Huỷ|Cancel
Hay Đi|Frequent
Gần Đây|Recent
Đã Lưu|Saved
Chỗ đã lưu|Saved places
💼 Lưu chỗ đang đậu là Chỗ Làm|💼 Save this parking spot as Work
Nhật ký Hành Trình|Journey log
Chưa có chuyến nào hôm nay|No trips today
Hôm nay|Today
Hôm qua|Yesterday
Ngày mai|Tomorrow
Bây giờ|Now
Gió --|Wind --
Mưa --|Rain --
Đang lấy thời tiết…|Getting the weather…
Trời quang|Clear
Nắng|Sunny
Nhiều mây|Cloudy
Có mây|Cloudy
Mưa|Rain
Mưa nhẹ|Light rain
Giông|Storm
Sương mù|Fog
Đang dò vị trí…|Finding location…
Đang dò GPS…|Finding GPS…
Mất GPS|No GPS
mất GPS|no GPS
Chưa có GPS|No GPS yet
Chưa bắt được GPS|No GPS fix yet
Chưa bắt được GPS — thử lại sau|No GPS fix yet — try again later
Chưa bắt được GPS — chờ chút rồi bấm lại|No GPS fix yet — wait a moment and tap again
Bản mẫu: cần app thật có GPS|Preview: needs the real app with GPS
Vị trí của Tom|Tom's location
📍 Vị trí của Tom|📍 Tom's location
📍 Vị trí hiện tại|📍 Current location
Từ: Vị trí hiện tại|From: current location
Điện thoại|Phone
Điện Thoại|Phone
Cuộc Gọi|Calls
Tin Nhắn|Messages
Gọi nhỡ|Missed call
Cuộc gọi đến|Incoming call
Có cuộc gọi|Incoming call
Nghe máy|Answer
Từ chối|Decline
Từ Chối|Decline
Gác Máy|Hang up
Số lạ|Unknown number
Số Lạ|Unknown number
Mình đang lái xe, lát gọi lại nha|I'm driving, I'll call you back
Đã từ chối cuộc gọi|Call declined
Trả lời nhanh|Quick reply
Đọc tin nhắn|Read messages
Gọi & Nhắn|Calls & Messages
Thoát Tom's Car?|Exit Tom's Car?
Thoát Hẳn|Exit
Chạy Nền|Run in background
Thoát hẳn sẽ tắt GPS và OBD-II. Chạy nền thì vẫn đo chuyến đi và nghe trợ lý.|Exit turns off GPS and OBD-II. In the background the app still logs trips and listens for the assistant.
Giao Diện|Themes
Kiểu giao diện|Theme
Mở Giao Diện|Open Themes
23 kiểu + kiểu đồng hồ buồng lái|23 themes + cockpit gauge styles
Nghe thử|Test voice
Nghe Thử|Test
Trợ lý nói một câu mẫu|The assistant says a sample sentence
Giọng mặc định|Default voice
Giọng đã chọn|Chosen voice
Thục Đoan|Thục Đoan
Thái Sơn|Thái Sơn
Chung|General
Ngôn ngữ|Language
Chữ trên mọi màn hình|Text on every screen
Tiếng Việt|Tiếng Việt
Kiểu giờ|Clock format
Đơn vị tốc độ|Speed unit
Trợ Lý|Assistant
Trợ lý|Assistant
Giọng đọc|Voice
Tốc độ đọc|Speech rate
Độ cao giọng|Pitch
Gọi bằng "Hey Tom"|Wake with "Hey Tom"
Độ nhạy "Hey Tom"|"Hey Tom" sensitivity
Giọng Tiếng Việt|Vietnamese voice
Giọng Tiếng Việt cho trợ lý|Vietnamese voice for the assistant
Tải Giọng Việt|Download Vietnamese voice
Bản Đồ & Road Trip|Map & Road Trip
Màn hình Hành Trình là bản đồ|Drive screen is a map
Tự hiện bản đồ khi xe chạy|Show the map when driving
Bản đồ nằm bên|Map side
Trái|Left
Phải|Right
Độ sáng bản đồ|Map brightness
Hướng bản đồ khi chỉ đường|Map orientation while navigating
Nút tìm nhanh (Hành Trình)|Quick-search buttons (Drive screen)
Chạm để bật/tắt từng nút — kết quả hiện ngay trên bản đồ, đang chỉ đường thì tìm dọc đường|Tap to turn each button on/off — results show on the map; while navigating it searches along the route
Tự Động = Sáng ban ngày, Tối ban đêm (theo giờ mặt trời mọc/lặn)|Auto = light by day, dark at night (by sunrise/sunset)
Khoá bàn phím khi xe chạy|Lock keyboard while driving
Tắt = gõ địa chỉ lúc nào cũng được (mặc định)|Off = type an address any time (default)
Nhắc khi chạy quá tốc độ|Speeding alert
Chỉ nhắc khi biết chắc số giới hạn, quá 3 km/g, mỗi đoạn đường 1 lần|Only when the limit is known, more than 3 km/h over, once per road
Gọn, tự to khi gần chỗ rẽ|Compact, grows near a turn
Luôn lớn|Always big
Ẩn, chỉ đọc giọng|Hidden, voice only
Chạm vào băng khi đang chạy cũng đổi được|You can also tap the banner while driving
Nhắc camera tốc độ + vùng trường học|Speed camera + school zone alerts
Màn hình chờ|Idle screen
Kiểu màn hình chờ|Idle screen style
Hiện màn hình chờ sau|Show idle screen after
Khi đậu xe và lâu không đụng màn hình|When parked and the screen is untouched
Nền trời động|Animated sky
Mây trôi mượt khi đậu xe, đứng yên khi xe chạy|Clouds drift when parked, still when driving
Dự báo theo giờ|Hourly forecast
Giờ Việt Nam|Vietnam time
Hiện giờ Sài Gòn dưới ngày tháng|Show Saigon time under the date
Lịch hẹn|Appointments
Từ Google Calendar|From Google Calendar
Ngày âm lịch|Lunar date
Hình địa điểm|Place photo
Quyền & Kết Nối|Permissions & Connections
Cấp Quyền|Grant
Đã cấp|Granted
Chưa cấp|Not granted
Đã có|Installed
Chưa có|Missing
Vị trí (GPS)|Location (GPS)
Micro|Microphone
Bluetooth|Bluetooth
Cục OBD-II|OBD-II dongle
Đã nối|Connected
Chưa nối|Not connected
Chọn Cục OBD|Choose OBD dongle
Nguồn tốc độ|Speed source
GPS (mặc định)|GPS (default)
Hồ sơ xe|Vehicle profile
Nhắc thay nhớt|Oil change reminder
Nhắc bơm vỏ|Tyre pressure reminder
Dịu Mắt|Calm mode
Dịu mắt|Calm mode
Hiệu ứng mưa|Rain effect
Màn hình chào|Splash screen
Phiên bản|Version
Giới Thiệu|About
Thoát|Exit
1 phút|1 minute
3 phút|3 minutes
5 phút|5 minutes
10 phút|10 minutes
Kiểu đồng hồ|Clock style
HTC lật số|HTC flip
Lật số mini + 5 ngày|Mini flip + 5 days
Bảng sân bay|Airport board
Kim mặt kính|Glass analog
Số lớn tối giản|Big minimal
Đậu Xe|Park
Đang Chạy|Driving
Khu dân cư|Built-up area
Thị trấn|Town
Đường trường|Open road
Lên|Up
Xuống|Down
Phóng to theo màn hình DeX|Fit to the DeX screen
+ Thêm Giao Diện (31 kiểu)|+ More Themes (31 styles)
+ Thêm Nút|+ Add Button
. Tom's Car sẽ nhắc khi cần. Cần bạn thử trên Note 8.|. Tom's Car will remind you when needed. Please try it on the Note 8.
1 giây|1 s
3 giây|3 s
5 giây|5 s
350 kPa trước / sau|350 kPa front / rear
A · 2 ô|A · 2 boxes
Android (Anh-Úc)|Android (Australian)
Android = giọng Anh-Úc có sẵn trong máy · Piper = giọng tải về, giống nhau trên mọi máy|Android = the phone's Australian English voice · Piper = a downloaded voice, the same on every phone
App bản đồ chính|Main map app
App bản đồ, kiểu bản đồ, Nhà, Chỗ Làm, 3D|Map app, map style, Home, Work, 3D
B · Vòng cung|B · Arc
Biểu tượng dịch vụ|Service icons
Buồng lái theo giao diện|Cockpit follows the theme
Bài Hát|Songs
Báo Lỗi|Report
Báo lỗi nhanh|Quick bug report
Báo trước đường ray xe lửa|Railway crossing warning
Băng chỉ đường, chỉ làn, camera, kẹt xe, thiên tai, giá xăng|Direction banner, lanes, cameras, traffic, hazards, fuel prices
Băng gọi chỉ ghi "Cuộc gọi đến", tin nhắn chỉ ghi "Tin nhắn mới" — không hiện tên|Call banner only says "Incoming call", messages only "New message" — no names shown
Bảng chỉ làn (kiểu freeway Úc)|Lane guidance (Australian freeway style)
Bảng tốc độ (dưới La Bàn)|Speed panel (under the compass)
Bảng đỏ + tiếng ting khi vượt quá mức này|Red panel + a ding when over this much
Bấm "Trạm Xăng" để tìm trạm gần nhất|Tap "Fuel" to find the nearest station
Bấm vô thiết bị Bluetooth để mở phần Bluetooth của máy|Tap a Bluetooth device to open the phone's Bluetooth settings
Bấm ▶ để phát nhạc trong máy|Tap ▶ to play music on the phone
Bầu trời và chân trời|Sky and horizon
Bật luôn, không chờ cảm biến — dùng khi điện thoại nằm trong hộc mà màn hình bị nắng|Always on, without waiting for the sensor — for when the phone sits in a holder but the screen gets sun
Cam · điểm đến đỏ|Orange · red destination
Cho Phép Đọc Lịch|Allow Calendar Access
Chuyến Đi & Đậu Xe|Trips & Parking
Cháy, lũ, bão từ CFA, CFS và Sở Khí Tượng · báo khi gần hoặc trên đường đi · Khẩn cấp trên đường thì hỏi tìm đường tránh|Fires, floods, storms from CFA, CFS and the Bureau of Meteorology · warns when nearby or on your route · an Emergency on the route offers a detour
Chép khóa API của HERE rồi bấm Dán Khóa · chưa có thì dùng máy chủ miễn phí|Copy your HERE API key, then tap Paste Key · without one the free server is used
Chưa cho phép đọc lịch trong điện thoại|Calendar access not allowed yet
Chưa có chặng nào — chạy xe là app tự ghi.|No legs yet — the app records them as you drive.
Chưa lưu chỗ nào — bấm ⭐ ở Hay Đi / Gần Đây để lưu.|Nothing saved yet — tap ⭐ in Frequent / Recent to save.
Chưa lưu — bấm để đặt|Not saved — tap to set
Chưa sao lưu|Not backed up yet
Chưa thấy|Not found
Chưa thấy cục OBD|No OBD adapter found
Chạm vào bảng trên bản đồ cũng đổi kiểu|Tapping the panel on the map also changes the style
Chạy Thử|Start Demo
Chạy thử tại nhà|Demo drive at home
Chế Độ Nắng (bật tay)|Sun Mode (manual)
Chỉ khi bấm nút P|Only when I tap P
Chỉ với bản đồ Vector · máy yếu thì app tự tắt cho mượt|Vector map only · turned off automatically on slow phones
Chọn bài và đài|Choose songs and stations
Chọn file sao lưu Tom’s Car (máy cũ hoặc máy mới đều được)|Pick a Tom's Car backup file (from this phone or another)
Chọn là đổi ngay. Kiểu vẽ Gốc / Low-Poly áp dụng cho mọi giao diện; nhóm Low-Poly luôn vẽ Low-Poly.|Changes right away. Original / Low-Poly drawing applies to every theme; the Low-Poly group always draws Low-Poly.
Chọn một cảnh bên dưới là nền đổi sang low-poly · khi chỉ đường luôn hiện bản đồ|Pick a scene below to use a low-poly background · the map always shows while navigating
Chọn nguồn nghe|Choose a source
Chỗ hay đi|Frequent places
Chỗ đường ray cắt ngang đường (level crossing) — dữ liệu OpenStreetMap|Where a railway crosses the road (level crossing) — OpenStreetMap data
Cuộc Gọi & Tin Nhắn|Calls & Messages
CÁC CHẶNG GHÉ · 6|STOPS · 6
CÒN LẠI|REMAINING
Các câu có sẵn khi bấm ↩ Trả Lời trên băng tin nhắn|Ready-made replies when you tap ↩ Reply on a message banner
Cách mở app trên DeX và điện thoại|How apps open on DeX and the phone
Cảm biến ánh sáng của điện thoại thấy nắng chiếu thẳng → tương phản cao, chữ đậm, bảng đặc; hết nắng 30 giây mới trở lại|When the light sensor sees direct sun → high contrast, bold text, solid panels; back to normal 30 s after the sun is gone
Cảnh báo thiên tai (VIC + Nam Úc)|Hazard warnings (VIC + SA)
Cảnh chạy rất chậm khi xe chạy|Scene moves very slowly while driving
Cần bản 0.9.5 trở lên để Tom’s Car phát ngầm và xem thư viện|Needs version 0.9.5 or later for background play and the library
Cục OBD-II, hồ sơ xe, nhắc bảo dưỡng|OBD-II adapter, vehicle profile, service reminders
Danh sách bài và đài|Songs and stations
DeX Labs → "Buộc app thay đổi kích thước"|DeX Labs → "Force apps to resize"
DeX Labs: Buộc app thay đổi kích thước|DeX Labs: Force apps to resize
Dán Khóa|Paste Key
Dải mỏng|Thin strip
Dải sáng có mũi tên chạy theo hướng đi|A glowing band with arrows moving in the travel direction
Dẫn Đường & Cảnh Báo|Navigation & Alerts
Dịu Mắt khi xe chạy|Calm mode while driving
Dựa theo bộ biển của QLD TMR — CC BY 4.0|Based on the QLD TMR sign set — CC BY 4.0
Ghi chuyến đi|Record trips
Ghi chuyến, nhật ký, chỗ đậu xe, đồng hồ km|Trip recording, log, parking spot, odometer
Ghi chỗ đậu xe|Save parking spot
Ghi vị trí GPS, hướng bản đồ, câu chỉ đường… để gửi Claude sửa lỗi bản đồ · chỉ lưu trong máy|Records GPS, map heading, directions… to send to Claude for map fixes · kept on the phone only
Giá hiện theo loại này|Prices shown for this fuel
Giá xăng ở cây xăng|Fuel prices at stations
Giả lập xe chạy theo tuyến có sẵn (Deanside → M80) để coi chỉ làn, cảnh báo, giọng đọc|Simulates driving a set route (Deanside → M80) to check lanes, alerts and the voice
Giọng Nói & Trợ Lý|Voice & Assistant
Giọng Piper (tiếng Anh, chạy không cần mạng)|Piper voice (English, works offline)
Giọng Việt, giọng Anh, đọc chỉ đường, "Hey Tom"|Vietnamese voice, English voice, spoken directions, "Hey Tom"
Giọng có sẵn trong máy|Voices on the phone
Giọng tiếng Anh|English voice
Giọng tiếng Anh trong máy|English voice on the phone
Giọng tiếng Việt trong máy|Vietnamese voice on the phone
Giọng Úc (AU) đứng đầu · bấm là nghe thử|Australian (AU) voices first · tap to hear a sample
Giờ Sài Gòn trên thanh trên cùng và màn hình chờ|Saigon time on the top bar and the idle screen
Giờ · câu trợ lý nghe · độ chắc|Time · what the assistant heard · confidence
Gom ảnh màn hình + nhật ký lỗi + GPS 5 phút gần nhất thành 1 file để gửi Claude|Packs a screenshot + error log + the last 5 min of GPS into 1 file to send to Claude
Góc nghiêng tự động|Automatic tilt
Gửi Chuyến Đi|Send Trip
Gửi chuyến đi|Send trip
Gửi kèm khi báo lỗi|Included with bug reports
HERE (khi có khóa) · OSRM|HERE (with a key) · OSRM
HERE, VicTraffic, Servo Saver — mỗi khóa có trạng thái|HERE, VicTraffic, Servo Saver — each key shows its status
Heading up: the direction of travel is always at the top, like Google Maps · nút la bàn cũng đổi được|Heading up: the direction of travel is always at the top, like Google Maps · the compass button also switches it
HiAce Của Tom|Tom's HiAce
Hôm Nay|Today
KIỂU VẼ|DRAWING STYLE
Khoảng 2 giây · kêu khi mở app sau Thoát Hẳn (Chạy Nền rồi quay lại thì không kêu) · đang có nhạc thì nhạc nhỏ xuống một chút|About 2 s · plays when the app opens after a full exit (not when coming back from the background) · music dips a little if playing
Khoảng 2 tuần trước và sau Tết: màn hình chờ dùng kiểu Tết miền Nam|About 2 weeks before and after Tết: the idle screen uses the Southern Tết style
Khóa Dịch Vụ|Service Keys
Khóa HERE — tìm đường có kẹt xe|HERE key — routes that know the traffic
Khóa Servo Saver (giá xăng Victoria)|Servo Saver key (Victorian fuel prices)
Khóa VicTraffic (Sở Giao Thông Victoria)|VicTraffic key (Victorian Department of Transport)
Khôi Phục|Restore
Khôi phục từ file|Restore from a file
Không bao giờ hiện khi đang chỉ đường hoặc xe đang chạy|Never shown while navigating or driving
Không nối Bluetooth xe, không cắm DeX → không hiện cuộc gọi, tin nhắn|Not on the car's Bluetooth and not on DeX → no calls or messages shown
Không sạc|Not charging
Kiểu băng cuộc gọi tới|Incoming call banner style
Kiểu băng gọi, riêng tư, tự nhắn lại|Call banner style, privacy, auto-reply
Kiểu cũ|Classic
Kiểu giao diện, đồng hồ thanh trên, độ trong suốt, nắng, dịu mắt|Theme, top-bar clock, transparency, sun mode, calm mode
Kiểu icon bản đồ|Map icon style
Kiểu vẽ bản đồ|Map drawing type
Kiểu đồng hồ, âm lịch, lịch Công giáo, Tết, giờ VN|Clock style, lunar date, Catholic calendar, Tết, Vietnam time
Kéo qua trái cho thanh nhạc trong hơn, thấy bản đồ phía sau|Slide left for a more see-through music bar that shows the map behind
Kéo thanh cam (buông tay tự hít vào nấc) · chạm 2 lần để đổi nhanh 2 cỡ hay dùng · đang chạy vẫn kéo được|Drag the orange bar (snaps to a step) · double-tap to switch between 2 favourite sizes · works while driving
Kêu cả khi máy để Rung / Im Lặng|Play even on Vibrate / Silent
Kẹt xe, tai nạn trên bản đồ|Traffic and crashes on the map
La bàn — về vị trí xe, theo hướng xe chạy|Compass — back to the car, heading up
Logo + phiên bản · chạm để vào sớm|Logo + version · tap to skip
Logo hãng|Brand logos
Loại xăng|Fuel type
Lượt HERE Traffic tháng này|HERE Traffic calls this month
Lần gọi gần đây|Recent wake-ups
Lễ hôm nay · mùa phụng vụ · màu áo lễ — hiện dưới đồng hồ màn hình chờ|Today's feast · liturgical season · vestment colour — shown under the idle clock
LỊCH HẸN|APPOINTMENTS
Lịch|Calendar
Lịch Công giáo|Catholic calendar
Lời Bài Hát|Lyrics
Miễn phí 5.000 lượt/tháng — app chỉ hỏi khi đang chạy, 4 phút/lần, tới 4.800 thì tự ngưng|Free for 5,000 calls a month — asked only while driving, every 4 min, stops by itself at 4,800
MÀU TRỤ XE + TAPLÔ|PILLAR + DASH COLOUR
Màn Hình Chờ|Idle Screen
Màn hình lúc tắt app|Screen when the app closes
Màu bản đồ (Sáng / Tối)|Map colours (Light / Dark)
Máy dầu · cổng OBD 16 chân|Diesel · 16-pin OBD port
Máy nóng hoặc hình giựt thì tạm tắt nhà 3D và đồi núi|When the phone runs hot or the picture stutters, 3D buildings and hills pause
Máy đang chạy|This device
Mũi tên từng làn, làn nên đi sáng lên · đường thiếu dữ liệu làn thì chỉ hiện bảng xanh|An arrow per lane, the lanes to use light up · roads without lane data show the green sign only
Mũi tên xe, điểm xuất phát, chặng ghé, điểm đến|Car arrow, start, stops, destination
Mẹo: nếu Waze không chịu phóng to, bật|Tip: if Waze will not go full size, turn on
Mọi lựa chọn, chỗ quen, lịch sử chuyến đi, các khóa → 1 file trong Tải Về (Download)|Every setting, saved places, trip history and keys → 1 file in Downloads
Mở Tom’s Car là phát tiếp bài / đài / tập podcast đang nghe dở (mặc định tắt)|Opening Tom's Car resumes the song / station / podcast you were on (off by default)
Mở app thì vào|Open the app on
Nghiêng 3D khi chạy|3D tilt while driving
Nghệ Sĩ|Artists
Nguồn nhạc|Music source
Nguồn nhạc, thanh nhạc, sóng nhạc|Music source, music bar, wave
Ngôn ngữ giọng chỉ đường|Voice language
Ngôn ngữ, giờ, đơn vị, mở app, nhạc chào, sao lưu, báo lỗi|Language, time, units, start-up, start-up sound, backup, bug report
Nhà 3D|3D buildings
Nhà giáo Việt Nam|Vietnamese Teachers' Day
Nhạc trong máy · nút trên vô lăng, tai nghe và màn hình khoá đều điều khiển được|Music on the phone · steering-wheel buttons, headsets and the lock screen all control it
Nhạc tự nhỏ lại trong lúc giọng chỉ đường nói|Music dips while the voice speaks
Nhật Ký Road Trip|Road Trip Log
Nhật ký Road Trip|Road Trip log
Nút Lớn|Big Buttons
NỀN MÀN HÌNH CHÍNH|MAIN SCREEN BACKGROUND
Nền tối và mờ hơn|Darker, softer background
Phát|Play
Pin thiết bị|Device battery
Quẹo trái, quẹo phải, bùng binh… bằng giọng Việt · tắt nhanh bằng nút 🔊 cạnh giờ tới|Turn left, turn right, roundabouts… spoken aloud · mute quickly with 🔊 next to the arrival time
Ra khỏi xe là giấu hết|Hide everything when out of the car
Sao Lưu|Back Up
Sao lưu cài đặt|Back up settings
Sau màn hình chào · app tự mở lại sau sự cố thì về đúng màn hình đang xem|After the splash · after a crash the app reopens on the screen you were on
Sóng thấp hay cao lên trong thanh nhạc|How tall the wave is in the music bar
Sóng ở mép dưới thanh nhạc|Wave along the bottom of the music bar
Số tốc độ, bảng tốc độ, nhắc quá tốc độ|Speed numbers, speed panel, speeding alerts
Thanh tác vụ DeX|DeX taskbar
Theo AS 1742.6 (nền xanh, hình trắng)|To AS 1742.6 (blue background, white symbol)
Theo app = đổi app sang English thì giọng cũng nói tiếng Anh · có nút đổi nhanh trên màn hình chỉ đường|Follow app = switching the app to English makes the voice speak English too · quick switch button on the navigation screen
Thiết Bị Đang Kết Nối|Connected Devices
Thiết bị đang kết nối|Connected devices
Thoát Tom's Car|Exit Tom's Car
Thoát chương trình|Exit the app
Thu gọn Workspace|Collapse Workspace
Thu gọn bảng|Collapse panel
Thái Sơn (male)|Thái Sơn (male)
Tháng sau|Next month
Tháng trước|Previous month
Thêm chặng|Add stop
Thêm lựa chọn|More options
Thêm — Nhật Ký chuyến đi|More — trip log
Thông tin app|About the app
Thư Mục|Folders
Thời gian ước tính theo đường, chưa tính kẹt xe.|Estimated time from the roads, not counting traffic.
Thời tiết nơi đến|Weather at destination
Thời tiết: đang lấy|Weather: loading
Thục Đoan (female)|Thục Đoan (female)
Thử 1 app (phóng to hết)|Try 1 app (full size)
Tin nhắn mới dùng cùng kiểu|New messages use the same style
Tiến độ chuyến — bấm xem nhật ký|Trip progress — tap for the log
Tom's Car (có sẵn)|Tom's Car (built in)
Tom’s Car: nhạc trong máy, radio, podcast có sẵn trong app · hoặc điều khiển app nhạc khác|Tom's Car: music on the phone, radio and podcasts built in · or control another music app
Trang web chính thức của từng hãng|Each brand's official website
Trên ô giờ tới: trời lúc Tom tới nơi|On the arrival box: the weather when you arrive
Trăng khuyết|Crescent moon
Trước (0.9.0)|Before (0.9.0)
Trời đổi màu theo giờ, sương mờ phía xa khi nghiêng bản đồ|The sky changes with the time of day, haze in the distance when the map tilts
Trợ lý giọng nói (sẵn sàng)|Voice assistant (ready)
Tìm trong Cài Đặt|Search Settings
🔍 Tìm trong Cài Đặt|🔍 Search Settings
Tìm đường|Routing
Tòa nhà nổi khối · nhà gần xe hoặc che đường tự mờ đi|Buildings stand up in 3D · buildings near the car or over the route fade out
Tạo chuyến mới|New trip
Tải Giọng Piper|Download Piper Voice
Tắt = cảnh đứng yên khi xe chạy (đỡ nhức mắt)|Off = the scene stays still while driving (easier on the eyes)
Tắt thì máy để Rung hoặc Im Lặng sẽ không kêu|Off = silent when the phone is on Vibrate or Silent
Tốc Độ|Speed
Từ Servo Saver (Victoria) · giá trễ 24 tiếng · cần Khóa Servo Saver|From Servo Saver (Victoria) · prices 24 hours old · needs a Servo Saver key
Tự chọn (Úc)|Automatic (Australian)
Tự giảm 3D khi máy yếu|Ease off 3D on slow phones
Tự phát tiếp khi lên xe|Resume playing in the car
Tự đổi cảnh theo vùng|Change scene by area
Tự đổi khi nắng gắt|Switch in strong sun
Tự đổi sang kiểu Tết|Switch to the Tết style
Tự động|Automatic
Tự động: chạy rồi dừng hơn 3 phút là ghi · Chỉ khi bấm: menu ⋯ › 🅿 Đậu Xe Ở Đây|Automatic: saved after driving and stopping for over 3 min · Only when I tap: menu ⋯ › 🅿 Park Here
Vector © OpenFreeMap · kiểu cũ © Esri · Địa Hình © OpenTopoMap · Vệ Tinh © Esri|Vector © OpenFreeMap · classic © Esri · Terrain © OpenTopoMap · Satellite © Esri
Vector: chữ luôn đứng thẳng, xoay mượt, nghiêng 3D · Kiểu cũ: dùng được bản đồ offline đã tải · đổi xong mở lại app|Vector: labels stay upright, smooth rotation, 3D tilt · Classic: works with downloaded offline maps · reopen the app after changing
Viền mảnh đều 4 cạnh; tắt = không viền (mặc định)|A thin edge on all 4 sides; off = no edge (default)
Viền sáng chạy (màn hình chính)|Moving edge light (main screen)
Viền sáng trên màn hình chờ|Edge light on the idle screen
Vuốt để đổi tháng · số đỏ = ngày nghỉ · xanh lá = lễ Úc · hồng = lễ Việt|Swipe to change month · red = holiday · green = Australian holiday · pink = Vietnamese holiday
Vượt bao nhiêu mới báo|Alert when over by
Về Hành Trình|Back to Journey
Vệ Tinh nhẹ khi chạy nhanh|Light satellite at speed
Trong phố nghiêng ít, lên freeway nghiêng nhiều, gần chỗ rẽ tự phóng to|Less tilt in town, more on freeways, zooms in near turns
Xanh dương|Blue
Xem cả năm|Whole year
Xem trước|Preview
Áp suất vỏ (bơm nguội)|Tyre pressure (cold)
Âm lượng giọng chỉ đường|Voice volume
ĐANG CHẠY TRÊN|NOW ON
ĐANG DÙNG|IN USE
ĐI ĐÂU?|WHERE TO?
Đang dùng Vệ Tinh mà chạy trên 80 km/g hoặc xem cả tuyến thì tạm dùng bản đồ thường cho nhẹ máy|On Satellite above 80 km/h or when viewing the whole route, the normal map is used for a while to keep things smooth
Đang lấy…|Loading…
Đang tải…|Loading…
Đi qua thành phố, ngoại ô, đồng quê, rừng, biển… cảnh tự đổi (cảnh Low-Poly)|Through city, suburbs, country, forest, coast… the scene changes by itself (Low-Poly scenes)
Đóng lịch|Close calendar
Đóng sẵn trong app lúc build|Packed into the app at build time
Đăng ký miễn phí ở opendata.transport.vic.gov.au (mục API tokens), chép khóa rồi bấm Dán Khóa|Register free at opendata.transport.vic.gov.au (API tokens), copy the key, then tap Paste Key
Bấm giữ thanh nhạc (hoặc đĩa) nửa giây rồi kéo đi đâu cũng được · thả gần mép tự hít vô|Hold the music bar (or disc) for half a second, then drag it anywhere · drop near an edge and it snaps in
Chưa cấp quyền đọc bài đang phát — bấm để cấp|No permission to read what is playing — tap to allow
Chạy thử ngay, không cần mở lại app|Try it now without reopening the app
Chọn là thấy liền ở khung xem trước|Shows right away in the preview
Dưới 3 giây · chạm bất cứ đâu để bỏ qua · mở lại trong 5 phút thì chạy bản ngắn · Tắt = màn hình chào kiểu cũ|Under 3 seconds · tap anywhere to skip · reopened within 5 minutes plays the short one · Off = the old logo screen
Dải cực quang|Aurora
Giao diện thanh nhạc|Music bar style
Gỗ & đồng|Wood & copper
Hiện tất cả nút tìm nhanh|Show all quick-search buttons
Hiệu ứng sóng|Wave effect
Hoặc chạm 2 lần vào chỗ trống trên thanh nhạc · chạm 2 lần vào đĩa để mở lại · đang chỉ đường thì tự thu|Or double-tap an empty spot on the music bar · double-tap the disc to open it again · folds by itself while navigating
Hạt sáng|Glowing dots
Kính mờ|Frosted glass
Ngẫu nhiên|Random
Nói lời chào khi mở app|Say a greeting when the app opens
Nút phóng to / thu nhỏ (+ −)|Zoom buttons (+ −)
bấm giữ để đổi giao diện|hold to change the theme
bấm giữ để bật/tắt Hey Tom|hold to turn Hey Tom on/off
Sóng biển|Sea waves
Sóng chạy đều, không theo nhịp nhạc · xe chạy thì sóng chậm lại|Waves move evenly, not to the beat · they slow down while driving
Sóng lụa|Silk waves
Theo màu bìa|Album colour
Thu gọn nút tìm nhanh|Fold the quick-search buttons
Thu thanh nhạc thành đĩa|Fold the music bar into a disc
Tiếng "tách" đề máy, tiếng chim kookaburra cười|Engine-start click, kookaburra laugh
Tiếng của hiệu ứng mở app|Opening effect sounds
Tom's Car: logo đèn pha, đồng hồ đề máy, bản đồ bay xuống · Úc: kangaroo, koala, kookaburra, biển vàng, hoa wattle, hoàng hôn · ngày Tết, Noel, ANZAC tự đổi|Tom's Car: headlight logo, engine-start gauge, map flies down · Australia: kangaroo, koala, kookaburra, yellow sign, wattle, sunset · Tết, Christmas and ANZAC Day switch by themselves
chạm phát/dừng, chạm 2 lần mở thanh nhạc, vuốt đổi bài, bấm giữ để dời|tap play/pause, double-tap opens the music bar, swipe changes song, hold to move
Tất cả nút tìm nhanh|All quick-search buttons
Tắt sóng|No waves
Tắt sẵn cho gọn — phóng to/thu nhỏ bằng 2 ngón tay hoặc chạm 2 lần trên bản đồ|Off by default to keep it tidy — zoom with two fingers or double-tap the map
Tối đặc|Solid dark
Ví dụ "Chào buổi sáng Tom, 22 độ" — mặc định tắt|For example "Good morning Tom, 22 degrees" — off by default
Vạch equalizer|Equalizer bars
Vị trí thanh nhạc và đĩa|Music bar and disc position
Đầy đủ|Full
Chỗ mặc định|Default spot
Đã dời chỗ|Moved
Đặt Lại Vị Trí|Reset Position
Đặt lại vị trí thanh nhạc|Reset music bar position
Xem Thử|Preview
Xem thử hiệu ứng mở app|Preview the opening effect
Hiệu ứng mở app|Opening effect
Kiểu mở app|Opening style
Theo giao diện app|App theme
Giao diện thanh nhạc|Music bar style
Đã đưa thanh nhạc và đĩa về chỗ cũ|Music bar and disc are back in their usual spots
Chỗ đó bị che — thả chỗ khác nha|That spot is covered — drop it somewhere else
Bài kế ⏭|Next song ⏭
⏮ Bài trước|⏮ Previous song
Đang nghe đài nào thì mới lưu được|Play a station first, then save it
6 nút nhớ đài — bấm để nghe, bấm giữ để lưu đài đang nghe|6 station buttons — tap to listen, hold to save the station playing now
Đổi giao diện|Change theme
Dạ, mở bảng giao diện nè|OK, opening themes
▦ Workspace|▦ Workspace
Đã bật nghe "Hey Tom"|"Hey Tom" listening is on
Lịch bloc|Tear-off calendar
Đèn Nixie|Nixie tubes
Táp-lô xe|Dashboard
Thổ dân Úc|Aboriginal art
Cờ Úc|Australian flag
Áo vàng (nam)|Gold jersey (men)
Áo vàng (nữ)|Gold jersey (women)
Thái Sơn (nam)|Thái Sơn (male)
Thái Sơn (male)|Thái Sơn (male)
nhạc|music
BẤM MỘT NÚT ĐỂ TÌM|TAP A BUTTON TO SEARCH
Khóa lỗi|Key error
chờ chút sẽ hỏi lại|will retry shortly
Hỏi nhiều quá|Too many requests
Đăng ký ở Service Victoria → Dán Khóa|Register at Service Victoria → Paste Key
Đường đi nổi|Raised route line
Đường đổi màu cam/đỏ khi chậm/kẹt · biểu tượng tai nạn, làm đường, chặn đường · giọng báo trước · có đường nhanh hơn thì hỏi|Roads turn orange/red when slow/jammed · icons for crashes, roadworks, closures · spoken warnings · offers a faster route
Đảo Nhỏ|Small Island
Để Sau|Later
Địa hình nổi + bóng đồi · xài thêm chút dữ liệu mạng|Raised terrain + hill shading · uses a little more data
Đồi núi 3D|3D hills
Đổi Workspace|Switch Workspace
Đổi bên bản đồ|Swap map side
Độ cao sóng nhạc|Wave height
Độ mờ bảng|Panel opacity
Độ trong suốt thanh nhạc|Music bar transparency
Độ đậm sóng nhạc|Wave strength
↻ Thử Lại|↻ Try Again
Chưa có khóa|No key yet
Chưa gửi|Not sent
Chưa tải|Not downloaded
Đã tải|Downloaded
Đang tải|Downloading
＋ Thêm Chặng|＋ Add Stop
Xoá Khóa|Delete Key
Theo App|Follow App
Tháng 11|November
— bấm để xem trên bản đồ| — tap to see on the map
Âm lượng nhạc|Music volume
Chuyến này: |This trip: 
Nghỉ chân sau |Rest break in 
Thời tiết: |Weather: 
Khẩu hiệu|Slogan
bấm để xem trên bản đồ|tap to see on the map
chạm để xem lịch|tap for the calendar
chạm để đổi kiểu bảng|tap to change the panel style
chạm xem chuyến hôm nay|tap for today's trips
kèm chuyến trước|with the previous trip
chuyến đi bắt đầu và chuyến về kết thúc ở đây|trips start here and return trips end here
bấm "Chuyến" trên Road Trip để đổi|tap "Trip" on Road Trip to change
bấm xem nhật ký|tap for the log
Mỗi lần chạy rồi đậu xe hơn 10 phút là một chặng|Each drive followed by more than 10 min parked is one leg
km đo bằng GPS, so với km ước tính trên tuyến.|km measured by GPS, compared with the estimated km on the route.
TRẠM XĂNG|FUEL
KHÔNG TÌM ĐƯỢC (MẤT MẠNG?)|NOT FOUND (NO NETWORK?)
BẤM THỬ LẠI|TAP TO RETRY
màu sóng theo hình bìa album|wave colour follows the album art
chưa hiểu, bạn nói lại nha|didn't catch that, please say it again
gõ rõ hơn (vd "Sydney NSW")|type it more fully (e.g. "Sydney NSW")
kiểm tra lại khóa|check the key
+ Chặng Ghé|+ Stop
+ Thêm Chặng|+ Add Stop
+ Thêm điểm dừng — gõ tên chỗ|+ Add a stop — type a place
+ Tạo|+ Create
. Không tự đọc to — muốn nghe thì nói "Hey Tom, đọc tin nhắn".|. Not read aloud — to hear it, say "Hey Tom, read messages".
7 NGÀY TỚI|NEXT 7 DAYS
App Vừa Bị Tắt Bất Ngờ|The App Closed Unexpectedly
App vừa bị tắt bất ngờ|The app closed unexpectedly
App nhạc này không cho xem danh sách|This music app does not share its list
Boxing Day (nghỉ bù)|Boxing Day (substitute)
Christmas Day (nghỉ bù)|Christmas Day (substitute)
Buộc app thay đổi kích thước|Force apps to resize
Báo số sai|Report wrong number
Bạn Bè|Friends
Bản đồ OpenStreetMap · kéo để dời, hai ngón để phóng to|OpenStreetMap · drag to move, two fingers to zoom
Bản đồ kiểu cũ|Classic map
Bản đồ sẽ tự theo xe sau 10 giây|The map follows the car again in 10 s
Bấm Xoá lần nữa để xoá chuyến |Tap Delete again to delete trip 
Bấm "Xoá Hết" lần nữa để xoá thật|Tap "Delete All" again to really delete
Bấm biển chặng xem chi tiết · chạm 2 lần để phóng tới · cuộn chuột / + − để phóng to|Tap a stop sign for details · double-tap to fly there · scroll / + − to zoom
Bấm vô kênh để xem tập · ⬇ Tải từng tập hoặc ⬇ Tải Tất Cả (10 tập mới nhất) · tự xoá sau 3 ngày|Tap a show to see episodes · ⬇ download one or ⬇ Download All (10 newest) · deleted after 3 days
Bấm để thử lại|Tap to try again
Bấm để thử lại · cần Tom’s Jukebox 0.9.6 trở lên|Tap to try again · needs Tom's Jukebox 0.9.6 or later
Bật ghi nhật ký|Turn on the log
Bật nhạc|Play music
Bật riêng tư|Privacy on
Bật đọc chỉ đường|Turn on spoken directions
Tắt đọc chỉ đường|Turn off spoken directions
Bắt Đầu Chuyến|Start Trip
Bỏ qua chuyến này|Skip this trip
Bộ nhớ tạm đang trống — chép khóa HERE trước|The clipboard is empty — copy the HERE key first
Bộ nhớ tạm đang trống — chép khóa Servo Saver trước|The clipboard is empty — copy the Servo Saver key first
Bộ nhớ tạm đang trống — chép khóa VicTraffic trước|The clipboard is empty — copy the VicTraffic key first
CUỘC GỌI ĐẾN|INCOMING CALL
Chia Đều|Split Evenly
Chuyển sang nhạc trong máy?|Switch to music on the phone?
Cháy|Fire
Chép|Copy
Chưa có GPS — chờ chút rồi bấm Thử Lại|No GPS yet — wait a moment, then tap Try Again
Chưa có GPS — đang hiện kết quả lần trước|No GPS yet — showing the last results
Chưa có bài yêu thích — bấm ★ bên cạnh bài|No favourite songs yet — tap ★ next to a song
Chưa có bản thâu — đang nghe radio thì bấm ⏺ trên thanh nhạc|No recordings yet — while listening to radio, tap ⏺ on the music bar
Chưa có chuyến nào — chạy xe rồi đậu hơn 3 phút là app tự ghi.|No trips yet — drive, then park for over 3 min and the app records it.
Chưa có chỗ nào trong 8 ngày qua.|No places in the last 8 days.
Chưa có giọng Tiếng Việt — vào Cài Đặt → Trợ Lý → Tải Giọng Việt|No Vietnamese voice yet — go to Settings → Voice → Download Vietnamese Voice
Chưa có tuyến đường để tải|No route to download yet
Chưa có vị trí GPS|No GPS position yet
Chưa có đài yêu thích — bấm ★|No favourite stations yet — tap ★
Chưa ghi chỗ đậu xe nào — đậu hơn 3 phút là app tự ghi|No parking spot saved — park for over 3 min and the app saves it
Chưa ghi chỗ đậu xe — bấm 🅿 Đậu Xe Ở Đây|No parking spot saved — tap 🅿 Park Here
Chưa hỏi được — không có mạng?|Could not ask yet — no network?
Chưa lấy được danh sách tập|Could not load the episodes
Chưa lấy được thời tiết — cần mạng và vị trí GPS.|No weather yet — needs network and GPS.
Chưa nối được Tom’s Jukebox|Could not connect to Tom's Jukebox
Chưa nối — mở máy xe để nối|Not connected — start the car to connect
Chưa phát bài nào — chọn bài ở tab Bài Hát|Nothing played yet — pick a song in the Songs tab
Chưa theo dõi kênh nào — mở một kênh rồi bấm ☆ Theo Dõi|Not following any shows — open one and tap ☆ Follow
Chưa theo dõi podcast nào trong Tom's Jukebox|Not following any podcasts in Tom's Jukebox
Chưa thấy nhạc trong máy (cần cho phép đọc nhạc)|No music found on the phone (music access needed)
Chưa tải tập nào|No episodes downloaded
Chưa đọc được thư viện Tom's Jukebox|Could not read the Tom's Jukebox library
Chạm một chỗ để thêm vào chuyến|Tap a place to add it to the trip
Chạy Tiếp|Keep Going
Chạy vài bữa là app biết Tom hay đi đâu.|After a few days of driving the app learns where you usually go.
Chặng kế chưa có toạ độ|The next stop has no coordinates
Chặng này: chưa chạy|This leg: not started
Chặng về: đảo ngược chặng đi + thêm từ danh sách|Return leg: the outbound leg reversed + added from the list
Chế Độ Riêng Tư: đang bật|Privacy Mode: on
Chế Độ Riêng Tư: đã giấu tên và thông tin khách · không đọc tên ra loa|Privacy Mode: names and customer details hidden · names not read aloud
Chỉ lưu trong máy này|Kept on this phone only
Chỉ Đường|Directions
Chỉ đường tới …|Directions to …
Chọn Từ Thư Viện|Pick From Library
Chọn tối đa 3 ô — app hoặc widget|Pick up to 3 boxes — apps or widgets
Chọn ít nhất 1 app|Pick at least 1 app
Chỗ ghé|Stop
Chỗ này|This place
Chỗ này cách tuyến đường quá xa (hơn 150 km)|This place is too far from the route (over 150 km)
Chỗ xuất phát|Start
Chỗ đậu xe|Parking spot
Chụp Hình Chỗ Này|Take a Photo Here
Chữ vừa chép không giống khóa HERE — chép lại khóa rồi bấm Dán Khóa|The copied text does not look like a HERE key — copy the key again, then tap Paste Key
Chữ vừa chép không giống khóa Servo Saver — chép lại rồi bấm Dán Khóa|The copied text does not look like a Servo Saver key — copy it again, then tap Paste Key
Chữ vừa chép không giống khóa VicTraffic — chép lại rồi bấm Dán Khóa|The copied text does not look like a VicTraffic key — copy it again, then tap Paste Key
CÁCH CHIA MÀN HÌNH|SCREEN SPLIT
Cài Đặt → Chung|Settings → General
Các Chuyến|Trips
Cách chia — kéo thanh giữa để chỉnh|Split — drag the middle bar to adjust
Câu Trả Lời Nhanh|Quick Replies
Còn bao xa|How far
Cả ngày|All day
Cảnh báo Khẩn cấp nằm trên đường đi — tìm đường tránh?|An Emergency warning is on your route — find a detour?
Cần Tom's Jukebox 0.9.5 trở lên — mở Jukebox một lần rồi bấm lại|Needs Tom's Jukebox 0.9.5 or later — open Jukebox once, then tap again
Cần Tom’s Jukebox 0.9.5 để xem thư viện ngay đây|Needs Tom's Jukebox 0.9.5 to show the library here
Cần có mạng|Needs a network
Danh sách phát / album chọn bên app nhạc|Playlists / albums are chosen in the music app
Dạ, chưa có đường nào để đổi|There is no other route to switch to
Dạ, chỉ thâu được khi nghe radio trong Tom’s Car|Recording only works while listening to radio in Tom's Car
Dạ, mở danh sách podcast|OK, opening podcasts
Dừng chỉ đường|Stop navigation
Dừng chỉ đường?|Stop navigation?
Dữ liệu VicTraffic lạ — báo Claude|Unexpected VicTraffic data — tell Claude
Dự báo thời tiết|Weather forecast
Gia Đình|Family
Giải phóng miền Nam|Reunification Day
Giọng chỉ đường: English|Voice: English
Giọng chỉ đường: Tiếng Việt|Voice: Vietnamese
Giỗ Tổ Hùng Vương|Hùng Kings' Festival
Gõ chỗ muốn tới trước nha|Type where you want to go first
Gõ nơi tới trước nha|Type the destination first
Gõ tên kênh podcast để tìm|Type a podcast name to search
Gõ tên/địa chỉ hoặc dán link|Type a name/address or paste a link
GỌN, TỰ TO KHI GẦN CHỖ QUẸO|COMPACT, GROWS NEAR A TURN
Gọi …|Call …
Gửi Báo Lỗi|Send Bug Report
Hey Tom, phát…|Hey Tom, play…
Hey Tom, tìm…|Hey Tom, find…
Hey Tom, đi tới…|Hey Tom, go to…
Hey Tom, đọc tin nhắn|Hey Tom, read messages
Hiện thanh tác vụ DeX|Show the DeX taskbar
Hoặc dán link Google Maps|Or paste a Google Maps link
HÔM NAY · THEO GIỜ|TODAY · HOURLY
Hướng Bắc lên trên|North up
Theo hướng xe chạy|Heading up
KIỂU CHÍNH|MAIN STYLE
Khoá gõ khi xe chạy — nói "Hey Tom, phát…"|Typing is locked while driving — say "Hey Tom, play…"
Khách Hàng|Customers
Không có bài|No songs
Không có lịch hẹn|No appointments
Không hiện băng — chỉ đọc giọng "Quẹo trái vô Nova Avenue"|No banner — voice only: "Turn left onto Nova Avenue"
Không nghe rõ — bấm mic thử lại|Didn't hear clearly — tap the mic to try again
Không thấy đài|No stations found
Không thấy — thử chữ khác|Nothing found — try other words
Không tên|No name
Không tìm thấy — thử gõ thêm tên vùng (vd Parafield Gardens SA)|Not found — try adding the area (e.g. Parafield Gardens SA)
Không tìm được (mất mạng?) — bấm Thử Lại|Not found (no network?) — tap Try Again
Không tìm được đường (mất mạng?) — thử lại|No route found (no network?) — try again
Không tìm được đường — kiểm tra mạng rồi thử lại|No route found — check the network and try again
Không tải được danh mục — kiểm tra mạng|Could not load the list — check the network
Không đọc được chỗ trong link này|Could not read a place from this link
Kéo để chỉnh âm lượng|Drag to change the volume
Kéo để dời · xe chạy thì 10 giây sau tự về Theo Xe|Drag to move · while driving it returns to Follow Car after 10 s
Kênh Tom theo dõi|Shows you follow
Kênh tin tức|News channels
Kẹt xe|Traffic jam
La bàn|Compass
Làm đường|Roadworks
Lái Đêm|Night Drive
Lên đường dẫn|Take the ramp
Lưu Chỗ Đang Đứng|Save Where I Am
Lưu Workspace|Save Workspace
Lưu ý|Advice
Lễ Phật Đản|Vesak
Lịch Google|Google Calendar
Lời từ LRCLIB · tự cuộn theo bài|Lyrics from LRCLIB · scrolls with the song
Miền quê|Countryside
Muốn chỉ bỏ qua chuyến này thì bấm ⊘ thay vì xoá.|To just skip this trip, tap ⊘ instead of deleting.
Màn Hình Gọn|Compact Screen
Mình sắp tới rồi|Almost there
Mạng chậm — không tìm được|Slow network — nothing found
Mạng chậm — không đọc được link|Slow network — could not read the link
Mạng chậm — đang thử lại…|Slow network — trying again…
Mất mạng — đang hiện kết quả lần trước|No network — showing the last results
Mở máy để nối OBD|Start the car to connect OBD
Mở đài …|Play station …
NHẬT KÝ CHUYẾN ĐI|TRIP LOG
NHẮC NGHỈ CHÂN|REST REMINDER
Ngoại ô|Suburbs
Ngày nghỉ|Holiday
Ngập nước|Flooding
Nhà vệ sinh công cộng|Public toilets
Nhạc Xưa|Oldies
Nhạc tự nhỏ lại trong lúc nghe · "tít" nhẹ khi bắt đầu|Music dips while listening · a soft beep when it starts
Nhập làn|Merge
Nhật ký đang tắt.|The log is off.
Nhỏ lại 10%|10% quieter
To lên 10%|10% louder
Nhỏ tiếng|Quieter
Năm sau|Next year
Năm trước|Previous year
OBD-II · đã nối|OBD-II · connected
OK, cảm ơn|OK, thanks
PHÍA TRƯỚC TRÊN ĐƯỜNG ĐANG CHẠY|AHEAD ON THIS ROAD
Phải Lớn|Right Large
Trái Lớn|Left Large
Phụ nữ Việt Nam|Vietnamese Women's Day
Quay đầu|Make a U-turn
Quẹo gắt qua phải|Sharp right
Quẹo gắt qua trái|Sharp left
Quẹo nhẹ qua phải|Slight right
Quẹo nhẹ qua trái|Slight left
Quẹo phải|Turn right
Quẹo trái|Turn left
Quốc Khánh|National Day
Quốc tế Lao động|International Workers' Day
Quốc tế Phụ nữ|International Women's Day
Ra khỏi bùng binh|Exit the roundabout
Radio qua mạng|Internet radio
Radio qua mạng · ~30–60 MB/giờ|Internet radio · ~30–60 MB/hour
Rằm Tháng Giêng|First Full Moon Festival
School Zone · giờ học|School Zone · school hours
Sắp Xếp Gọn|Tidy Up
Sửa Tên|Rename
THÊM|ADD
THÊM ĐIỂM DỪNG|ADD A STOP
Tai nghe / âm thanh xe|Headset / car audio
Tai nạn|Crash
Theo Dõi|Follow
Theo dõi và hành động|Watch and Act
Theo hướng xe: hướng chạy luôn ở phía trên, như Google Maps · nút la bàn cũng đổi được|Heading up: the direction of travel stays at the top, like Google Maps · the compass button also switches it
Thiết bị Bluetooth|Bluetooth device
Thiết bị USB|USB device
Thâu Radio|Record Radio
Thâu đài|Record station
Thêm Chặng|Add Stop
Thêm Giao Diện|More Themes
Thêm Từ Danh Sách|Add From List
Thêm từ danh sách|Add from list
Thêm bài bên Tom’s Jukebox|Add songs in Tom's Jukebox
Thêm nhạc trong Tom's Jukebox|Add music in Tom's Jukebox
Thôi|Cancel
Thư viện Tom’s Jukebox|Tom's Jukebox library
Tom's Car đã tự mở lại. Bấm Gửi Báo Lỗi để gửi lý do cho Tom's Technology Solutions (không kèm dữ liệu riêng).|Tom's Car reopened by itself. Tap Send Bug Report to send the reason to Tom's Technology Solutions (no personal data included).
Trên DeX: mở Cài đặt → Samsung DeX → DeX Labs → bật "Buộc app thay đổi kích thước"|On DeX: open Settings → Samsung DeX → DeX Labs → turn on "Force apps to resize"
Trăng hạ huyền|Last quarter
Trăng lưỡi liềm|Crescent
Trăng non|New moon
Trăng thượng huyền|First quarter
Trăng tròn|Full moon
Tên Workspace|Workspace name
Tên chuyến|Trip name
Tên mới|New name
Tìm app|Find app
Tìm app trong máy (vd: spo)|Find an app on the phone (e.g. spo)
Tìm trạm xăng gần nhất|Find the nearest fuel station
Tạm dừng vì có cuộc gọi|Paused for a call
Tạo Chuyến|Create Trip
Tạo Workspace|Create Workspace
Tập đã tải tự xoá sau 3 ngày · ⏮ lùi 15 giây · ⏭ tới 30 giây|Downloaded episodes are deleted after 3 days · ⏮ back 15 s · ⏭ forward 30 s
Tắt ghi nhật ký|Turn off the log
Tắt nhạc|Stop music
Tết Dương Lịch|New Year's Day
Tết Nguyên Đán · Mùng 1|Lunar New Year · Day 1
Tết · Mùng 2|Tết · Day 2
Tết · Mùng 3|Tết · Day 3
Tết Đoan Ngọ|Double Fifth Festival
Tối gọi lại nhé|I'll call you tonight
Tự chuyển đang tắt (Cài Đặt → Chung) — bấm Vào Ngay|Auto-switch is off (Settings → General) — tap Go Now
Tự vào Hành Trình sau 4 giây — không cần bấm|Goes to Journey after 4 s — no need to tap
Vào Hành Trình|Go to Journey
Ví dụ lệnh (bấm thử được):|Example commands (tap to try):
Vô ACT: qua xe cứu thương/cảnh sát đang đậu chớp đèn phải chạy 40 km/h.|Entering ACT: pass stopped emergency vehicles with flashing lights at 40 km/h.
Vô New South Wales: qua xe cứu thương/cảnh sát đang đậu chớp đèn phải chạy 40 km/h. Camera bắt dùng điện thoại khi lái.|Entering New South Wales: pass stopped emergency vehicles with flashing lights at 40 km/h. Cameras catch phone use while driving.
Vô Northern Territory: đường dài ít trạm xăng — đổ đầy trước khi đi.|Entering the Northern Territory: long roads with few fuel stops — fill up before you go.
Vô Queensland: QLD không đổi giờ mùa hè. Qua xe cứu thương/cảnh sát đang đậu chớp đèn phải chạy chậm lại.|Entering Queensland: QLD has no daylight saving. Slow down past stopped emergency vehicles with flashing lights.
Vô South Australia: giờ SA chậm hơn VIC 30 phút. Qua xe cứu thương/cảnh sát đang đậu chớp đèn chạy 25 km/h. Có trạm kiểm dịch trái cây tươi.|Entering South Australia: SA time is 30 min behind VIC. Pass stopped emergency vehicles with flashing lights at 25 km/h. There is a fruit fly checkpoint.
Vô Tasmania: có kiểm dịch trái cây/rau tươi.|Entering Tasmania: fresh fruit and vegetables are checked.
Vô Victoria: qua xe cứu thương/cảnh sát đang đậu chớp đèn phải chạy 40 km/h.|Entering Victoria: pass stopped emergency vehicles with flashing lights at 40 km/h.
Vô Western Australia: có trạm kiểm dịch, không mang trái cây/rau tươi. Giờ WA khác nhiều.|Entering Western Australia: there is a quarantine checkpoint, no fresh fruit or vegetables. WA time is very different.
Vô SA · −30 ph|Into SA · −30 min
Vô VIC · +30 ph|Into VIC · +30 min
Vùng trường học, chạy 40 cây số giờ|School zone, 40 kilometres an hour
Vùng:|Area:
Vật cản / nguy hiểm|Hazard on the road
Xe tôi ở đâu?|Where is my car?
Xe đang chạy — đậu xe rồi mới tạo chuyến mới|Driving — park before creating a new trip
Xe đang chạy: ẩn nội dung tin nhắn|Driving: message text hidden
Xem trước băng chỉ đường|Direction banner preview
Xoá Hẳn|Delete Forever
Xoá Hết|Delete All
Xoá Workspace|Delete Workspace
Xoá chuyến này|Delete this trip
Xoá chặng|Delete stop
Xoá thật?|Really delete?
Xuất phát|Start
XUẤT PHÁT|START
Ông Táo về trời|Kitchen Gods' Day
— (không xoá)|— (not deleted)
← Chỗ Đã Lưu|← Saved Places
↩ Trả Lời|↩ Reply
↺ Đặt lại|↺ Reset
▶ Phát Hết|▶ Play All
◀ Màn Hình Gọn|◀ Compact Screen
★ Đang Theo Dõi|★ Following
☆ Theo Dõi|☆ Follow
⭐ Theo Dõi|⭐ Follow
⚡ Đang sạc|⚡ Charging
✓ Bản đồ offline đã tải|✓ Offline map downloaded
✓ Đã thêm|✓ Added
✓ đã có|✓ already added
✓ đã ghé|✓ visited
⤮ Trộn Tất Cả|⤮ Shuffle All
⬇ Tải Tất Cả|⬇ Download All
⬇ Tải bản đồ offline|⬇ Download offline map
🅿 Chỗ Đậu Xe|🅿 Parking Spot
🅿 Đậu Xe Ở Đây|🅿 Park Here
🏠 Đặt Nhà / Chỗ Làm|🏠 Set Home / Work
🏫 Vùng trường học · 40 km/g|🏫 School zone · 40 km/h
👁 Xem trước — chạm bất kỳ chỗ nào để về Cài Đặt|👁 Preview — tap anywhere to go back to Settings
📒 Nhật Ký Chuyến Đi|📒 Trip Log
📷 Camera tốc độ phía trước|📷 Speed camera ahead
🔊 Đọc|🔊 Read
🔥 Cấm Đốt Lửa|🔥 Total Fire Ban
🕘 TÌM GẦN ĐÂY|🕘 RECENT SEARCHES
🕘 Xoá Lịch Sử Tìm|🕘 Clear Search History
＋ Từ Danh Sách|＋ From List
Đang tìm đường mới…|Finding a new route…
Đang tìm đường mới|Recalculating
Đã tới nơi|You have arrived
Đã dừng chỉ đường|Navigation stopped
Dạ, đã đổi đường|Route changed
Chặn đường|Road closed
Xe chết máy|Broken-down vehicle
Sự kiện|Event
Bão|Storm
Sự cố|Incident
Khẩn cấp|Emergency
camera tốc độ|speed camera
Đang chờ lần hỏi đầu…|Waiting for the first check…
Khóa bị từ chối|Key refused
● Đang chạy thử|● Demo running
`;
  const D = {}; RAW.split('\n').forEach((l) => { const i = l.indexOf('|'); if (i > 0) D[l.slice(0, i)] = l.slice(i + 1); });
  const PRE = [
    ['Tạm dừng: ', 'Paused: '], ['Đang phát: ', 'Playing: '], ['Đã lưu ', 'Saved '], ['Bấm giữ nút ', 'Hold button '], ['Nút ', 'Button '], ['Chào buổi sáng ', 'Good morning '], ['Chào buổi trưa ', 'Good afternoon '], ['Chào buổi chiều ', 'Good afternoon '], ['Chào buổi tối ', 'Good evening '],
    ['Dạ, đang chỉ đường tới ', 'OK, directions to '], ['Dạ, đang gọi ', 'OK, calling '], ['Dạ, đang mở ', 'OK, opening '], ['Dạ, đang tìm ', 'OK, searching for '], ['Dạ, mình không tìm thấy ', "Sorry, I couldn't find "], ['Dạ, xe đậu ở ', 'Your car is parked at '], ['Dạ, còn ', 'OK, '], ['Đã lưu Nhà: ', 'Home saved: '], ['Đã lưu Chỗ Làm: ', 'Work saved: '], ['Đã lưu: ', 'Saved: '], ['Đang lưu: ', 'Saved: '], ['Đã thêm điểm dừng: ', 'Stop added: '], ['Đã thêm vào chặng ghé: ', 'Added to stops: '], ['Đã thêm ', 'Added '],
    ['Đã nối · ', 'Connected · '], ['🏁 Đã tới ', '🏁 Arrived at '], ['Đang tìm trong ', 'Searching within '], ['Đang tìm ', 'Searching for '], ['Tới ', 'To '], ['Hẹn ', 'Appt '], ['Gió ', 'Wind '], ['Mưa ', 'Rain '],
    ['Mọc ', 'Rise '], ['Lặn ', 'Set '], ['Kiểu bản đồ: ', 'Map style: '], ['Đã chuyển sang ', 'Switched to '], ['Xe đậu ở ', 'Parked at '], ['Đang nối ', 'Connecting '], ['Nguồn: ', 'Source: '], ['Vùng hiện tại: ', 'Current region: '], ['Đã gửi qua ', 'Sent via '],
    ['Bắt Đầu · tới ', 'Start · to '], ['Chặng này: ', 'This leg: '], ['Chuyến này: ', 'This trip: '], ['Còn 10 phút là hết giờ đậu xe ', 'Parking time runs out in 10 min '], ['Có đường nhanh hơn ', 'Faster route '], ['Cảm giác ', 'Feels like '], ['Cảnh báo ', 'Warning '], ['Giờ này Tom hay đi ', 'Around now you often go to '], ['Hình như bạn đang chạy chuyến ', 'Looks like you are on the trip '], ['Khóa bị từ chối (', 'Key refused ('], ['Không tìm thấy "', 'Not found: "'], ['Mình nghe là "', 'I heard "'], ['Phía trước ', 'Ahead '], ['Sẽ nhắc trước 10 phút khi hết giờ ', 'Will remind you 10 min before time runs out '], ['Tom đang trên đường tới ', 'Tom is on the way to '], ['Trạm xăng gần nhất cách ', 'Nearest fuel station: '], ['Tải khoảng ', 'Download about '], ['VicTraffic trả lỗi ', 'VicTraffic error '], ['Vào vùng mới · ', 'New area · '], ['Tới bùng binh, ', 'At the roundabout, '], ['⏰ Nhắc lúc ', '⏰ Reminder at '], ['⏺ Đang thâu · ', '⏺ Recording · '], ['⚠ Có đoạn thu phí: ', '⚠ Toll road: '], ['Đường này có đoạn thu phí: ', 'This route has tolls: '], ['Quẹo trái vô ', 'Turn left onto '], ['Quẹo phải vô ', 'Turn right onto '], ['Đi thẳng vô ', 'Continue onto '], ['Chuyến đi Tom\'s Car ', 'Tom\'s Car trip '], ['Góp Ý Tom\'s Car ', 'Tom\'s Car feedback '], ['Tìm: "', 'Search: "'], ['Nghỉ sau ', 'Rest in '], ['Tốc độ ', 'Speed '], ['Chặng đi: ', 'Outbound leg: '], ['Chặng về: ', 'Return leg: '], ['Hôm nay: ', 'Today: '], ['Đồng hồ ', 'Clock '], ['Điện thoại ', 'Phone '], ['Tốc độ ', 'Speed '], ['Thành phố ', 'City '], ['ÂL ', 'Lunar '], ['Âm lịch ', 'Lunar ']
  ].sort((a, b) => b[0].length - a[0].length);
  const RX = [
    [/^(\d+) phút$/, '$1 min'], [/^(\d+) ph$/, '$1 min'], [/(\d+) phút nữa/g, '$1 min'], [/(\d+) phút trước/g, '$1 min ago'], [/(\d+) giờ trước/g, '$1 h ago'], [/(\d+) ngày trước/g, '$1 days ago'], [/(\d+) phút/g, '$1 min'], [/(\d+) giờ (\d+) ph(?![a-zà-ỹ])/g, '$1 h $2 min'], [/(\d+) giờ SA/g, '$1 SA time'], [/(\d+) giờ VIC/g, '$1 VIC time'], [/(\d+) giờ(?![a-zà-ỹ])/g, '$1 h'], [/(\d+) ph(?![a-zà-ỹ])/g, '$1 min'],
    [/^Nghỉ chân sau (.+)$/, 'Rest break in $1'], [/\b(\d+)g(\d\d)\b/g, '$1h$2'], [/^Tải 1 lần \(khoảng (\d+) MB\) qua Wi-Fi rồi chạy offline$/, 'Download once (about $1 MB) over Wi-Fi, then it works offline'], [/(\d+) câu\b/g, '$1 replies'], [/^(\d+) bài$/, '$1 songs'], [/^(\d+) sự cố gần đây \((\d+) toàn VIC\)$/, '$1 incidents nearby ($2 across VIC)'], [/^cập nhật (.+)$/, 'updated $1'], [/^(\d+) mét có (.+)$/, (m, a, b) => a + ' m: ' + tr(b)], [/^(\d+) mét$/, '$1 m'], [/^Khóa (.+)…(.+)$/, 'Key $1…$2'], [/^Lần trước (.+)$/, 'Last time $1'], [/^Đang tải… (\d+)%$/, 'Downloading… $1%'], [/^Đã tải · (\d+) MB$/, 'Downloaded · $1 MB'], [/^(\d+) kết quả$/, '$1 results'], [/^Gọi đi · (.+)$/, 'Outgoing · $1'], [/^Gọi đến · (.+)$/, 'Incoming · $1'], [/^Hôm qua (\d+:\d+)$/, 'Yesterday $1'], [/^Âm lượng nhạc (\d+)%$/, 'Music volume $1%'], [/\bcòn (\d+)g(\d+)/g, '$1h$2 left'], [/(^|\s)còn (\d+)h(\d+)/g, '$1$2h$3 left'], [/\bcòn (\d+) km/g, '$1 km left'], [/dự kiến (\d+:\d+)/g, 'due $1'], [/, giới hạn (\d+)/g, ', limit $1'],
    [/^(Chủ Nhật|Thứ Hai|Thứ Ba|Thứ Tư|Thứ Năm|Thứ Sáu|Thứ Bảy), (\d+) tháng (\d+), (\d+)$/, (m, w, d, mo, y) => ({ 'Chủ Nhật': 'Sunday', 'Thứ Hai': 'Monday', 'Thứ Ba': 'Tuesday', 'Thứ Tư': 'Wednesday', 'Thứ Năm': 'Thursday', 'Thứ Sáu': 'Friday', 'Thứ Bảy': 'Saturday' })[w] + ', ' + d + ' ' + ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+mo] + ' ' + y],
    [/^Tháng (\d+)$/, (m, mo) => ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+mo] || m],
    [/^còn (\d+:\d\d)$/, '$1 left'],
    [/^(.+) — bấm giữ để đổi kiểu$/, (m, a) => tr(a) + ' — hold to change the style'], [/^Lái (\d+):(\d\d)$/, 'Driving $1:$2'], [/^Đang chạy trên (.+)$/, 'Now on $1'], [/^Hướng (.+)$/, (m, a) => 'Heading ' + ({ 'Bắc': 'N', 'Bắc Đông Bắc': 'NNE', 'Đông Bắc': 'NE', 'Đông Đông Bắc': 'ENE', 'Đông': 'E', 'Đông Đông Nam': 'ESE', 'Đông Nam': 'SE', 'Nam Đông Nam': 'SSE', 'Nam': 'S', 'Nam Tây Nam': 'SSW', 'Tây Nam': 'SW', 'Tây Tây Nam': 'WSW', 'Tây': 'W', 'Tây Tây Bắc': 'WNW', 'Tây Bắc': 'NW', 'Bắc Tây Bắc': 'NNW' }[a] || a)],
    [/^Hôm nay ([\d,.]+) km$/, 'Today $1 km'], [/^(\d+) ÂL$/, 'lunar day $1'], [/^Thanh (thời tiết|đồng hồ|đang chạy): (.+)$/, (m, a, b) => ({ 'thời tiết': 'Weather bar', 'đồng hồ': 'Clock bar', 'đang chạy': 'Now-on bar' }[a]) + ': ' + tr(b)],
    [/^(\d+) đường đã nhớ$/, '$1 saved'], [/^Mưa (\d+)% trong (\d+) phút$/, 'Rain $1% in $2 min'], [/^Mưa (\d+)% lúc (\d+)h$/, 'Rain $1% at $2:00'], [/^Gió giật (\d+) km\/g$/, 'Gusts $1 km/h'], [/^Chỉ số UV (\d+)$/, 'UV index $1'], [/^(\d+)° · nhớ uống nước$/, '$1° · drink water'],
    [/^Sắp hết (.+)$/, 'Leaving $1'], [/^(Nhanh nhất|Đường khác|Ngắn hơn|Không thu phí|⭐ Đường quen)( · ⭐ quen)? · (.+)$/, (m, a, b, c) => tr(a) + (b ? ' · ⭐ usual' : '') + ' · via ' + c],
    [/^Việt Nam (.)$/, 'Vietnam $1'], [/^(\d+)% sáng$/, '$1% lit'], [/^còn (\d+) ngày tới rằm$/, '$1 days to full moon'], [/^còn (\d+) ngày tới mùng 1$/, '$1 days to new moon'],
    [/^Âm lịch: (\d+) tháng (\d+) năm (.+)$/, 'Lunar: day $1, month $2, year $3'], [/^Âm lịch: tháng (\d+) – (\d+) năm (.+)$/, 'Lunar: months $1 – $2, year $3'],
    [/km\/g/g, 'km/h'], [/^Chúa Nhật$/, 'Sunday'], [/^Thứ Hai$/, 'Monday'], [/^Thứ Ba$/, 'Tuesday'], [/^Thứ Tư$/, 'Wednesday'], [/^Thứ Năm$/, 'Thursday'], [/^Thứ Sáu$/, 'Friday'], [/^Thứ Bảy$/, 'Saturday'],
    [/\bCN\b/g, 'Sun'], [/\bT2\b/g, 'Mon'], [/\bT3\b/g, 'Tue'], [/\bT4\b/g, 'Wed'], [/\bT5\b/g, 'Thu'], [/\bT6\b/g, 'Fri'], [/\bT7\b/g, 'Sat'], [/\bTh (\d)\b/g, (m, d) => ['', '', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][+d]],
    [/^Hôm nay\b/, 'Today'], [/mưa (\d+)%/g, 'rain $1%'], [/gió (\d+)/g, 'wind $1']
  ];
  const VI = /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹĐ]/i;
  const cache = new Map();
  const tr = (s) => {
    if (!s) return s;
    if (!VI.test(s) && !/km\/g|\bCN\b|\bT[2-7]\b/.test(s) && D[s.trim()] == null) return s;
    if (cache.has(s)) return cache.get(s);
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); const core = m[2]; let out = null;
    if (D[core] != null) out = D[core];
    if (out == null) { const sm = core.match(/^([^A-Za-zÀ-ỹ0-9"(]+)(.+)$/); if (sm && D[sm[2]] != null) out = sm[1] + D[sm[2]]; }
    if (out == null && core.indexOf(' · ') > 0) out = core.split(' · ').map((p) => tr(p)).join(' · ');
    if (out == null && core.indexOf(' — ') > 0) out = core.split(' — ').map((p) => tr(p)).join(' — ');
    if (out == null && core.indexOf(', ') > 0 && core.split(', ').every((p) => D[p] != null)) out = core.split(', ').map((p) => D[p]).join(', ');
    if (out == null) for (const [a, b] of PRE) if (core.indexOf(a) === 0) { out = b + tr(core.slice(a.length)); break; }
    if (out == null) { out = core; RX.forEach(([r, w]) => { out = out.replace(r, w); }); }
    const res = m[1] + out + m[3]; if (cache.size > 4000) cache.clear(); cache.set(s, res); return res;
  };
  window.tcTr = (s) => (window.TC_LANG === 'en' ? tr(s) : s);
  const ATTR = ['placeholder', 'aria-label', 'title'];
  const fixEl = (el) => { ATTR.forEach((a) => { const v = el.getAttribute && el.getAttribute(a); if (v) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } }); };
  const walk = (n) => {
    if (n.nodeType === 3) { const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    fixEl(n); for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  };
  let obs = null, on = false;
  const start = () => {
    if (on) return; on = true; walk(document.body);
    obs = new MutationObserver((ms) => { ms.forEach((m) => { if (m.type === 'characterData') walk(m.target); else if (m.type === 'attributes') fixEl(m.target); else m.addedNodes.forEach(walk); }); });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  };
  // called by the screen on every draw; switching back to Vietnamese reloads so every text is original again
  window.tcLangSync = (lang) => {
    const was = window.TC_LANG; window.TC_LANG = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'vi';
    if (lang === 'en') { if (document.body) start(); } else if (was === 'en' && on) { try { location.reload(); } catch (e) {} }
  };
})();
