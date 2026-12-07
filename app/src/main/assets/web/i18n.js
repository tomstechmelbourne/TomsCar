(function() {
  const RAW = `
L\u1EADt c\u1ED5 \u0111i\u1EC3n \u0111en tr\u1EAFng|Classic black flip
B\u1EA3ng s\xE2n bay (l\u1EADt s\u1ED1)|Airport board (flip)
L\u1EADt k\xEDnh trong su\u1ED1t|Clear glass flip
L\u1EADt neon|Neon flip
L\u1EADt chuy\u1EC3n m\xE0u theo gi\u1EDD|Colour-by-hour flip
L\u1EADt g\u1ED7 c\u1ED5|Old wood flip
Widget k\xEDnh|Glass widgets
Hi\u1EC7n gi\xE2y|Show seconds
Th\xEAm 2 \xF4 gi\xE2y l\u1EADt b\xEAn ph\u1EA3i (c\xE1c ki\u1EC3u l\u1EADt m\u1EDBi)|Two flip tiles for seconds on the right (new flip clocks)
Ti\u1EBFng l\u1EADt s\u1ED1|Flip sound
K\xEAu nh\u1EB9 "t\xE1ch" m\u1ED7i khi \u0111\u1ED5i ph\xFAt|A soft click each time the minute changes
Ki\u1EC3u ch\u1EEF \u0111\u1ED3ng h\u1ED3 v\xE0 widget|Clock and widget font
Cho c\xE1c ki\u1EC3u l\u1EADt m\u1EDBi v\xE0 Widget k\xEDnh|For the new flip clocks and Glass widgets
M\u1EA3nh|Thin
\u0110\u1EADm|Bold
Bo tr\xF2n|Rounded
C\u1ED5 \u0111i\u1EC3n|Classic
K\xEDnh nhu\u1ED9m theo h\xECnh n\u1EC1n|Glass tinted by the wallpaper
K\xEDnh ng\u1EA3 theo m\xE0u h\xECnh \u0111\u1ECBa danh, kh\xF4ng c\xF3 h\xECnh th\xEC theo m\xE0u tr\u1EDDi trong ng\xE0y|The glass takes the colour of the place photo, or of the sky at that hour
K\xEDnh trong su\u1ED1t|Clear glass
G\u01B0\u01A1ng vi\u1EC1n chrome|Chrome-rimmed mirror
Kh\u1ED1i 3D n\u1ED5i One UI|One UI 3D block
K\xEDnh + v\xF2ng t\u1ED1c \u0111\u1ED9|Glass + speed ring
S\u1ED1 g\u01B0\u01A1ng chrome|Chrome mirror number
S\u1ED1 trong su\u1ED1t vi\u1EC1n tr\u1EAFng|Clear number, white outline
S\u1ED1 One UI b\xF3ng d\xE0i|One UI long-shadow number
S\u1ED1 k\xEDnh kh\u1EAFc n\u1ED5i|Etched glass number
\u0110\u1EADm ch\u1ED1ng n\u1EAFng|Bold for bright sun
Minh Tri\u1EBFt (nam, mi\u1EC1n Nam)|Minh Tri\u1EBFt (male, southern)
Th\u1EE5c \u0110oan (n\u1EEF, mi\u1EC1n Nam)|Th\u1EE5c \u0110oan (female, southern)
Th\xE1i S\u01A1n (nam, mi\u1EC1n Nam)|Th\xE1i S\u01A1n (male, southern)
B\u1ED9 icon n\xFAt tr\xF2n|Round button icons
Samsung 3D|Samsung 3D
K\xEDnh s\xE1ng|Light glass
K\xEDnh t\u1ED1i|Dark glass
\u{1F6A7} C\u1EA3nh b\xE1o c\u1EA7u / h\u1EA7m th\u1EA5p|\u{1F6A7} Low bridge / height limit warning
Chi\u1EC1u cao xe|Van height
Ch\u01B0a nh\u1EADp|Not set
\u0110o t\u1EEB m\u1EB7t \u0111\u1EA5t t\u1EDBi ch\u1ED7 cao nh\u1EA5t, t\xEDnh lu\xF4n gi\xE1 mui / thang tr\xEAn mui|From the ground to the highest point, roof rack / ladder included
\u{1F687} V\xF4 h\u1EA7m th\xEC b\u1EA3n \u0111\u1ED3 t\u1ED1i l\u1EA1i|\u{1F687} Dark map in tunnels
XEM TR\u01AF\u1EDAC THANH NH\u1EA0C \xB7 \u0110\u1ED4I KI\u1EC2U L\xC0 TH\u1EA4Y LI\u1EC0N|MUSIC BAR PREVIEW \xB7 CHANGES SHOW AT ONCE
Hi\u1EC7u \u1EE9ng th\u1EDDi ti\u1EBFt m\xE0n h\xECnh ch\u1EDD|Idle screen weather effects
M\u01B0a c\xF3 h\u1EA1t m\u01B0a v\xE0 gi\u1ECDt \u0111\u1ECDng tr\xEAn k\xEDnh, m\u01B0a ph\xF9n, gi\xF4ng ch\u1EDBp nh\u1EB9, gi\xF3 l\xE1 bay, s\u01B0\u01A1ng m\xF9, n\u1EAFng c\xF3 tia, \u0111\xEAm c\xF3 sao|Rain with drops and drops on the glass, drizzle, storm with a soft flash, wind with leaves, fog, sun rays, stars at night
M\u1ECDi ki\u1EC3u|Every style
Ch\u1EC9 3D|3D only
S\u1EAFp x\u1EBFp m\xE0n h\xECnh|Arrange screen
S\u1EAFp X\u1EBFp|Arrange
D\u1EDDi b\u1EA3ng t\u1ED1c \u0111\u1ED9, n\xFAt tr\u1EE3 l\xFD, 3 thanh tr\xEAn c\xF9ng v\xE0 4 tab \u2014 c\u0169ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EB1ng c\xE1ch b\u1EA5m gi\u1EEF \u2699|Move the speed panel, assistant button, the 3 top bars and the 4 tabs \u2014 also by holding \u2699
K\xE9o c\xE1c thanh t\u1EDBi ch\u1ED7 Tom mu\u1ED1n \xB7 gi\u1EEF Shift \u0111\u1EC3 th\u1EA3 t\u1EF1 do \xB7 ph\xEDm m\u0169i t\xEAn \u0111\u1EC3 nh\xEDch|Drag the bars where you like \xB7 hold Shift to drop freely \xB7 arrow keys nudge
Canh \u0111\u1EC1u thanh tr\xEAn|Align top bars
V\u1EC1 ch\u1ED7 c\u0169|Reset
Xong|Done
\u0110\xE3 kho\xE1 ch\u1ED7 c\xE1c thanh|Positions locked
\u0110\xE3 \u0111\u01B0a v\u1EC1 ch\u1ED7 c\u0169|Back to the original places
\u0110\xE3 canh 3 thanh tr\xEAn c\xF9ng m\u1ED9t h\xE0ng|The 3 top bars are lined up
Ch\u1ED7 \u0111\xF3 \u0111\u1EE5ng thanh kh\xE1c \u2014 \u0111\u1EB7t l\u1EA1i ch\u1ED7 c\u0169|That spot overlaps another bar \u2014 put back
Giao di\u1EC7n m\xE0n h\xECnh ch\xEDnh|Main screen look
T\u1EF1 \u0111\u1ED5i theo gi\u1EDD|Change by time of day
Ph\u1EB3ng|Flat
K\xEDnh N\u1ED5i|Floating Glass
K\xEDnh L\u1ECFng|Liquid Glass
Gi\u1EA5y|Paper
Carbon|Carbon
G\u1ED7 & Da|Wood & Leather
B\u1ED9 icon c\xE1c n\xFAt|Button icon set
Ri\xEAng v\u1EDBi giao di\u1EC7n \u1EDF tr\xEAn \xB7 T\u1EF1 \u0111\u1ED5i: ng\xE0y m\u1ED9t b\u1ED9, \u0111\xEAm m\u1ED9t b\u1ED9|Separate from the look above \xB7 Auto: one set by day, one by night
T\u1EF1 \u0111\u1ED5i ng\xE0y/\u0111\xEAm|Day/night
B\u1ED9 icon ban ng\xE0y|Day icon set
B\u1ED9 icon ban \u0111\xEAm|Night icon set
\u0110\xE8n n\u1EC1n t\xE1p l\xF4|Dashboard backlight
Kim lo\u1EA1i x\u01B0\u1EDBc|Brushed metal
K\xEDnh n\u1ED5i|Floating glass
\u0110\u1EA5t s\xE9t m\u1EC1m|Soft clay
G\u1ED1m s\u1EE9 tr\u1EAFng|White porcelain
Neon \u0111\xEAm|Night neon
T\u1ED1i li\u1EC1n kh\u1ED1i|Solid dark
G\u1ED7 phong|Maple wood
N\u1ED5i 3D (One UI 8.5)|Raised 3D (One UI 8.5)
N\u1ED5i m\u1EC1m (One UI 9)|Soft raised (One UI 9)
K\xEDnh b\xF3ng s\xE1ng (One UI 9.5)|Bright glossy glass (One UI 9.5)
N\u1EC1n \u0111en m\xE0u nh\u1EA5n (One UI 9.5)|Black with accent (One UI 9.5)
4 tab d\u1ECDc b\xEAn tr\xE1i|4 tabs down the left side
T\u1EAFt = n\u1EB1m ngang d\u01B0\u1EDBi \u0111\u1ED3ng h\u1ED3 (nh\u01B0 c\u0169)|Off = across, under the clock (as before)
4 tab t\u1EF1 thu nh\u1ECF khi xe ch\u1EA1y|Shrink the 4 tabs while driving
Ch\u1EA1y tr\xEAn ~10 km/g 3 gi\xE2y th\xEC th\xE0nh 4 n\xFAt icon vu\xF4ng, \u0111\u1EADu ~5 gi\xE2y th\xEC hi\u1EC7n ch\u1EEF l\u1EA1i|Over ~10 km/h for 3 s they become 4 square icon buttons; ~5 s stopped and the words come back
\u{1F5FA} B\xE1o B\u1EA3n \u0110\u1ED3 Sai|\u{1F5FA} Report Map Error
App ghi l\u1EA1i ch\u1ED7 n\xE0y trong chuy\u1EBFn \u0111i (gi\u1EEF 30 ng\xE0y). G\u1EEDi chuy\u1EBFn \u0111i cho m\xECnh \u0111\u1EC3 s\u1EEDa.|The app notes this spot in the trip (kept 30 days). Send the trip so it can be fixed.
T\xEAn \u0111\u01B0\u1EDDng sai|Wrong road name
T\u1ED1c \u0111\u1ED9 sai|Wrong speed limit
Ch\u1EC9 \u0111\u01B0\u1EDDng sai|Wrong directions
\u0110\u01B0\u1EDDng c\u1EA5m / kh\xF4ng \u0111i \u0111\u01B0\u1EE3c|Road closed / no entry
K\u1EB9t xe v\u1EBD sai|Traffic drawn wrong
Chuy\u1EC7n kh\xE1c|Something else
ch\u01B0a r\xF5 \xB7 gi\u1EEF \u0111\u1EC3 s\u1EEDa|unknown \xB7 hold to fix
s\u1ED1 Tom s\u1EEDa|Tom's number
\u21BA B\u1ECF s\u1ED1 m\xECnh s\u1EEDa, l\u1EA5y l\u1EA1i theo b\u1EA3n \u0111\u1ED3|\u21BA Remove my number, use the map again
\u0110\xE3 b\u1ECF s\u1ED1 Tom s\u1EEDa \u2014 l\u1EA5y l\u1EA1i theo b\u1EA3n \u0111\u1ED3|Removed your number \u2014 using the map again
Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c con \u0111\u01B0\u1EDDng \u2014 ch\u1EA1y th\xEAm ch\xFAt r\u1ED3i th\u1EED l\u1EA1i|Road not found yet \u2014 drive a little and try again
Ch\u01B0a r\xF5 gi\u1EDBi h\u1EA1n t\u1ED1c \u0111\u1ED9|Speed limit unknown
L\u1ECBch ngh\u1EC9 h\u1ECDc (School Zone)|School holidays (School Zone)
N\u1EA1p L\u1ECBch M\u1EDBi|Load New List
\u0110\xE3 n\u1EA1p l\u1ECBch ngh\u1EC9 h\u1ECDc m\u1EDBi|New school holiday list loaded
File kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c (kh\xF4ng ph\u1EA3i JSON)|Can't read the file (not JSON)
File kh\xF4ng \u0111\xFAng d\u1EA1ng l\u1ECBch ngh\u1EC9 h\u1ECDc|The file is not a school holiday list
Bi\u1EC3n t\u1ED1c \u0111\u1ED9|Speed limit sign
S\u1EEDa S\u1ED1 \u0110\u01B0\u1EDDng N\xE0y|Fix This Road
Kh\xF4ng r\xF5 th\xEC hi\u1EC7n "--", hai b\u1EA3n \u0111\u1ED3 ghi kh\xE1c nhau th\xEC hi\u1EC7n "?". B\u1EA5m gi\u1EEF b\u1EA3ng t\u1ED1c \u0111\u1ED9 \u0111\u1EC3 s\u1EEDa s\u1ED1 cho \u0111\u01B0\u1EDDng \u0111ang ch\u1EA1y.|Unknown shows "--", two maps that disagree show "?". Hold the speed panel to fix the number for this road.
\u{1F697} C\xE1c Chuy\u1EBFn \u0110i|\u{1F697} Trips
\u2691 \u0110\xE1nh D\u1EA5u Ch\u1ED7 N\xE0y|\u2691 Mark This Spot
\u2691 \u0110\xE3 \u0111\xE1nh d\u1EA5u ch\u1ED7 n\xE0y|\u2691 Marked this spot
D\u1EA1, \u0111\xE3 \u0111\xE1nh d\u1EA5u|OK, marked
\u{1F697} Chuy\u1EBFn \u0110i|\u{1F697} Trips
C\xC1C CHUY\u1EBEN \u0110I|TRIPS
C\xE1c chuy\u1EBFn \u0111i|Trips
M\u1EDF Danh S\xE1ch|Open List
G\u1EEDi l\u1EA7n ghi hi\u1EC7n t\u1EA1i|Send the current recording
T\xECm theo \u0111\u01B0\u1EDDng, khu, ch\u1ED7\u2026 (vd Caroline Springs)|Search by road, suburb, place\u2026 (e.g. Caroline Springs)
Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 n\xF3i "Hey Tom, chuy\u1EBFn \u0111i h\xF4m qua"|Typing locked while driving \u2014 say "Hey Tom, yesterday's trip"
Ch\u1ECDn nhi\u1EC1u|Select
Hu\u1EF7 ch\u1ECDn|Cancel
T\u1EA5t c\u1EA3|All
\u2691 C\xF3 \u0111\xE1nh d\u1EA5u|\u2691 Marked
\u26A0 C\xF3 tr\u1EE5c tr\u1EB7c|\u26A0 Had problems
\u27A4 C\xF3 ch\u1EC9 \u0111\u01B0\u1EDDng|\u27A4 With directions
c\xF3 ch\u1EC9 \u0111\u01B0\u1EDDng|with directions
H\xF4m nay|Today
H\xF4m qua|Yesterday
ph\xFAt|min
\u2606 Gi\u1EEF l\u1EA1i|\u2606 Keep
\u2B50 \u0110ang gi\u1EEF|\u2B50 Kept
\u{1F4E4} G\u1EEDi|\u{1F4E4} Send
Xo\xE1|Delete
\u0110ang m\u1EDF chuy\u1EBFn\u2026|Opening trip\u2026
\u2691 Tom \u0111\xE1nh d\u1EA5u|\u2691 Tom marked
\u21BB T\xEDnh l\u1EA1i \u0111\u01B0\u1EDDng|\u21BB Rerouted
Quay l\u1EA1i danh s\xE1ch|Back to list
T\xECm chuy\u1EBFn \u0111i|Search trips
Tua l\u1EA1i chuy\u1EBFn \u0111i|Replay trip
Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o \u2014 ch\u1EA1y xe r\u1ED3i \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 l\u01B0u chuy\u1EBFn.|No trips yet \u2014 drive, then park for over 3 minutes and the app saves the trip.
\u0110ang t\u1EAFt "Ghi chuy\u1EBFn \u0111i" trong C\xE0i \u0110\u1EB7t.|"Record trips" is off in Settings.
Kh\xF4ng c\xF3 chuy\u1EBFn n\xE0o kh\u1EDBp.|No matching trips.
D\u1EA1, kh\xF4ng th\u1EA5y chuy\u1EBFn n\xE0o nh\u01B0 v\u1EADy|Sorry, I can't find a trip like that
D\u1EA1, \u0111\xE2y l\xE0 chuy\u1EBFn \u0111i|Here's the trip
t\u1EDBi n\u01A1i|arrival
b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u|hold to change the style
Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc|Australian road sign
Ch\u1EA1m \u0111\u1EC3 b\u1ECF qua \xB7 kho\u1EA3ng 1,5 gi\xE2y|Tap to skip \xB7 about 1.5 seconds
C\u1EA3nh b\xE1o|Alerts
G\u1ECDn|Compact
Hai m\xFAi gi\u1EDD|Two time zones
Ho\u1EB7c b\u1EA5m gi\u1EEF thanh th\u1EDDi ti\u1EBFt \u0111\u1EC3 \u0111\u1ED5i|Or hold the weather bar to switch
Ho\u1EB7c b\u1EA5m gi\u1EEF thanh \u0111\u1EC3 \u0111\u1ED5i|Or hold the bar to switch
Ho\u1EB7c b\u1EA5m gi\u1EEF \u0111\u1ED3ng h\u1ED3 \u0111\u1EC3 \u0111\u1ED5i|Or hold the clock to switch
H\u1EA1 nh\u1EA1c khi tr\u1EE3 l\xFD n\xF3i|Lower music while the assistant speaks
Ki\u1EC3u ch\u1EEF \u0111\u1ED3ng h\u1ED3|Clock font
Ki\u1EC3u thanh "\u0110ang ch\u1EA1y tr\xEAn"|"Now on" bar style
Ki\u1EC3u thanh \u0111\u1ED3ng h\u1ED3|Clock bar style
Ki\u1EC3u thanh th\u1EDDi ti\u1EBFt|Weather bar style
K\xE9o qua ph\u1EA3i \u0111\u1EC3 tho\xE1t h\u1EB3n|Slide right to quit
K\xE9o \u0111\u1EC3 d\u1EDDi|Drag to move
K\xE9o \u0111\u1EC3 d\u1EDDi thanh nh\u1EA1c|Drag to move the music bar
K\xE9o \u0111\u1EC3 d\u1EDDi \u0111\u0129a nh\u1EA1c|Drag to move the music disc
K\xEDnh gh\xE9p l\u1EA1i|Glass assembles
Logo xoay|Spinning logo
B\u1EA7u tr\u1EDDi m\u1EDF ra|Sky opens
Ng\u1EABu nhi\xEAn|Random
L\u1ECBch t\u1EDD|Tear-off calendar
Kim|Hands
S\u1ED1 l\u1EDBn|Big digits
T\xE1p l\xF4|Dashboard
Ch\u1EEF|Text
La b\xE0n|Compass
Th\xF4ng tin xe|Car info
K\xEDnh m\u1EDD|Frosted glass
B\u1EA7u tr\u1EDDi s\u1ED1ng|Live sky
M\u1EA5y gi\u1EDD t\u1EDBi|Next hours
\u0110\u1ED3ng h\u1ED3 xe|Car gauge
Hi\u1EC7u \u1EE9ng 3D|3D effect
Modern: k\xEDnh n\u1ED5i, n\xFAt l\xFAn khi b\u1EA5m \xB7 Retro: b\xF3ng g\u01B0\u01A1ng, k\u1EC7 k\xEDnh soi g\u01B0\u01A1ng \xB7 m\xE1y n\xF3ng ho\u1EB7c pin y\u1EBFu t\u1EF1 v\u1EC1 ph\u1EB3ng|Modern: raised glass, buttons sink when pressed \xB7 Retro: glossy, mirror shelf \xB7 goes flat when the phone is hot or the battery is low
Ri\xEAng cho gi\u1ECDng tr\u1EE3 l\xFD / ch\u1EC9 \u0111\u01B0\u1EDDng \u2014 kh\xF4ng \u0111\u1ED5i \xE2m l\u01B0\u1EE3ng nh\u1EA1c \xB7 c\xF3 n\xFAt \u{1F5E3} c\u1EA1nh gi\u1EDD t\u1EDBi n\u01A1i|For the assistant / directions voice only \u2014 music volume stays the same \xB7 \u{1F5E3} button next to the arrival time
T\u1EAFt = nh\u1EA1c gi\u1EEF nguy\xEAn, tr\u1EE3 l\xFD n\xF3i ch\u1ED3ng l\xEAn nh\u1EA1c|Off = music stays, the assistant talks over it
T\u1EF1 h\u1ECDc \u0111\u01B0\u1EDDng Tom hay \u0111i (t\u1EEB l\u1EA7n th\u1EE9 2 tr\u1EDF \u0111i) \xB7 ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y|Learns the way Tom usually drives (from the 2nd time) \xB7 kept only on this phone
Tr\u01B0\u1EE3t \u0111\u1EC3 tho\xE1t h\u1EB3n|Slide to quit
\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD|Assistant volume
Tr\u1EE3 l\xFD|Assistant
\u2B50 \u0110\u01B0\u1EDDng quen|\u2B50 Usual way
\u0110\u01B0\u1EDDng quen|Usual way
Ch\u01B0a c\xF3|None yet
\u0110\xE3 xo\xE1 c\xE1c \u0111\u01B0\u1EDDng quen|Usual ways cleared
Si\xEAu tr\u0103ng|Super moon
Tr\u0103ng xanh|Blue moon
R\u1EB1m Trung Thu|Mid-Autumn moon
R\u1EB1m th\xE1ng Gi\xEAng|First full moon of the year
Tr\u0103ng non|New moon
Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m \u0111\u1EA7u th\xE1ng|Waxing crescent
Tr\u0103ng th\u01B0\u1EE3ng huy\u1EC1n|First quarter
Tr\u0103ng khuy\u1EBFt s\u1EAFp tr\xF2n|Waxing gibbous
Tr\u0103ng tr\xF2n|Full moon
Tr\u0103ng khuy\u1EBFt sau r\u1EB1m|Waning gibbous
Tr\u0103ng h\u1EA1 huy\u1EC1n|Last quarter
Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m cu\u1ED1i th\xE1ng|Waning crescent
S\u1EAFp m\u01B0a|Rain soon
M\u01B0a l\u1EDBn|Heavy rain
Gi\xF3 m\u1EA1nh|Strong wind
Tr\u1EDDi n\xF3ng|Hot
UV r\u1EA5t cao|Very high UV
Gi\xF4ng b\xE3o|Thunderstorm
Ch\u1EA1y ch\u1EADm, gi\u1EEF kho\u1EA3ng c\xE1ch|Slow down, keep your distance
\u0110ang c\xF3 gi\xF4ng \xB7 ch\u1EA1y ch\u1EADm l\u1EA1i|Storm now \xB7 slow down
B\xF9ng binh, \u0111i th\u1EB3ng.|At the roundabout, go straight.
Xo\xE1|Clear
3D (Modern / Retro)|3D (Modern / Retro)
3D theo ki\u1EC3u Modern / Retro \u1EDF Giao Di\u1EC7n|3D follows Modern / Retro in Appearance
H\xF4m nay|Today
D\u1EA1|OK
D\u1EA1, ph\xE1t nh\u1EA1c n\xE8|OK, playing music
D\u1EA1, \u0111\xE3 b\u1EADt D\u1ECBu M\u1EAFt|OK, calm mode on
D\u1EA1, \u0111\xE3 t\u1EAFt|OK, turned off
D\u1EA1, kh\xF4ng c\xF3 tin nh\u1EAFn m\u1EDBi|No new messages
D\u1EA1, h\u1EBFt ch\u1EB7ng gh\xE9 r\u1ED3i|No more stops
D\u1EA1, m\xECnh ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe n\xE0o|I haven't saved a parking spot yet
D\u1EA1, m\xECnh ch\u01B0a hi\u1EC3u. B\u1EA1n n\xF3i l\u1EA1i gi\xFAp m\xECnh nha|Sorry, I didn't get that. Please say it again
D\u1EA1, m\xECnh v\u1EABn ch\u01B0a hi\u1EC3u. B\u1EA1n b\u1EA5m n\xFAt mic th\u1EED l\u1EA1i nha|Sorry, I still didn't get that. Tap the mic and try again
D\u1EA1, m\u1EDF danh s\xE1ch \u0111\xE0i v\xF9ng n\xE0y|OK, opening local radio stations
D\u1EA1, \u0111ang t\xECm tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t|OK, finding the nearest fuel station
\u0110ang b\u1EADt Ri\xEAng T\u01B0 n\xEAn kh\xF4ng \u0111\u1ECDc tin nh\u1EAFn|Privacy mode is on, so I won't read messages
R\u1EB1m|Full moon
M\xF9ng 1|New moon
T\u1EBFt|Lunar New Year
M\u1EB7c \u0111\u1ECBnh 24h|Default 24h
M\u1EB7c \u0111\u1ECBnh km/g|Default km/h
Nh\u1EA1c ch\xE0o khi m\u1EDF app|Welcome chime
Kho\u1EA3ng 2 gi\xE2y \xB7 kh\xF4ng k\xEAu khi m\xE1y \u0111\u1EC3 im l\u1EB7ng ho\u1EB7c \u0111ang ph\xE1t nh\u1EA1c|About 2 seconds \xB7 silent when the phone is muted or music is playing
Ki\u1EC3u nh\u1EA1c ch\xE0o|Chime style
B\u1EA5m l\xE0 nghe th\u1EED|Tap to preview
\xC2m l\u01B0\u1EE3ng nh\u1EA1c ch\xE0o|Chime volume
So v\u1EDBi \xE2m l\u01B0\u1EE3ng nh\u1EA1c c\u1EE7a m\xE1y|Relative to the phone's music volume
Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0|Privacy Mode
Gi\u1EA5u t\xEAn ng\u01B0\u1EDDi g\u1ECDi, n\u1ED9i dung tin nh\u1EAFn, th\xF4ng tin kh\xE1ch|Hide caller names, message text and customer details
T\u1EEB ch\u1ED1i th\xEC t\u1EF1 nh\u1EAFn l\u1EA1i|Auto-reply when declining
"M\xECnh \u0111ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha"|"I'm driving, I'll call you back"
T\u1EF1 xo\xE1 tin nh\u1EAFn \u0111\xE3 l\u01B0u (WhatsApp, Messenger\u2026)|Auto-delete saved messages (WhatsApp, Messenger\u2026)
Tin b\u1EAFt t\u1EEB th\xF4ng b\xE1o|Messages caught from notifications
Ki\u1EC3u \u0111\u1ED3ng h\u1ED3 m\xE0n h\xECnh ch\u1EDD|Idle clock style
HTC l\xE0 ki\u1EC3u g\u1EE3i \xFD|HTC is the suggested style
T\xEAn \u0111\u1ECBa danh to|Big place name
Hi\u1EC7n t\xEAn n\u01A1i \u0111ang \u0111\u1EADu xe th\u1EADt to, nh\u01B0 app th\u1EDDi ti\u1EBFt Yahoo|Show where you're parked in big letters, like the Yahoo weather app
H\xECnh \u0111\u1ECBa danh l\xE0m n\u1EC1n|Place photo background
L\u1EA5y h\xECnh c\u1EE7a n\u01A1i \u0111\xF3 t\u1EEB Wikipedia / Wikimedia Commons (c\u1EA7n m\u1EA1ng)|Photo of the place from Wikipedia / Wikimedia Commons (needs internet)
Hi\u1EC7n ng\xE0y \xE2m l\u1ECBch, R\u1EB1m, m\xF9ng 1, T\u1EBFt \u2014 c\u1EA3 ti\u1EBFng Vi\u1EC7t l\u1EABn ti\u1EBFng Anh|Show the lunar date, full moon, new moon, Lunar New Year \u2014 in both languages
Ki\u1EC3u s\u1ED1 t\u1ED1c \u0111\u1ED9|Speed number style
Ch\u1ECDn l\xE0 \u0111\u1ED5i ngay tr\xEAn m\xE0n h\xECnh H\xE0nh Tr\xECnh|Changes right away on the Drive screen
C\u1EE1 s\u1ED1 t\u1ED1c \u0111\u1ED9|Speed number size
V\xF2ng cung gi\u1EDBi h\u1EA1n quanh s\u1ED1|Limit arc around the number
G\u1EA7n ch\u1EA1m gi\u1EDBi h\u1EA1n th\xEC v\xF2ng g\u1EA7n k\xEDn|The ring nearly closes near the limit
Ki\u1EC3u s\u1ED1 t\u1EF1 \u0111\u1ED5i theo giao di\u1EC7n|Number style follows the theme
Giao di\u1EC7n \xDAc \u2192 Bi\u1EC3n B\xE1o \xDAc, Synthwave \u2192 Neon\u2026|Australian theme \u2192 road sign, Synthwave \u2192 Neon\u2026
Xe ch\u1EA1y th\xEC n\u1EC1n \u0111\u1EE9ng y\xEAn, m\u1EDD v\xE0 t\u1ED1i h\u01A1n|While driving the background stays still, dimmer and darker
H\u1EA1t m\u01B0a li ti + gi\u1ECDt \u0111\u1ECDng tr\xEAn k\xEDnh; xe ch\u1EA1y t\u1EF1 t\u1EAFt|Fine rain and drops on the glass; off while driving
\u0110\u1ED9 r\xF5 thanh d\u01B0\u1EDBi c\xF9ng|Bottom bar visibility
Tr\u1EE3 l\xFD, nhi\u1EC7t m\xE1y, b\xECnh \u0111i\u1EC7n, \xF4 S\u1EAFp T\u1EDBi|Assistant, coolant, battery, Coming Up box
\u0110\u1ED9 r\xF5 thanh nh\u1EA1c|Music bar visibility
Ch\u1EC9nh ri\xEAng v\u1EDBi thanh d\u01B0\u1EDBi|Set separately from the bottom bar
T\u1EF1 m\u1EDD sau 5 gi\xE2y|Dim after 5 seconds
Ch\u1EA1m l\xE0 s\xE1ng l\u1EA1i; c\u1EA3nh b\xE1o quan tr\u1ECDng t\u1EF1 s\xE1ng|Tap to brighten; important alerts brighten by themselves
\xC1nh s\xE1ng ch\u1EA1y vi\u1EC1n|Running edge light
T\u1EAFt cho \u0111\u1EE1 nh\u1EE9c m\u1EAFt khi l\xE1i|Turn off to rest your eyes while driving
Ki\u1EC3u \u0111\u1ED3ng h\u1ED3 (thanh tr\xEAn c\xF9ng)|Clock style (top bar)
Ch\u1EA1m \u0111\u1ED3ng h\u1ED3 \u0111\u1EC3 ph\xF3ng to ki\u1EC3u L\u1EADt|Tap the clock for the big flip clock
\u0110\u1ED3ng h\u1ED3 t\u1EF1 \u0111\u1ED5i theo giao di\u1EC7n|Clock follows the theme
Hi\u1EC7n th\u1EE9, ng\xE0y|Show day and date
vd T7 14/11|e.g. Sat 14/11
Hai m\xFAi gi\u1EDD SA / VIC|Two time zones SA / VIC
Khi g\u1EA7n ho\u1EB7c qua bi\xEAn gi\u1EDBi SA|Near or across the SA border
Th\xEAm gi\u1EDD Vi\u1EC7t Nam|Add Vietnam time
D\u1EA5u ":" nh\u1EA5p nh\xE1y|Blinking ":"
Xe ch\u1EA1y th\xEC t\u1EF1 \u0111\u1EE9ng y\xEAn|Still while driving
App nh\u1EA1c m\u1EB7c \u0111\u1ECBnh|Default music app
B\u1EA5m \u25B6 khi ch\u01B0a c\xF3 nh\u1EA1c l\xE0 ph\xE1t app n\xE0y (kh\xF4ng c\u1EA7n tho\xE1t ra)|\u25B6 with nothing playing starts this app (no need to leave)
T\u1EF1 ph\xE1t nh\u1EA1c khi m\u1EDF Tom\u2019s Car|Play music when Tom\u2019s Car opens
Ph\xE1t ti\u1EBFp b\xE0i \u0111ang nghe d\u1EDF|Resume what was playing
Theo Tom\u2019s Jukebox|Follow Tom\u2019s Jukebox
M\xE0u thanh th\u1EDDi gian, s\xF3ng nh\u1EA1c, n\xFAt\u2026 l\u1EA5y theo giao di\u1EC7n \u0111ang ch\u1ECDn b\xEAn Tom\u2019s Jukebox|Progress bar, music wave and button colours follow the theme chosen in Tom\u2019s Jukebox
S\xF3ng nh\u1EA1c tr\xEAn vi\xEAn thu\u1ED1c|Music wave on the pill
Xe ch\u1EA1y th\xEC s\xF3ng t\u1EF1 d\u1ECBu l\u1EA1i|The wave calms down while driving
Gi\u1ECDng mi\u1EC1n Nam (thu s\u1EB5n)|Southern voice (recorded)
C\xE2u c\u1ED1 \u0111\u1ECBnh (ch\u1EC9 \u0111\u01B0\u1EDDng, c\u1EA3nh b\xE1o, tr\u1EA3 l\u1EDDi ng\u1EAFn) \u0111\u1ECDc b\u1EB1ng gi\u1ECDng thu s\u1EB5n; c\xE2u c\xF3 t\xEAn ri\xEAng v\u1EABn d\xF9ng gi\u1ECDng Google|Fixed phrases (directions, alerts, short replies) use the recorded voice; sentences with names still use the Google voice
T\u1EAFt = ch\u1EC9 g\u1ECDi b\u1EB1ng n\xFAt mic / n\xFAt Bluetooth v\xF4 l\u0103ng|Off = only the mic button / steering-wheel Bluetooth button
Th\u1EA5p = \xEDt g\u1ECDi nh\u1EA7m nh\u1EA5t|Low = fewest false wake-ups
T\u1EA1m t\u1EAFt "Hey Tom" khi nh\u1EA1c to|Pause "Hey Tom" when music is loud
\u0110\u1EE1 b\u1ECB g\u1ECDi nh\u1EA7m v\xEC ti\u1EBFng nh\u1EA1c t\u1EEB loa|Fewer false wake-ups from the speakers
\u0110\u1ED3ng h\u1ED3 tapl\xF4 th\u01B0\u1EDDng ch\u1EC9 cao h\u01A1n th\u1EF1c t\u1EBF v\xE0i km/g|Dashboard speedos usually read a few km/h high
M\u1ED7i 2 tu\u1EA7n|Every 2 weeks
Theo km \u0111\xE3 ch\u1EA1y|By distance driven
B\u1EA3n \u0111\u1ED3 ch\xEDnh|Main map
D\xF9ng khi ch\u1EC9 \u0111\u01B0\u1EDDng v\xE0 chia m\xE0n h\xECnh|Used for directions and split screen
Road Trip + B\u1EA3n \u0110\u1ED3|Road Trip + Map
H\xECnh \u0111\u1EA1i di\u1EC7n \u0111\u1ECBa \u0111i\u1EC3m|Place pictures
H\xECnh b\u1EA1n ch\u1EE5p \u2192 Wikimedia Commons \u2192 bi\u1EC3n b\xE1o|Your photo \u2192 Wikimedia Commons \u2192 road sign
Gi\u1EDBi h\u1EA1n \u01B0\u1EDBc t\xEDnh khi thi\u1EBFu d\u1EEF li\u1EC7u|Estimated limit when data is missing
50 khu d\xE2n c\u01B0 / 100 ngo\xE0i th\u1ECB tr\u1EA5n \u2014 c\xF3 ch\u1EEF "\u01B0\u1EDBc t\xEDnh" d\u01B0\u1EDBi bi\u1EC3n|50 built-up / 100 outside towns \u2014 marked "estimated" under the sign
Nh\u1EAFc ngh\u1EC9 ch\xE2n m\u1ED7i|Rest reminder every
Theo gi\u1EDD l\xE1i li\xEAn t\u1EE5c|By continuous driving time
T\u1EAFt th\xEC n\u1EC1n l\xE0 c\u1EA3nh low-poly nh\u01B0 c\u0169 (\u0111\u1ED5i trong Giao Di\u1EC7n)|Off = low-poly scene as before (change in Themes)
Tr\xEAn 10 km/g: n\u1EC1n low-poly \u0111\u1ED5i sang b\u1EA3n \u0111\u1ED3, T\xECm Ch\u1ED7 / Li\xEAn L\u1EA1c t\u1EF1 v\u1EC1 b\u1EA3n \u0111\u1ED3|Above 10 km/h: the low-poly scene switches to the map; Find Places / Contacts go back to the map
R\u1EBD tr\xE1i, r\u1EBD ph\u1EA3i, v\xF2ng xoay\u2026 b\u1EB1ng gi\u1ECDng Vi\u1EC7t|Turn left, turn right, roundabouts\u2026 spoken
D\u1EEF li\u1EC7u OpenStreetMap \u2014 c\xF3 th\u1EC3 thi\u1EBFu ch\u1ED7|OpenStreetMap data \u2014 may miss some
Theo h\u01B0\u1EDBng xe: h\u01B0\u1EDBng ch\u1EA1y lu\xF4n \u1EDF ph\xEDa tr\xEAn, nh\u01B0 Google Maps|Heading up: the direction of travel is always at the top, like Google Maps
T\u1EF1 ghi ch\u1ED7 \u0111\u1EADu h\u01A1n 3 ph\xFAt \u2014 ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y, kh\xF4ng g\u1EEDi \u0111i \u0111\xE2u|Logs stops longer than 3 minutes \u2014 kept on this phone only, never sent anywhere
B\u1EADt D\u1ECBu M\u1EAFt th\xEC t\u1EF1 gi\u1EA3m|Lower automatically in Calm mode
\u0110\u1ED3ng h\u1ED3 km ki\u1EC3u cu\u1ED9n|Rolling odometer
Trip A, Trip B, km t\u1EDBi ch\u1EB7ng k\u1EBF, v\xF2ng % chuy\u1EBFn|Trip A, Trip B, km to the next stop, trip % ring
Nh\u1EAFc lu\u1EADt khi qua ti\u1EC3u bang kh\xE1c|State rules when crossing a border
\u0110\u1ECDc to + hi\u1EC7n tr\xEAn m\xE0n h\xECnh|Spoken + shown on screen
Tr\u1EEB thanh t\xE1c v\u1EE5; 1 app th\xEC ph\xF3ng to h\u1EBFt|Leaves the taskbar; one app fills the screen
N\xFAt n\u1ED5i Tom\u2019s Car|Tom\u2019s Car floating button
M\u1EDD 50% tr\xEAn app kh\xE1c \u2014 b\u1EA5m l\xE0 v\u1EC1 Tom\u2019s Car, k\xE9o \u0111\u1EC3 d\u1EDDi, b\u1EA5m gi\u1EEF \u0111\u1EC3 \u1EA9n|50% see-through over other apps \u2014 tap to return to Tom\u2019s Car, drag to move, long-press to hide
D\u1EA3i Tom\u2019s Car \u1EDF m\xE9p|Tom\u2019s Car edge strip
N\xFAt v\u1EC1 Tom\u2019s Car, tr\u1EE3 l\xFD, \u0111\u1ED5i Workspace|Back to Tom\u2019s Car, assistant, switch Workspace
\u1EA8n thanh t\xE1c v\u1EE5 DeX|Hide the DeX taskbar
Khi d\xF9ng Workspace (n\u1EBFu m\xE1y cho ph\xE9p)|While using a Workspace (if the phone allows)
T\u1EF1 m\u1EDF l\u1EA1i app b\u1ECB t\u1EAFt/v\u0103ng|Reopen apps that close or crash
\u0110\u01B0\u1EDDng \xDAc (m\u1EB7c \u0111\u1ECBnh)|Aussie Road (default)
\u0110\u1ED3ng Qu\xEA Wimmera|Wimmera Countryside
Ven Bi\u1EC3n|Coast
R\u1EEBng Dandenong|Dandenong Forest
V\xF9ng Nho Yarra|Yarra Vineyards
N\xFAi Tuy\u1EBFt|Snowy Mountains
M\xF9a Thu L\xE1 V\xE0ng|Golden Autumn
\u0110\u1ED3ng L\xFAa M\xEC|Wheat Fields
S\xE0i G\xF2n|Saigon
Mi\u1EC1n T\xE2y|Mekong Delta
K\xEDnh M\u1EDD|Frosted Glass
T\u1ED1i Gi\u1EA3n (HUD)|Minimal (HUD)
Bu\u1ED3ng L\xE1i M\xE1y Bay|Aircraft Cockpit
Th\xE0nh Ph\u1ED1 \u0110\xEAm|Night City
Th\u1EC3 Thao (Rally)|Sport (Rally)
Th\u01B0 Gi\xE3n|Relax
Neon \xDAc|Aussie Neon
Trung T\xE2m (\u0110\u1EE9c B\xE0)|City Centre (Notre-Dame)
S\xE0i G\xF2n V\u1EC1 \u0110\xEAm|Saigon at Night
M\u01B0a Chi\u1EC1u|Afternoon Rain
Ch\u1EE3 B\u1EBFn Th\xE0nh|B\u1EBFn Th\xE0nh Market
S\xE0i G\xF2n X\u01B0a|Old Saigon
C\xE0 Ph\xEA S\xE1ng|Morning Coffee
T\u1EBFt Mi\u1EC1n Nam|Southern T\u1EBFt
Kh\xF4ng d\u1EEF li\u1EC7u|No data
Nh\u1EB9 Nh\xE0ng|Gentle
Hi\u1EC7n \u0110\u1EA1i|Modern
N\u1ED5 M\xE1y|Engine Start
Nh\u1ECF|Small
V\u1EEBa|Medium
L\u1EDBn|Large
7 ng\xE0y|7 days
30 ng\xE0y|30 days
Kh\xF4ng xo\xE1|Never
\u0110ang d\xF9ng|In use
Gi\u1ECDng Google|Google voice
Th\u1EE5c \u0110oan (n\u1EEF)|Th\u1EE5c \u0110oan (female)
Th\xE1i S\u01A1n (nam)|Th\xE1i S\u01A1n (male)
M\u1EB7c \u0111\u1ECBnh|Default
Th\u1EA5p|Low
Cao|High
2 gi\u1EDD|2 hours
3 gi\u1EDD|3 hours
Ch\u1EB7ng \u0110i|Outbound
Ch\u1EB7ng V\u1EC1|Return
Hay D\xF9ng|Favourites
Kh\xE1c|Other
\u0110ang Ph\xE1t|Now Playing
Album / Ngh\u1EC7 S\u0129|Albums / Artists
\xDAc|Australia
Vi\u1EC7t Nam|Vietnam
Th\u1EADt|Realistic
Th\u1EC3 Thao|Sport
Xe \u0110i\u1EC7n T\u01B0\u01A1ng Lai|Future EV
C\u1ED5 \u0110i\u1EC3n 70|Classic 70s
Xe T\u1EA3i \u0110\u01B0\u1EDDng D\xE0i|Long-haul Truck
Kh\xF4ng Tapl\xF4 (HUD)|No Dashboard (HUD)
Theo Giao Di\u1EC7n|Follow Theme
C\u1ED5 \u0110i\u1EC3n|Classic
T\u1ED1i Gi\u1EA3n|Minimal
V\xF2ng L\u1ED3ng|Nested Rings
Retro X\u01B0a|Retro
G\u1ED1c|Original
Nh\u1EADt K\xFD|Log
S\u1ED1 LED|LED Digits
Kim \u0110\u1ED3ng H\u1ED3|Analog
Bi\u1EC3n B\xE1o \xDAc|Aussie Road Sign
L\u1EADt HTC|HTC Flip
Kim Nh\u1ECF|Small Analog
Chung|General
Xe & OBD-II|Car & OBD-II
Nh\u1EA1c|Music
Ng\xF4n ng\u1EEF, gi\u1EDD, c\xE1ch m\u1EDF app, ri\xEAng t\u01B0, cu\u1ED9c g\u1ECDi|Language, time, opening apps, privacy, calls
M\u1EDF app v\xE0o th\u1EB3ng|Open the app on
Lu\xF4n v\xE0o tab n\xE0y sau m\xE0n h\xECnh ch\xE0o|Always open this tab after the splash screen
Logo + phi\xEAn b\u1EA3n, t\u1EF1 v\xE0o M\xE0n H\xECnh Ch\xEDnh sau 3 gi\xE2y, ch\u1EA1m \u0111\u1EC3 v\xE0o s\u1EDBm|Logo + version, goes to Home after 3 seconds, tap to skip
Nh\u1EDB m\u1ECDi l\u1EF1a ch\u1ECDn khi tho\xE1t|Remember all choices on exit
Giao di\u1EC7n, t\xEDnh n\u0103ng, Workspace, ch\u1EB7ng Road Trip\u2026|Themes, features, Workspaces, Road Trip stops\u2026
Ki\u1EC3u m\xE0n h\xECnh, s\u1ED1 t\u1ED1c \u0111\u1ED9, m\u01B0a, l\xE0m m\u1EDD, d\u1ECBu m\u1EAFt|Screen style, speed number, rain, dimming, calm mode
App nh\u1EA1c m\u1EB7c \u0111\u1ECBnh, thanh nh\u1EA1c ki\u1EC3u Tom\u2019s Jukebox|Default music app, Tom\u2019s Jukebox style music bar
Gi\u1ECDng n\xF3i ti\u1EBFng Vi\u1EC7t, "Hey Tom", \u0111\u1ED9 nh\u1EA1y|Voice, "Hey Tom", sensitivity
C\u1EE5c OBD-II, h\u1ED3 s\u01A1 xe, ngu\u1ED3n t\u1ED1c \u0111\u1ED9, nh\u1EAFc b\u1EA3o d\u01B0\u1EE1ng|OBD-II dongle, vehicle profile, speed source, service reminders
App b\u1EA3n \u0111\u1ED3, chia m\xE0n h\xECnh, qu\xE3ng \u0111\u01B0\u1EDDng, km, h\xECnh, gi\u1EDBi h\u1EA1n|Map app, split screen, distance, km, pictures, limits
Workspace tr\xEAn Samsung DeX|Workspaces on Samsung DeX
\u2713 l\xE0 \u0111\xE3 c\u1EA5p, \u26A0 l\xE0 c\xF2n thi\u1EBFu \u2014 b\u1EA5m C\u1EA5p Quy\u1EC1n \u0111\u1EC3 m\u1EDF ch\u1ED7 c\u1EA5p|\u2713 granted, \u26A0 missing \u2014 tap Grant to open the setting
\u0110\u1EC3 hi\u1EC7n t\xEAn b\xE0i, th\u1EDDi gian|To show the song and time
T\u1ED1c \u0111\u1ED9, t\xEAn \u0111\u01B0\u1EDDng, Road Trip|Speed, street names, Road Trip
Pin tai nghe, OBD-II|Headphone battery, OBD-II
Thanh nh\u1EA1c + tin WhatsApp, Messenger\u2026|Music bar + WhatsApp, Messenger messages\u2026
Nh\u1EADt k\xFD cu\u1ED9c g\u1ECDi + SMS + danh b\u1EA1|Call log + SMS + contacts
Tab Li\xEAn L\u1EA1c|Contacts tab
Nghe / t\u1EEB ch\u1ED1i cu\u1ED9c g\u1ECDi, g\u1EEDi SMS|Answer / decline calls, send SMS
Thanh g\u1ECDi m\u1ECFng, t\u1EF1 nh\u1EAFn l\u1EA1i|Slim call bar, auto-reply
Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i|Voice assistant
B\u1ED9 \u0111\u1ECDc Google, t\u1EA3i 1 l\u1EA7n, ch\u1EA1y offline|Google speech engine, download once, works offline
Nh\u1EAFc h\u1EB9n c\u1EA1nh \u0111\u1ED3ng h\u1ED3|Appointments next to the clock
L\u1ECBch (Google Calendar)|Calendar (Google Calendar)
\u0110\u1ECDc b\xE0i \u0111ang ph\xE1t / th\xF4ng b\xE1o|Read now playing / notifications
Quy\u1EC1n \u0111\u1ECDc b\xE0i \u0111ang ph\xE1t|Now-playing access
D\xF9ng b\u1ED9 \u0111\u1ECDc Google (c\xF3 ti\u1EBFng Vi\u1EC7t, ch\u1EA1y offline)|Uses the Google speech engine (works offline)
M\xE1y ch\u01B0a c\xF3 b\u1ED9 \u0111\u1ECDc Google \u2014 t\u1EA3i "Speech Services by Google"|No Google speech engine \u2014 install "Speech Services by Google"
C\u1EA7n cho app kh\xF4ng ch\u1ECBu ph\xF3ng to|Needed for apps that won't resize
Hi\u1EC7n tr\xEAn app kh\xE1c|Display over other apps
D\u1EA3i Tom\u2019s Car tr\xEAn Waze (b\u1EA3n sau)|Tom\u2019s Car strip over Waze (later version)
\u0110\u01A1n v\u1ECB t\u1ED1c \u0111\u1ED9|Speed unit
Cu\u1ED9c g\u1ECDi \u0111\u1EBFn: thanh m\u1ECFng, kh\xF4ng \u0111\u1ECDc t\xEAn, ri\xEAng t\u01B0|Incoming calls: slim bar, names not spoken, private
Kh\xF4ng \u0111\u1ECDc t\xEAn ra loa \u2014 ch\u1EC9 b\xE1o "C\xF3 cu\u1ED9c g\u1ECDi"|Names not spoken \u2014 just "Incoming call"
Gi\u1EDBi h\u1EA1n t\u1ED1c \u0111\u1ED9 theo v\xF9ng + b\xE1o tr\u01B0\u1EDBc + bi\u1EC3n to khi \u0111\u1ED5i|Speed limits by area + warnings + big sign on change
Nh\u1EAFc ngh\u1EC9 ch\xE2n sau |Rest reminder in 
H\u01B0\u1EDBng D\u1EABn|Guide
M\u1EDF DeX Labs|Open DeX Labs
T\u1EA3i Gi\u1ECDng Vi\u1EC7t|Download Vietnamese voice
Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 b\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi ho\u1EB7c n\xF3i "Hey Tom, t\xECm\u2026"|Typing locked while driving \u2014 tap a button below or say "Hey Tom, find\u2026"
G\xF5 t\xEAn ho\u1EB7c \u0111\u1ECBa ch\u1EC9|Type a name or address
G\xF5 t\xEAn ho\u1EB7c \u0111\u1ECBa ch\u1EC9 (vd: Hungry Jack\u2019s Horsham)|Type a name or address (e.g. Hungry Jack\u2019s Horsham)
B\u1EA5m m\u1ED9t n\xFAt \u0111\u1EC3 t\xECm|Tap a button to search
Ngu\u1ED3n: OpenStreetMap \xB7 logo: trang web c\xE1c h\xE3ng|Source: OpenStreetMap \xB7 logos: brand websites
T\xECm Ch\u1ED7 G\u1EA7n \u0110\xE2y|Nearby Places
Ngh\u1EC9 Ch\xE2n|Rest Stops
Caf\xE9|Caf\xE9
Th\u1EDDi ti\u1EBFt|Weather
\u0110\u1EADu Xe|Park
G\u1ECDi Th\u1EED|Test Call
Danh S\xE1ch 32 M\u1EE5c|32-Item List
M\u1EDF L\u1EA1i App|Restart App
Road Trip + B\u1EA3n \u0110\u1ED3|Road Trip + Map
\u0110ang t\xECm v\u1ECB tr\xED\u2026|Finding location\u2026
\u0110i\u1EC7n tho\u1EA1i --|Phone --
Gh\xE9|Stop
M\xE0n H\xECnh Ch\xEDnh|Home
\u27A4 H\xE0nh Tr\xECnh|\u27A4 Drive
\u27A4 H\xE0nh Tr\xECnh \u25B8|\u27A4 Journeys \u25B8
H\xE0nh Tr\xECnh|Drive
H\xC0NH TR\xCCNH|JOURNEYS
\u{1F5FA} Road Trip|\u{1F5FA} Road Trip
Li\xEAn L\u1EA1c|Contacts
T\xECm Ch\u1ED7|Find Places
T\xECm ch\u1ED7|Find places
C\xE0i \u0110\u1EB7t|Settings
WORKSPACE \u25B8|WORKSPACE \u25B8
Hi\u1EC7n Workspace|Show Workspace
\u1EA8n Workspace|Hide Workspace
+ T\u1EA1o Workspace \u0110\u1EA7u Ti\xEAn|+ Create First Workspace
1. Ch\u1ECDn 1, 2 ho\u1EB7c 3 app (Waze, nh\u1EA1c, YouTube\u2026)|1. Pick 1, 2 or 3 apps (Waze, music, YouTube\u2026)
2. \u0110\u1EB7t t\xEAn, ch\u1ECDn c\xF3 m\u1EDF Road Trip kh\xF4ng|2. Name it, choose whether Road Trip opens too
3. L\xEAn xe b\u1EA5m m\u1ED9t c\xE1i l\xE0 c\xE1c app t\u1EF1 m\u1EDF|3. In the car, one tap opens all the apps
M\u1EDF Workspace|Open Workspace
\u0110i \u0111\xE2u?|Where to?
\u0110i \u0111\xE2u? G\xF5 t\xEAn ch\u1ED7 ho\u1EB7c \u0111\u1ECBa ch\u1EC9|Where to? Type a place or address
\u0110\u1EADu xe r\u1ED3i g\xF5 \u2014 ho\u1EB7c n\xF3i "Hey Tom, \u0111i t\u1EDBi\u2026"|Type when parked \u2014 or say "Hey Tom, go to\u2026"
\u0110\u1EADu xe r\u1ED3i g\xF5 nha|Type when parked
+ Th\xEAm \u0111i\u1EC3m d\u1EEBng|+ Add a stop
\u0110i|Go
\u0110i \u27A4|Go \u27A4
N\xF3i \u0111\u1ECBa ch\u1EC9|Say an address
Xo\xE1 ch\u1EEF|Clear text
\u{1F3E0} Nh\xE0|\u{1F3E0} Home
\u{1F4BC} Ch\u1ED7 l\xE0m|\u{1F4BC} Work
\u{1F4BC} Ch\u1ED7 L\xE0m|\u{1F4BC} Work
\u{1F17F} Xe \u0111\u1EADu|\u{1F17F} Parked car
C\xE2y x\u0103ng|Fuel
C\xE0 ph\xEA|Coffee
Qu\xE1n \u0103n|Restaurants
\u0110\u1ED3 \u0103n nhanh|Fast food
Si\xEAu th\u1ECB|Supermarket
Si\xEAu Th\u1ECB|Supermarket
Nh\xE0 thu\u1ED1c|Pharmacy
B\xE3i \u0111\u1EADu|Parking
Nh\xE0 v\u1EC7 sinh|Toilets
Nh\xE0 V\u1EC7 Sinh|Toilets
S\u1EA1c xe \u0111i\u1EC7n|EV charging
B\u1EC7nh vi\u1EC7n|Hospital
Nh\xE0 th\u1EDD|Church
Kh\xE1ch s\u1EA1n|Hotel
S\u1EEDa xe|Car repair
C\xF4ng vi\xEAn|Park
B\u01B0u \u0111i\u1EC7n|Post office
Tr\u1EA1m X\u0103ng|Fuel
Tr\u1EA1m x\u0103ng|Fuel station
Ngh\u1EC9 Ch\xE2n|Rest Stop
Ch\u1ED7 ngh\u1EC9 ch\xE2n|Rest area
Ch\u1ED7 ngh\u1EC9 ch\xE2n (Rest Area)|Rest area
D\u1ECDc \u0111\u01B0\u1EDDng \u0111i \xB7 ch\u1EA1m \u0111\u1EC3 th\xEAm \u0111i\u1EC3m d\u1EEBng|Along the route \xB7 tap to add a stop
Kh\xF4ng th\u1EA5y ch\u1ED7 n\xE0o|Nothing found
Kh\xF4ng th\u1EA5y ch\u1ED7 n\xE0o trong 30 km|Nothing within 30 km
\u0110ang m\u1EDF|Open
\u0110\xE3 \u0111\xF3ng|Closed
\u0110ang m\u1EDF c\u1EEDa|Open now
\u0110\xE3 \u0111\xF3ng c\u1EEDa|Closed now
Gi\u1EDD m\u1EDF: ch\u01B0a r\xF5|Hours unknown
\u0110\xF3ng|Close
Hu\u1EF7|Cancel
H\u1EE7y|Cancel
L\u01B0u|Save
S\u1EEDa|Edit
Xo\xE1|Delete
\u{1F5D1} Xo\xE1|\u{1F5D1} Delete
Th\xEAm|Add
+ Th\xEAm|+ Add
T\xECm|Search
M\u1EDF|Open
T\u1EAFt|Off
B\u1EADt|On
\u0110\xE3 b\u1EADt|On
Ch\u01B0a b\u1EADt|Off
Lu\xF4n b\u1EADt|Always on
Lu\xF4n nh\u1EDB|Always
Quay l\u1EA1i|Back
Thu g\u1ECDn|Collapse
M\u1EDF R\u1ED9ng|Expand
Ph\xF3ng to|Zoom in
Thu nh\u1ECF|Zoom out
V\u1EC1 v\u1ECB tr\xED xe|Back to the car
Xem c\u1EA3 chuy\u1EBFn|Show the whole trip
Ki\u1EC3u b\u1EA3n \u0111\u1ED3|Map style
T\u1EF1 \u0110\u1ED9ng|Auto
T\u1ED1i|Dark
S\xE1ng|Light
\u0110\u1ECBa H\xECnh|Terrain
V\u1EC7 Tinh|Satellite
H\u01B0\u1EDBng B\u1EAFc|North up
Theo h\u01B0\u1EDBng xe|Heading up
B\u1EA3n \u0110\u1ED3|Map
\u{1F5FA} B\u1EA3n \u0110\u1ED3|\u{1F5FA} Map
B\u1EA3n \u0111\u1ED3|Map
\u{1F3D4} C\u1EA3nh Low-Poly|\u{1F3D4} Low-Poly Scene
Con \u0110\u01B0\u1EDDng|Road
NHI\u1EC6T M\xC1Y|COOLANT
B\xCCNH \u0110I\u1EC6N|BATTERY
KM/G|KM/H
CH\u1EB6NG GH\xC9 K\u1EBE|NEXT STOP
S\u1EAEP T\u1EDAI|COMING UP
Ch\u1EA1m \u0111\u1EC3 \u0111\xF3ng|Tap to close
\u0110\xF3ng m\xE0n h\xECnh ch\u1EDD|Close the idle screen
Thanh d\u01B0\u1EDBi + thanh nh\u1EA1c t\u1EF1 m\u1EDD sau 5 gi\xE2y \u2014 ch\u1EA1m \u0111\u1EC3 s\xE1ng l\u1EA1i|Bottom bar and music bar dim after 5 seconds \u2014 tap to brighten
Ch\u01B0a ph\xE1t nh\u1EA1c|Nothing playing
NH\u1EA0C|MUSIC
\u26A0 C\u1EA5p quy\u1EC1n|\u26A0 Grant access
B\xE0i k\u1EBF|Next track
B\xE0i tr\u01B0\u1EDBc|Previous track
\u0110\xE0i k\u1EBF|Next station
\u0110\xE0i tr\u01B0\u1EDBc|Previous station
B\u1EA5m \u25B6 \u0111\u1EC3 ph\xE1t|Tap \u25B6 to play
Nh\u1EA1c|Music
Nh\u1EA1c & Radio|Music & Radio
Danh s\xE1ch ph\xE1t|Playlists
Danh S\xE1ch Ph\xE1t|Playlists
Y\xEAu th\xEDch|Favourites
Y\xEAu Th\xEDch|Favourites
T\u1EA5t C\u1EA3|All
Tr\u1ED9n b\xE0i|Shuffle
Tr\u1ED9n t\u1EA5t c\u1EA3 b\xE0i|Shuffle all
T\xECm b\xE0i, ngh\u1EC7 s\u0129|Search songs, artists
T\xECm \u0111\xE0i|Search stations
T\xECm podcast|Search podcasts
Nghe \u0111\xE0i v\xF9ng n\xE0y|Local radio
\u0110ang t\u1EA3i danh s\xE1ch \u0111\xE0i\u2026|Loading stations\u2026
Kh\xF4ng t\xECm th\u1EA5y \u0111\xE0i|No stations found
Th\u01B0 vi\u1EC7n tr\u1ED1ng|Library empty
\u0110\xE3 Theo D\xF5i|Following
\u0110\xE3 theo d\xF5i|Following
T\u1EADp M\u1EDBi|New Episodes
Th\xE2u \u0111\xE0i \u0111ang nghe|Record this station
L\xF9i 15 gi\xE2y|Back 15 seconds
T\u1EDBi 30 gi\xE2y|Forward 30 seconds
Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i|Voice assistant
Tr\u1EE3 l\xFD \u0111ang nghe|Assistant is listening
\u0110ang nghe\u2026 n\xF3i l\u1EC7nh|Listening\u2026 say a command
\u0110\xF3ng tr\u1EE3 l\xFD|Close assistant
N\xF3i \u0111\u1EC3 tr\u1EA3 l\u1EDDi\u2026|Speak to reply\u2026
B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng|Direction banner
B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i c\u1EE1|Direction banner \u2014 tap to resize
B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng g\u1ECDn \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i c\u1EE1|Compact banner \u2014 tap to resize
Ch\u1EC9 \u0111\u01B0\u1EDDng \u0111ang \u1EA9n \u2014 ch\u1EA1m \u0111\u1EC3 hi\u1EC7n|Directions hidden \u2014 tap to show
\u0110ang ch\u1EDD GPS\u2026|Waiting for GPS\u2026
Gi\u1EDD t\u1EDBi \u2014 ch\u1EA1m \u0111\u1EC3 hi\u1EC7n n\xFAt|Arrival \u2014 tap for buttons
D\u1EEBng|Stop
D\u1EEBng Ch\u1EC9 \u0110\u01B0\u1EDDng|Stop Navigation
B\u1EAFt \u0110\u1EA7u|Start
Hu\u1EF7 \u0111\u01B0\u1EDDng \u0111i|Cancel route
T\xF3m t\u1EAFt \u0111\u01B0\u1EDDng \u0111i|Route summary
Tr\xE1nh thu ph\xED|Avoid tolls
Tr\xE1nh cao t\u1ED1c|Avoid motorways
Tr\xE1nh ph\xE0|Avoid ferries
\u{1F4B2} thu ph\xED|\u{1F4B2} tolls
Kh\xF4ng thu ph\xED|No tolls
Nhanh nh\u1EA5t|Fastest
Ng\u1EAFn h\u01A1n|Shorter
\u0110\u01B0\u1EDDng kh\xE1c|Other route
M\u1EDF b\u1EB1ng Google Maps|Open in Google Maps
M\u1EDF b\u1EB1ng Waze|Open in Waze
G\u1EEDi ETA|Send ETA
G\u1EEDi gi\u1EDD t\u1EDBi b\u1EB1ng tin nh\u1EAFn|Send arrival time by SMS
\u0110\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng|Voice directions
\u0110ang t\xECm \u0111\u01B0\u1EDDng\u2026|Finding a route\u2026
\u0110ang t\xECm\u2026|Searching\u2026
T\u1EDBi n\u01A1i|Arrived
T\u1EDAI N\u01A0I|ARRIVED
D\u1EF0 KI\u1EBEN T\u1EDAI N\u01A0I|ESTIMATED ARRIVAL
Th\xEAm l\xE0m \u0111i\u1EC3m d\u1EEBng|Add as a stop
\u0110i t\u1EDBi \u0111\xE2y|Go here
B\u1ECF \u0111i\u1EC3m n\xE0y|Remove this stop
Bi\u1EC3n t\u1ED1c \u0111\u1ED9 \u1EDF \u0111\xE2y l\xE0 bao nhi\xEAu?|What is the speed limit here?
B\xE1o s\u1ED1 t\u1ED1c \u0111\u1ED9 sai|Report wrong speed limit
\u01B0\u1EDBc t\xEDnh|estimated
\u01AF\u1EDBc t\xEDnh \xB7 |Estimated \xB7
\u{1F3E0} Nh\xE0|\u{1F3E0} Home
Nh\xE0|Home
Ch\u1ED7 L\xE0m|Work
Ch\u1ED7 l\xE0m|Work
\u0110ang l\u01B0u: |Saved:
Ch\u01B0a l\u01B0u|Not saved
G\xF5 \u0111\u1ECBa ch\u1EC9|Type an address
G\xF5 \u0111\u1ECBa ch\u1EC9, v\xED d\u1EE5 12 Nova Ave Truganina|Type an address, e.g. 12 Nova Ave Truganina
\u{1F4E1} D\xF9ng v\u1ECB tr\xED hi\u1EC7n t\u1EA1i|\u{1F4E1} Use current location
\u{1F5FA} Ch\u1ECDn tr\xEAn b\u1EA3n \u0111\u1ED3|\u{1F5FA} Pick on the map
\u0110\u1EB7t Nh\xE0|Set Home
\u0110\u1EB7t Ch\u1ED7 L\xE0m|Set Work
Nh\xE0 (\u0111i\u1EC3m xu\u1EA5t ph\xE1t Road Trip)|Home (Road Trip start point)
Ch\u01B0a l\u01B0u \u2014 g\xF5 \u0111\u1ECBa ch\u1EC9, d\xF9ng v\u1ECB tr\xED hi\u1EC7n t\u1EA1i ho\u1EB7c ch\u1ECDn tr\xEAn b\u1EA3n \u0111\u1ED3|Not saved \u2014 type an address, use the current location or pick on the map
Hu\u1EF7|Cancel
Hay \u0110i|Frequent
G\u1EA7n \u0110\xE2y|Recent
\u0110\xE3 L\u01B0u|Saved
Ch\u1ED7 \u0111\xE3 l\u01B0u|Saved places
\u{1F4BC} L\u01B0u ch\u1ED7 \u0111ang \u0111\u1EADu l\xE0 Ch\u1ED7 L\xE0m|\u{1F4BC} Save this parking spot as Work
Nh\u1EADt k\xFD H\xE0nh Tr\xECnh|Journey log
Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o h\xF4m nay|No trips today
H\xF4m nay|Today
H\xF4m qua|Yesterday
Ng\xE0y mai|Tomorrow
B\xE2y gi\u1EDD|Now
Gi\xF3 --|Wind --
M\u01B0a --|Rain --
\u0110ang l\u1EA5y th\u1EDDi ti\u1EBFt\u2026|Getting the weather\u2026
Tr\u1EDDi quang|Clear
N\u1EAFng|Sunny
Nhi\u1EC1u m\xE2y|Cloudy
C\xF3 m\xE2y|Cloudy
M\u01B0a|Rain
M\u01B0a nh\u1EB9|Light rain
Gi\xF4ng|Storm
S\u01B0\u01A1ng m\xF9|Fog
\u0110ang d\xF2 v\u1ECB tr\xED\u2026|Finding location\u2026
\u0110ang d\xF2 GPS\u2026|Finding GPS\u2026
M\u1EA5t GPS|No GPS
m\u1EA5t GPS|no GPS
Ch\u01B0a c\xF3 GPS|No GPS yet
Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS|No GPS fix yet
Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS \u2014 th\u1EED l\u1EA1i sau|No GPS fix yet \u2014 try again later
Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS \u2014 ch\u1EDD ch\xFAt r\u1ED3i b\u1EA5m l\u1EA1i|No GPS fix yet \u2014 wait a moment and tap again
B\u1EA3n m\u1EABu: c\u1EA7n app th\u1EADt c\xF3 GPS|Preview: needs the real app with GPS
V\u1ECB tr\xED c\u1EE7a Tom|Tom's location
\u{1F4CD} V\u1ECB tr\xED c\u1EE7a Tom|\u{1F4CD} Tom's location
\u{1F4CD} V\u1ECB tr\xED hi\u1EC7n t\u1EA1i|\u{1F4CD} Current location
T\u1EEB: V\u1ECB tr\xED hi\u1EC7n t\u1EA1i|From: current location
\u0110i\u1EC7n tho\u1EA1i|Phone
\u0110i\u1EC7n Tho\u1EA1i|Phone
Cu\u1ED9c G\u1ECDi|Calls
Tin Nh\u1EAFn|Messages
G\u1ECDi nh\u1EE1|Missed call
Cu\u1ED9c g\u1ECDi \u0111\u1EBFn|Incoming call
C\xF3 cu\u1ED9c g\u1ECDi|Incoming call
Nghe m\xE1y|Answer
T\u1EEB ch\u1ED1i|Decline
T\u1EEB Ch\u1ED1i|Decline
G\xE1c M\xE1y|Hang up
S\u1ED1 l\u1EA1|Unknown number
S\u1ED1 L\u1EA1|Unknown number
M\xECnh \u0111ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha|I'm driving, I'll call you back
\u0110\xE3 t\u1EEB ch\u1ED1i cu\u1ED9c g\u1ECDi|Call declined
Tr\u1EA3 l\u1EDDi nhanh|Quick reply
\u0110\u1ECDc tin nh\u1EAFn|Read messages
G\u1ECDi & Nh\u1EAFn|Calls & Messages
Tho\xE1t Tom's Car?|Exit Tom's Car?
Tho\xE1t H\u1EB3n|Exit
Ch\u1EA1y N\u1EC1n|Run in background
Tho\xE1t h\u1EB3n s\u1EBD t\u1EAFt GPS v\xE0 OBD-II. Ch\u1EA1y n\u1EC1n th\xEC v\u1EABn \u0111o chuy\u1EBFn \u0111i v\xE0 nghe tr\u1EE3 l\xFD.|Exit turns off GPS and OBD-II. In the background the app still logs trips and listens for the assistant.
Giao Di\u1EC7n|Themes
Ki\u1EC3u giao di\u1EC7n|Theme
M\u1EDF Giao Di\u1EC7n|Open Themes
23 ki\u1EC3u + ki\u1EC3u \u0111\u1ED3ng h\u1ED3 bu\u1ED3ng l\xE1i|23 themes + cockpit gauge styles
Nghe th\u1EED|Test voice
Nghe Th\u1EED|Test
Tr\u1EE3 l\xFD n\xF3i m\u1ED9t c\xE2u m\u1EABu|The assistant says a sample sentence
Gi\u1ECDng m\u1EB7c \u0111\u1ECBnh|Default voice
Gi\u1ECDng \u0111\xE3 ch\u1ECDn|Chosen voice
Th\u1EE5c \u0110oan|Th\u1EE5c \u0110oan
Th\xE1i S\u01A1n|Th\xE1i S\u01A1n
Chung|General
Ng\xF4n ng\u1EEF|Language
Ch\u1EEF tr\xEAn m\u1ECDi m\xE0n h\xECnh|Text on every screen
Ti\u1EBFng Vi\u1EC7t|Ti\u1EBFng Vi\u1EC7t
Ki\u1EC3u gi\u1EDD|Clock format
\u0110\u01A1n v\u1ECB t\u1ED1c \u0111\u1ED9|Speed unit
Tr\u1EE3 L\xFD|Assistant
Tr\u1EE3 l\xFD|Assistant
Gi\u1ECDng \u0111\u1ECDc|Voice
T\u1ED1c \u0111\u1ED9 \u0111\u1ECDc|Speech rate
\u0110\u1ED9 cao gi\u1ECDng|Pitch
G\u1ECDi b\u1EB1ng "Hey Tom"|Wake with "Hey Tom"
\u0110\u1ED9 nh\u1EA1y "Hey Tom"|"Hey Tom" sensitivity
Gi\u1ECDng Ti\u1EBFng Vi\u1EC7t|Vietnamese voice
Gi\u1ECDng Ti\u1EBFng Vi\u1EC7t cho tr\u1EE3 l\xFD|Vietnamese voice for the assistant
T\u1EA3i Gi\u1ECDng Vi\u1EC7t|Download Vietnamese voice
B\u1EA3n \u0110\u1ED3 & Road Trip|Map & Road Trip
M\xE0n h\xECnh H\xE0nh Tr\xECnh l\xE0 b\u1EA3n \u0111\u1ED3|Drive screen is a map
T\u1EF1 hi\u1EC7n b\u1EA3n \u0111\u1ED3 khi xe ch\u1EA1y|Show the map when driving
B\u1EA3n \u0111\u1ED3 n\u1EB1m b\xEAn|Map side
Tr\xE1i|Left
Ph\u1EA3i|Right
\u0110\u1ED9 s\xE1ng b\u1EA3n \u0111\u1ED3|Map brightness
H\u01B0\u1EDBng b\u1EA3n \u0111\u1ED3 khi ch\u1EC9 \u0111\u01B0\u1EDDng|Map orientation while navigating
N\xFAt t\xECm nhanh (H\xE0nh Tr\xECnh)|Quick-search buttons (Drive screen)
Ch\u1EA1m \u0111\u1EC3 b\u1EADt/t\u1EAFt t\u1EEBng n\xFAt \u2014 k\u1EBFt qu\u1EA3 hi\u1EC7n ngay tr\xEAn b\u1EA3n \u0111\u1ED3, \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng th\xEC t\xECm d\u1ECDc \u0111\u01B0\u1EDDng|Tap to turn each button on/off \u2014 results show on the map; while navigating it searches along the route
T\u1EF1 \u0110\u1ED9ng = S\xE1ng ban ng\xE0y, T\u1ED1i ban \u0111\xEAm (theo gi\u1EDD m\u1EB7t tr\u1EDDi m\u1ECDc/l\u1EB7n)|Auto = light by day, dark at night (by sunrise/sunset)
Kho\xE1 b\xE0n ph\xEDm khi xe ch\u1EA1y|Lock keyboard while driving
T\u1EAFt = g\xF5 \u0111\u1ECBa ch\u1EC9 l\xFAc n\xE0o c\u0169ng \u0111\u01B0\u1EE3c (m\u1EB7c \u0111\u1ECBnh)|Off = type an address any time (default)
Nh\u1EAFc khi ch\u1EA1y qu\xE1 t\u1ED1c \u0111\u1ED9|Speeding alert
Ch\u1EC9 nh\u1EAFc khi bi\u1EBFt ch\u1EAFc s\u1ED1 gi\u1EDBi h\u1EA1n, qu\xE1 3 km/g, m\u1ED7i \u0111o\u1EA1n \u0111\u01B0\u1EDDng 1 l\u1EA7n|Only when the limit is known, more than 3 km/h over, once per road
G\u1ECDn, t\u1EF1 to khi g\u1EA7n ch\u1ED7 r\u1EBD|Compact, grows near a turn
Lu\xF4n l\u1EDBn|Always big
\u1EA8n, ch\u1EC9 \u0111\u1ECDc gi\u1ECDng|Hidden, voice only
Ch\u1EA1m v\xE0o b\u0103ng khi \u0111ang ch\u1EA1y c\u0169ng \u0111\u1ED5i \u0111\u01B0\u1EE3c|You can also tap the banner while driving
Nh\u1EAFc camera t\u1ED1c \u0111\u1ED9 + v\xF9ng tr\u01B0\u1EDDng h\u1ECDc|Speed camera + school zone alerts
M\xE0n h\xECnh ch\u1EDD|Idle screen
Ki\u1EC3u m\xE0n h\xECnh ch\u1EDD|Idle screen style
Hi\u1EC7n m\xE0n h\xECnh ch\u1EDD sau|Show idle screen after
Khi \u0111\u1EADu xe v\xE0 l\xE2u kh\xF4ng \u0111\u1EE5ng m\xE0n h\xECnh|When parked and the screen is untouched
N\u1EC1n tr\u1EDDi \u0111\u1ED9ng|Animated sky
M\xE2y tr\xF4i m\u01B0\u1EE3t khi \u0111\u1EADu xe, \u0111\u1EE9ng y\xEAn khi xe ch\u1EA1y|Clouds drift when parked, still when driving
D\u1EF1 b\xE1o theo gi\u1EDD|Hourly forecast
Gi\u1EDD Vi\u1EC7t Nam|Vietnam time
Hi\u1EC7n gi\u1EDD S\xE0i G\xF2n d\u01B0\u1EDBi ng\xE0y th\xE1ng|Show Saigon time under the date
L\u1ECBch h\u1EB9n|Appointments
T\u1EEB Google Calendar|From Google Calendar
Ng\xE0y \xE2m l\u1ECBch|Lunar date
H\xECnh \u0111\u1ECBa \u0111i\u1EC3m|Place photo
Quy\u1EC1n & K\u1EBFt N\u1ED1i|Permissions & Connections
C\u1EA5p Quy\u1EC1n|Grant
\u0110\xE3 c\u1EA5p|Granted
Ch\u01B0a c\u1EA5p|Not granted
\u0110\xE3 c\xF3|Installed
Ch\u01B0a c\xF3|Missing
V\u1ECB tr\xED (GPS)|Location (GPS)
Micro|Microphone
Bluetooth|Bluetooth
C\u1EE5c OBD-II|OBD-II dongle
\u0110\xE3 n\u1ED1i|Connected
Ch\u01B0a n\u1ED1i|Not connected
Ch\u1ECDn C\u1EE5c OBD|Choose OBD dongle
Ngu\u1ED3n t\u1ED1c \u0111\u1ED9|Speed source
GPS (m\u1EB7c \u0111\u1ECBnh)|GPS (default)
H\u1ED3 s\u01A1 xe|Vehicle profile
Nh\u1EAFc thay nh\u1EDBt|Oil change reminder
Nh\u1EAFc b\u01A1m v\u1ECF|Tyre pressure reminder
D\u1ECBu M\u1EAFt|Calm mode
D\u1ECBu m\u1EAFt|Calm mode
Hi\u1EC7u \u1EE9ng m\u01B0a|Rain effect
M\xE0n h\xECnh ch\xE0o|Splash screen
Phi\xEAn b\u1EA3n|Version
Gi\u1EDBi Thi\u1EC7u|About
Tho\xE1t|Exit
1 ph\xFAt|1 minute
3 ph\xFAt|3 minutes
5 ph\xFAt|5 minutes
10 ph\xFAt|10 minutes
Ki\u1EC3u \u0111\u1ED3ng h\u1ED3|Clock style
HTC l\u1EADt s\u1ED1|HTC flip
L\u1EADt s\u1ED1 mini + 5 ng\xE0y|Mini flip + 5 days
B\u1EA3ng s\xE2n bay|Airport board
Kim m\u1EB7t k\xEDnh|Glass analog
S\u1ED1 l\u1EDBn t\u1ED1i gi\u1EA3n|Big minimal
\u0110\u1EADu Xe|Park
\u0110ang Ch\u1EA1y|Driving
Khu d\xE2n c\u01B0|Built-up area
Th\u1ECB tr\u1EA5n|Town
\u0110\u01B0\u1EDDng tr\u01B0\u1EDDng|Open road
L\xEAn|Up
Xu\u1ED1ng|Down
Ph\xF3ng to theo m\xE0n h\xECnh DeX|Fit to the DeX screen
+ Th\xEAm Giao Di\u1EC7n (31 ki\u1EC3u)|+ More Themes (31 styles)
+ Th\xEAm N\xFAt|+ Add Button
. Tom's Car s\u1EBD nh\u1EAFc khi c\u1EA7n. C\u1EA7n b\u1EA1n th\u1EED tr\xEAn Note 8.|. Tom's Car will remind you when needed. Please try it on the Note 8.
1 gi\xE2y|1 s
3 gi\xE2y|3 s
5 gi\xE2y|5 s
350 kPa tr\u01B0\u1EDBc / sau|350 kPa front / rear
A \xB7 2 \xF4|A \xB7 2 boxes
Android (Anh-\xDAc)|Android (Australian)
Android = gi\u1ECDng Anh-\xDAc c\xF3 s\u1EB5n trong m\xE1y \xB7 Piper = gi\u1ECDng t\u1EA3i v\u1EC1, gi\u1ED1ng nhau tr\xEAn m\u1ECDi m\xE1y|Android = the phone's Australian English voice \xB7 Piper = a downloaded voice, the same on every phone
App b\u1EA3n \u0111\u1ED3 ch\xEDnh|Main map app
App b\u1EA3n \u0111\u1ED3, ki\u1EC3u b\u1EA3n \u0111\u1ED3, Nh\xE0, Ch\u1ED7 L\xE0m, 3D|Map app, map style, Home, Work, 3D
B \xB7 V\xF2ng cung|B \xB7 Arc
Bi\u1EC3u t\u01B0\u1EE3ng d\u1ECBch v\u1EE5|Service icons
Bu\u1ED3ng l\xE1i theo giao di\u1EC7n|Cockpit follows the theme
B\xE0i H\xE1t|Songs
B\xE1o L\u1ED7i|Report
B\xE1o l\u1ED7i nhanh|Quick bug report
B\xE1o tr\u01B0\u1EDBc \u0111\u01B0\u1EDDng ray xe l\u1EEDa|Railway crossing warning
B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng, ch\u1EC9 l\xE0n, camera, k\u1EB9t xe, thi\xEAn tai, gi\xE1 x\u0103ng|Direction banner, lanes, cameras, traffic, hazards, fuel prices
B\u0103ng g\u1ECDi ch\u1EC9 ghi "Cu\u1ED9c g\u1ECDi \u0111\u1EBFn", tin nh\u1EAFn ch\u1EC9 ghi "Tin nh\u1EAFn m\u1EDBi" \u2014 kh\xF4ng hi\u1EC7n t\xEAn|Call banner only says "Incoming call", messages only "New message" \u2014 no names shown
B\u1EA3ng ch\u1EC9 l\xE0n (ki\u1EC3u freeway \xDAc)|Lane guidance (Australian freeway style)
B\u1EA3ng t\u1ED1c \u0111\u1ED9 (d\u01B0\u1EDBi La B\xE0n)|Speed panel (under the compass)
B\u1EA3ng \u0111\u1ECF + ti\u1EBFng ting khi v\u01B0\u1EE3t qu\xE1 m\u1EE9c n\xE0y|Red panel + a ding when over this much
B\u1EA5m "Tr\u1EA1m X\u0103ng" \u0111\u1EC3 t\xECm tr\u1EA1m g\u1EA7n nh\u1EA5t|Tap "Fuel" to find the nearest station
B\u1EA5m v\xF4 thi\u1EBFt b\u1ECB Bluetooth \u0111\u1EC3 m\u1EDF ph\u1EA7n Bluetooth c\u1EE7a m\xE1y|Tap a Bluetooth device to open the phone's Bluetooth settings
B\u1EA5m \u25B6 \u0111\u1EC3 ph\xE1t nh\u1EA1c trong m\xE1y|Tap \u25B6 to play music on the phone
B\u1EA7u tr\u1EDDi v\xE0 ch\xE2n tr\u1EDDi|Sky and horizon
B\u1EADt lu\xF4n, kh\xF4ng ch\u1EDD c\u1EA3m bi\u1EBFn \u2014 d\xF9ng khi \u0111i\u1EC7n tho\u1EA1i n\u1EB1m trong h\u1ED9c m\xE0 m\xE0n h\xECnh b\u1ECB n\u1EAFng|Always on, without waiting for the sensor \u2014 for when the phone sits in a holder but the screen gets sun
Cam \xB7 \u0111i\u1EC3m \u0111\u1EBFn \u0111\u1ECF|Orange \xB7 red destination
Cho Ph\xE9p \u0110\u1ECDc L\u1ECBch|Allow Calendar Access
Chuy\u1EBFn \u0110i & \u0110\u1EADu Xe|Trips & Parking
Ch\xE1y, l\u0169, b\xE3o t\u1EEB CFA, CFS v\xE0 S\u1EDF Kh\xED T\u01B0\u1EE3ng \xB7 b\xE1o khi g\u1EA7n ho\u1EB7c tr\xEAn \u0111\u01B0\u1EDDng \u0111i \xB7 Kh\u1EA9n c\u1EA5p tr\xEAn \u0111\u01B0\u1EDDng th\xEC h\u1ECFi t\xECm \u0111\u01B0\u1EDDng tr\xE1nh|Fires, floods, storms from CFA, CFS and the Bureau of Meteorology \xB7 warns when nearby or on your route \xB7 an Emergency on the route offers a detour
Ch\xE9p kh\xF3a API c\u1EE7a HERE r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a \xB7 ch\u01B0a c\xF3 th\xEC d\xF9ng m\xE1y ch\u1EE7 mi\u1EC5n ph\xED|Copy your HERE API key, then tap Paste Key \xB7 without one the free server is used
Ch\u01B0a cho ph\xE9p \u0111\u1ECDc l\u1ECBch trong \u0111i\u1EC7n tho\u1EA1i|Calendar access not allowed yet
Ch\u01B0a c\xF3 ch\u1EB7ng n\xE0o \u2014 ch\u1EA1y xe l\xE0 app t\u1EF1 ghi.|No legs yet \u2014 the app records them as you drive.
Ch\u01B0a l\u01B0u ch\u1ED7 n\xE0o \u2014 b\u1EA5m \u2B50 \u1EDF Hay \u0110i / G\u1EA7n \u0110\xE2y \u0111\u1EC3 l\u01B0u.|Nothing saved yet \u2014 tap \u2B50 in Frequent / Recent to save.
Ch\u01B0a l\u01B0u \u2014 b\u1EA5m \u0111\u1EC3 \u0111\u1EB7t|Not saved \u2014 tap to set
Ch\u01B0a sao l\u01B0u|Not backed up yet
Ch\u01B0a th\u1EA5y|Not found
Ch\u01B0a th\u1EA5y c\u1EE5c OBD|No OBD adapter found
Ch\u1EA1m v\xE0o b\u1EA3ng tr\xEAn b\u1EA3n \u0111\u1ED3 c\u0169ng \u0111\u1ED5i ki\u1EC3u|Tapping the panel on the map also changes the style
Ch\u1EA1y Th\u1EED|Start Demo
Ch\u1EA1y th\u1EED t\u1EA1i nh\xE0|Demo drive at home
Ch\u1EBF \u0110\u1ED9 N\u1EAFng (b\u1EADt tay)|Sun Mode (manual)
Ch\u1EC9 khi b\u1EA5m n\xFAt P|Only when I tap P
Ch\u1EC9 v\u1EDBi b\u1EA3n \u0111\u1ED3 Vector \xB7 m\xE1y y\u1EBFu th\xEC app t\u1EF1 t\u1EAFt cho m\u01B0\u1EE3t|Vector map only \xB7 turned off automatically on slow phones
Ch\u1ECDn b\xE0i v\xE0 \u0111\xE0i|Choose songs and stations
Ch\u1ECDn file sao l\u01B0u Tom\u2019s Car (m\xE1y c\u0169 ho\u1EB7c m\xE1y m\u1EDBi \u0111\u1EC1u \u0111\u01B0\u1EE3c)|Pick a Tom's Car backup file (from this phone or another)
Ch\u1ECDn l\xE0 \u0111\u1ED5i ngay. Ki\u1EC3u v\u1EBD G\u1ED1c / Low-Poly \xE1p d\u1EE5ng cho m\u1ECDi giao di\u1EC7n; nh\xF3m Low-Poly lu\xF4n v\u1EBD Low-Poly.|Changes right away. Original / Low-Poly drawing applies to every theme; the Low-Poly group always draws Low-Poly.
Ch\u1ECDn m\u1ED9t c\u1EA3nh b\xEAn d\u01B0\u1EDBi l\xE0 n\u1EC1n \u0111\u1ED5i sang low-poly \xB7 khi ch\u1EC9 \u0111\u01B0\u1EDDng lu\xF4n hi\u1EC7n b\u1EA3n \u0111\u1ED3|Pick a scene below to use a low-poly background \xB7 the map always shows while navigating
Ch\u1ECDn ngu\u1ED3n nghe|Choose a source
Ch\u1ED7 hay \u0111i|Frequent places
Ch\u1ED7 \u0111\u01B0\u1EDDng ray c\u1EAFt ngang \u0111\u01B0\u1EDDng (level crossing) \u2014 d\u1EEF li\u1EC7u OpenStreetMap|Where a railway crosses the road (level crossing) \u2014 OpenStreetMap data
Cu\u1ED9c G\u1ECDi & Tin Nh\u1EAFn|Calls & Messages
C\xC1C CH\u1EB6NG GH\xC9 \xB7 6|STOPS \xB7 6
C\xD2N L\u1EA0I|REMAINING
C\xE1c c\xE2u c\xF3 s\u1EB5n khi b\u1EA5m \u21A9 Tr\u1EA3 L\u1EDDi tr\xEAn b\u0103ng tin nh\u1EAFn|Ready-made replies when you tap \u21A9 Reply on a message banner
C\xE1ch m\u1EDF app tr\xEAn DeX v\xE0 \u0111i\u1EC7n tho\u1EA1i|How apps open on DeX and the phone
C\u1EA3m bi\u1EBFn \xE1nh s\xE1ng c\u1EE7a \u0111i\u1EC7n tho\u1EA1i th\u1EA5y n\u1EAFng chi\u1EBFu th\u1EB3ng \u2192 t\u01B0\u01A1ng ph\u1EA3n cao, ch\u1EEF \u0111\u1EADm, b\u1EA3ng \u0111\u1EB7c; h\u1EBFt n\u1EAFng 30 gi\xE2y m\u1EDBi tr\u1EDF l\u1EA1i|When the light sensor sees direct sun \u2192 high contrast, bold text, solid panels; back to normal 30 s after the sun is gone
C\u1EA3nh b\xE1o thi\xEAn tai (VIC + Nam \xDAc)|Hazard warnings (VIC + SA)
C\u1EA3nh ch\u1EA1y r\u1EA5t ch\u1EADm khi xe ch\u1EA1y|Scene moves very slowly while driving
C\u1EA7n b\u1EA3n 0.9.5 tr\u1EDF l\xEAn \u0111\u1EC3 Tom\u2019s Car ph\xE1t ng\u1EA7m v\xE0 xem th\u01B0 vi\u1EC7n|Needs version 0.9.5 or later for background play and the library
C\u1EE5c OBD-II, h\u1ED3 s\u01A1 xe, nh\u1EAFc b\u1EA3o d\u01B0\u1EE1ng|OBD-II adapter, vehicle profile, service reminders
Danh s\xE1ch b\xE0i v\xE0 \u0111\xE0i|Songs and stations
DeX Labs \u2192 "Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc"|DeX Labs \u2192 "Force apps to resize"
DeX Labs: Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc|DeX Labs: Force apps to resize
D\xE1n Kh\xF3a|Paste Key
D\u1EA3i m\u1ECFng|Thin strip
D\u1EA3i s\xE1ng c\xF3 m\u0169i t\xEAn ch\u1EA1y theo h\u01B0\u1EDBng \u0111i|A glowing band with arrows moving in the travel direction
D\u1EABn \u0110\u01B0\u1EDDng & C\u1EA3nh B\xE1o|Navigation & Alerts
D\u1ECBu M\u1EAFt khi xe ch\u1EA1y|Calm mode while driving
D\u1EF1a theo b\u1ED9 bi\u1EC3n c\u1EE7a QLD TMR \u2014 CC BY 4.0|Based on the QLD TMR sign set \u2014 CC BY 4.0
Ghi chuy\u1EBFn \u0111i|Record trips
Ghi chuy\u1EBFn, nh\u1EADt k\xFD, ch\u1ED7 \u0111\u1EADu xe, \u0111\u1ED3ng h\u1ED3 km|Trip recording, log, parking spot, odometer
Ghi ch\u1ED7 \u0111\u1EADu xe|Save parking spot
Ghi v\u1ECB tr\xED GPS, h\u01B0\u1EDBng b\u1EA3n \u0111\u1ED3, c\xE2u ch\u1EC9 \u0111\u01B0\u1EDDng\u2026 \u0111\u1EC3 g\u1EEDi Claude s\u1EEDa l\u1ED7i b\u1EA3n \u0111\u1ED3 \xB7 ch\u1EC9 l\u01B0u trong m\xE1y|Records GPS, map heading, directions\u2026 to send to Claude for map fixes \xB7 kept on the phone only
Gi\xE1 hi\u1EC7n theo lo\u1EA1i n\xE0y|Prices shown for this fuel
Gi\xE1 x\u0103ng \u1EDF c\xE2y x\u0103ng|Fuel prices at stations
Gi\u1EA3 l\u1EADp xe ch\u1EA1y theo tuy\u1EBFn c\xF3 s\u1EB5n (Deanside \u2192 M80) \u0111\u1EC3 coi ch\u1EC9 l\xE0n, c\u1EA3nh b\xE1o, gi\u1ECDng \u0111\u1ECDc|Simulates driving a set route (Deanside \u2192 M80) to check lanes, alerts and the voice
Gi\u1ECDng N\xF3i & Tr\u1EE3 L\xFD|Voice & Assistant
Gi\u1ECDng Piper (ti\u1EBFng Anh, ch\u1EA1y kh\xF4ng c\u1EA7n m\u1EA1ng)|Piper voice (English, works offline)
Gi\u1ECDng Vi\u1EC7t, gi\u1ECDng Anh, \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng, "Hey Tom"|Vietnamese voice, English voice, spoken directions, "Hey Tom"
Gi\u1ECDng c\xF3 s\u1EB5n trong m\xE1y|Voices on the phone
Gi\u1ECDng ti\u1EBFng Anh|English voice
Gi\u1ECDng ti\u1EBFng Anh trong m\xE1y|English voice on the phone
Gi\u1ECDng ti\u1EBFng Vi\u1EC7t trong m\xE1y|Vietnamese voice on the phone
Gi\u1ECDng \xDAc (AU) \u0111\u1EE9ng \u0111\u1EA7u \xB7 b\u1EA5m l\xE0 nghe th\u1EED|Australian (AU) voices first \xB7 tap to hear a sample
Gi\u1EDD S\xE0i G\xF2n tr\xEAn thanh tr\xEAn c\xF9ng v\xE0 m\xE0n h\xECnh ch\u1EDD|Saigon time on the top bar and the idle screen
Gi\u1EDD \xB7 c\xE2u tr\u1EE3 l\xFD nghe \xB7 \u0111\u1ED9 ch\u1EAFc|Time \xB7 what the assistant heard \xB7 confidence
Gom \u1EA3nh m\xE0n h\xECnh + nh\u1EADt k\xFD l\u1ED7i + GPS 5 ph\xFAt g\u1EA7n nh\u1EA5t th\xE0nh 1 file \u0111\u1EC3 g\u1EEDi Claude|Packs a screenshot + error log + the last 5 min of GPS into 1 file to send to Claude
G\xF3c nghi\xEAng t\u1EF1 \u0111\u1ED9ng|Automatic tilt
G\u1EEDi Chuy\u1EBFn \u0110i|Send Trip
G\u1EEDi chuy\u1EBFn \u0111i|Send trip
G\u1EEDi k\xE8m khi b\xE1o l\u1ED7i|Included with bug reports
HERE (khi c\xF3 kh\xF3a) \xB7 OSRM|HERE (with a key) \xB7 OSRM
HERE, VicTraffic, Servo Saver \u2014 m\u1ED7i kh\xF3a c\xF3 tr\u1EA1ng th\xE1i|HERE, VicTraffic, Servo Saver \u2014 each key shows its status
Heading up: the direction of travel is always at the top, like Google Maps \xB7 n\xFAt la b\xE0n c\u0169ng \u0111\u1ED5i \u0111\u01B0\u1EE3c|Heading up: the direction of travel is always at the top, like Google Maps \xB7 the compass button also switches it
HiAce C\u1EE7a Tom|Tom's HiAce
H\xF4m Nay|Today
KI\u1EC2U V\u1EBC|DRAWING STYLE
Kho\u1EA3ng 2 gi\xE2y \xB7 k\xEAu khi m\u1EDF app sau Tho\xE1t H\u1EB3n (Ch\u1EA1y N\u1EC1n r\u1ED3i quay l\u1EA1i th\xEC kh\xF4ng k\xEAu) \xB7 \u0111ang c\xF3 nh\u1EA1c th\xEC nh\u1EA1c nh\u1ECF xu\u1ED1ng m\u1ED9t ch\xFAt|About 2 s \xB7 plays when the app opens after a full exit (not when coming back from the background) \xB7 music dips a little if playing
Kho\u1EA3ng 2 tu\u1EA7n tr\u01B0\u1EDBc v\xE0 sau T\u1EBFt: m\xE0n h\xECnh ch\u1EDD d\xF9ng ki\u1EC3u T\u1EBFt mi\u1EC1n Nam|About 2 weeks before and after T\u1EBFt: the idle screen uses the Southern T\u1EBFt style
Kh\xF3a D\u1ECBch V\u1EE5|Service Keys
Kh\xF3a HERE \u2014 t\xECm \u0111\u01B0\u1EDDng c\xF3 k\u1EB9t xe|HERE key \u2014 routes that know the traffic
Kh\xF3a Servo Saver (gi\xE1 x\u0103ng Victoria)|Servo Saver key (Victorian fuel prices)
Kh\xF3a VicTraffic (S\u1EDF Giao Th\xF4ng Victoria)|VicTraffic key (Victorian Department of Transport)
Kh\xF4i Ph\u1EE5c|Restore
Kh\xF4i ph\u1EE5c t\u1EEB file|Restore from a file
Kh\xF4ng bao gi\u1EDD hi\u1EC7n khi \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng ho\u1EB7c xe \u0111ang ch\u1EA1y|Never shown while navigating or driving
Kh\xF4ng n\u1ED1i Bluetooth xe, kh\xF4ng c\u1EAFm DeX \u2192 kh\xF4ng hi\u1EC7n cu\u1ED9c g\u1ECDi, tin nh\u1EAFn|Not on the car's Bluetooth and not on DeX \u2192 no calls or messages shown
Kh\xF4ng s\u1EA1c|Not charging
Ki\u1EC3u b\u0103ng cu\u1ED9c g\u1ECDi t\u1EDBi|Incoming call banner style
Ki\u1EC3u b\u0103ng g\u1ECDi, ri\xEAng t\u01B0, t\u1EF1 nh\u1EAFn l\u1EA1i|Call banner style, privacy, auto-reply
Ki\u1EC3u c\u0169|Classic
Ki\u1EC3u giao di\u1EC7n, \u0111\u1ED3ng h\u1ED3 thanh tr\xEAn, \u0111\u1ED9 trong su\u1ED1t, n\u1EAFng, d\u1ECBu m\u1EAFt|Theme, top-bar clock, transparency, sun mode, calm mode
Ki\u1EC3u icon b\u1EA3n \u0111\u1ED3|Map icon style
Ki\u1EC3u v\u1EBD b\u1EA3n \u0111\u1ED3|Map drawing type
Ki\u1EC3u \u0111\u1ED3ng h\u1ED3, \xE2m l\u1ECBch, l\u1ECBch C\xF4ng gi\xE1o, T\u1EBFt, gi\u1EDD VN|Clock style, lunar date, Catholic calendar, T\u1EBFt, Vietnam time
K\xE9o qua tr\xE1i cho thanh nh\u1EA1c trong h\u01A1n, th\u1EA5y b\u1EA3n \u0111\u1ED3 ph\xEDa sau|Slide left for a more see-through music bar that shows the map behind
K\xE9o thanh cam (bu\xF4ng tay t\u1EF1 h\xEDt v\xE0o n\u1EA5c) \xB7 ch\u1EA1m 2 l\u1EA7n \u0111\u1EC3 \u0111\u1ED5i nhanh 2 c\u1EE1 hay d\xF9ng \xB7 \u0111ang ch\u1EA1y v\u1EABn k\xE9o \u0111\u01B0\u1EE3c|Drag the orange bar (snaps to a step) \xB7 double-tap to switch between 2 favourite sizes \xB7 works while driving
K\xEAu c\u1EA3 khi m\xE1y \u0111\u1EC3 Rung / Im L\u1EB7ng|Play even on Vibrate / Silent
K\u1EB9t xe, tai n\u1EA1n tr\xEAn b\u1EA3n \u0111\u1ED3|Traffic and crashes on the map
La b\xE0n \u2014 v\u1EC1 v\u1ECB tr\xED xe, theo h\u01B0\u1EDBng xe ch\u1EA1y|Compass \u2014 back to the car, heading up
Logo + phi\xEAn b\u1EA3n \xB7 ch\u1EA1m \u0111\u1EC3 v\xE0o s\u1EDBm|Logo + version \xB7 tap to skip
Logo h\xE3ng|Brand logos
Lo\u1EA1i x\u0103ng|Fuel type
L\u01B0\u1EE3t HERE Traffic th\xE1ng n\xE0y|HERE Traffic calls this month
L\u1EA7n g\u1ECDi g\u1EA7n \u0111\xE2y|Recent wake-ups
L\u1EC5 h\xF4m nay \xB7 m\xF9a ph\u1EE5ng v\u1EE5 \xB7 m\xE0u \xE1o l\u1EC5 \u2014 hi\u1EC7n d\u01B0\u1EDBi \u0111\u1ED3ng h\u1ED3 m\xE0n h\xECnh ch\u1EDD|Today's feast \xB7 liturgical season \xB7 vestment colour \u2014 shown under the idle clock
L\u1ECACH H\u1EB8N|APPOINTMENTS
L\u1ECBch|Calendar
L\u1ECBch C\xF4ng gi\xE1o|Catholic calendar
L\u1EDDi B\xE0i H\xE1t|Lyrics
Mi\u1EC5n ph\xED 5.000 l\u01B0\u1EE3t/th\xE1ng \u2014 app ch\u1EC9 h\u1ECFi khi \u0111ang ch\u1EA1y, 4 ph\xFAt/l\u1EA7n, t\u1EDBi 4.800 th\xEC t\u1EF1 ng\u01B0ng|Free for 5,000 calls a month \u2014 asked only while driving, every 4 min, stops by itself at 4,800
M\xC0U TR\u1EE4 XE + TAPL\xD4|PILLAR + DASH COLOUR
M\xE0n H\xECnh Ch\u1EDD|Idle Screen
M\xE0n h\xECnh l\xFAc t\u1EAFt app|Screen when the app closes
M\xE0u b\u1EA3n \u0111\u1ED3 (S\xE1ng / T\u1ED1i)|Map colours (Light / Dark)
M\xE1y d\u1EA7u \xB7 c\u1ED5ng OBD 16 ch\xE2n|Diesel \xB7 16-pin OBD port
M\xE1y n\xF3ng ho\u1EB7c h\xECnh gi\u1EF1t th\xEC t\u1EA1m t\u1EAFt nh\xE0 3D v\xE0 \u0111\u1ED3i n\xFAi|When the phone runs hot or the picture stutters, 3D buildings and hills pause
M\xE1y \u0111ang ch\u1EA1y|This device
M\u0169i t\xEAn t\u1EEBng l\xE0n, l\xE0n n\xEAn \u0111i s\xE1ng l\xEAn \xB7 \u0111\u01B0\u1EDDng thi\u1EBFu d\u1EEF li\u1EC7u l\xE0n th\xEC ch\u1EC9 hi\u1EC7n b\u1EA3ng xanh|An arrow per lane, the lanes to use light up \xB7 roads without lane data show the green sign only
M\u0169i t\xEAn xe, \u0111i\u1EC3m xu\u1EA5t ph\xE1t, ch\u1EB7ng gh\xE9, \u0111i\u1EC3m \u0111\u1EBFn|Car arrow, start, stops, destination
M\u1EB9o: n\u1EBFu Waze kh\xF4ng ch\u1ECBu ph\xF3ng to, b\u1EADt|Tip: if Waze will not go full size, turn on
M\u1ECDi l\u1EF1a ch\u1ECDn, ch\u1ED7 quen, l\u1ECBch s\u1EED chuy\u1EBFn \u0111i, c\xE1c kh\xF3a \u2192 1 file trong T\u1EA3i V\u1EC1 (Download)|Every setting, saved places, trip history and keys \u2192 1 file in Downloads
M\u1EDF Tom\u2019s Car l\xE0 ph\xE1t ti\u1EBFp b\xE0i / \u0111\xE0i / t\u1EADp podcast \u0111ang nghe d\u1EDF (m\u1EB7c \u0111\u1ECBnh t\u1EAFt)|Opening Tom's Car resumes the song / station / podcast you were on (off by default)
M\u1EDF app th\xEC v\xE0o|Open the app on
Nghi\xEAng 3D khi ch\u1EA1y|3D tilt while driving
Ngh\u1EC7 S\u0129|Artists
Ngu\u1ED3n nh\u1EA1c|Music source
Ngu\u1ED3n nh\u1EA1c, thanh nh\u1EA1c, s\xF3ng nh\u1EA1c|Music source, music bar, wave
Ng\xF4n ng\u1EEF gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng|Voice language
Ng\xF4n ng\u1EEF, gi\u1EDD, \u0111\u01A1n v\u1ECB, m\u1EDF app, nh\u1EA1c ch\xE0o, sao l\u01B0u, b\xE1o l\u1ED7i|Language, time, units, start-up, start-up sound, backup, bug report
Nh\xE0 3D|3D buildings
Nh\xE0 gi\xE1o Vi\u1EC7t Nam|Vietnamese Teachers' Day
Nh\u1EA1c trong m\xE1y \xB7 n\xFAt tr\xEAn v\xF4 l\u0103ng, tai nghe v\xE0 m\xE0n h\xECnh kho\xE1 \u0111\u1EC1u \u0111i\u1EC1u khi\u1EC3n \u0111\u01B0\u1EE3c|Music on the phone \xB7 steering-wheel buttons, headsets and the lock screen all control it
Nh\u1EA1c t\u1EF1 nh\u1ECF l\u1EA1i trong l\xFAc gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng n\xF3i|Music dips while the voice speaks
Nh\u1EADt K\xFD Road Trip|Road Trip Log
Nh\u1EADt k\xFD Road Trip|Road Trip log
N\xFAt L\u1EDBn|Big Buttons
N\u1EC0N M\xC0N H\xCCNH CH\xCDNH|MAIN SCREEN BACKGROUND
N\u1EC1n t\u1ED1i v\xE0 m\u1EDD h\u01A1n|Darker, softer background
Ph\xE1t|Play
Pin thi\u1EBFt b\u1ECB|Device battery
Qu\u1EB9o tr\xE1i, qu\u1EB9o ph\u1EA3i, b\xF9ng binh\u2026 b\u1EB1ng gi\u1ECDng Vi\u1EC7t \xB7 t\u1EAFt nhanh b\u1EB1ng n\xFAt \u{1F50A} c\u1EA1nh gi\u1EDD t\u1EDBi|Turn left, turn right, roundabouts\u2026 spoken aloud \xB7 mute quickly with \u{1F50A} next to the arrival time
Ra kh\u1ECFi xe l\xE0 gi\u1EA5u h\u1EBFt|Hide everything when out of the car
Sao L\u01B0u|Back Up
Sao l\u01B0u c\xE0i \u0111\u1EB7t|Back up settings
Sau m\xE0n h\xECnh ch\xE0o \xB7 app t\u1EF1 m\u1EDF l\u1EA1i sau s\u1EF1 c\u1ED1 th\xEC v\u1EC1 \u0111\xFAng m\xE0n h\xECnh \u0111ang xem|After the splash \xB7 after a crash the app reopens on the screen you were on
S\xF3ng th\u1EA5p hay cao l\xEAn trong thanh nh\u1EA1c|How tall the wave is in the music bar
S\xF3ng \u1EDF m\xE9p d\u01B0\u1EDBi thanh nh\u1EA1c|Wave along the bottom of the music bar
S\u1ED1 t\u1ED1c \u0111\u1ED9, b\u1EA3ng t\u1ED1c \u0111\u1ED9, nh\u1EAFc qu\xE1 t\u1ED1c \u0111\u1ED9|Speed numbers, speed panel, speeding alerts
Thanh t\xE1c v\u1EE5 DeX|DeX taskbar
Theo AS 1742.6 (n\u1EC1n xanh, h\xECnh tr\u1EAFng)|To AS 1742.6 (blue background, white symbol)
Theo app = \u0111\u1ED5i app sang English th\xEC gi\u1ECDng c\u0169ng n\xF3i ti\u1EBFng Anh \xB7 c\xF3 n\xFAt \u0111\u1ED5i nhanh tr\xEAn m\xE0n h\xECnh ch\u1EC9 \u0111\u01B0\u1EDDng|Follow app = switching the app to English makes the voice speak English too \xB7 quick switch button on the navigation screen
Thi\u1EBFt B\u1ECB \u0110ang K\u1EBFt N\u1ED1i|Connected Devices
Thi\u1EBFt b\u1ECB \u0111ang k\u1EBFt n\u1ED1i|Connected devices
Tho\xE1t Tom's Car|Exit Tom's Car
Tho\xE1t ch\u01B0\u01A1ng tr\xECnh|Exit the app
Thu g\u1ECDn Workspace|Collapse Workspace
Thu g\u1ECDn b\u1EA3ng|Collapse panel
Th\xE1i S\u01A1n (male)|Th\xE1i S\u01A1n (male)
Th\xE1ng sau|Next month
Th\xE1ng tr\u01B0\u1EDBc|Previous month
Th\xEAm ch\u1EB7ng|Add stop
Th\xEAm l\u1EF1a ch\u1ECDn|More options
Th\xEAm \u2014 Nh\u1EADt K\xFD chuy\u1EBFn \u0111i|More \u2014 trip log
Th\xF4ng tin app|About the app
Th\u01B0 M\u1EE5c|Folders
Th\u1EDDi gian \u01B0\u1EDBc t\xEDnh theo \u0111\u01B0\u1EDDng, ch\u01B0a t\xEDnh k\u1EB9t xe.|Estimated time from the roads, not counting traffic.
Th\u1EDDi ti\u1EBFt n\u01A1i \u0111\u1EBFn|Weather at destination
Th\u1EDDi ti\u1EBFt: \u0111ang l\u1EA5y|Weather: loading
Th\u1EE5c \u0110oan (female)|Th\u1EE5c \u0110oan (female)
Th\u1EED 1 app (ph\xF3ng to h\u1EBFt)|Try 1 app (full size)
Tin nh\u1EAFn m\u1EDBi d\xF9ng c\xF9ng ki\u1EC3u|New messages use the same style
Ti\u1EBFn \u0111\u1ED9 chuy\u1EBFn \u2014 b\u1EA5m xem nh\u1EADt k\xFD|Trip progress \u2014 tap for the log
Tom's Car (c\xF3 s\u1EB5n)|Tom's Car (built in)
Tom\u2019s Car: nh\u1EA1c trong m\xE1y, radio, podcast c\xF3 s\u1EB5n trong app \xB7 ho\u1EB7c \u0111i\u1EC1u khi\u1EC3n app nh\u1EA1c kh\xE1c|Tom's Car: music on the phone, radio and podcasts built in \xB7 or control another music app
Trang web ch\xEDnh th\u1EE9c c\u1EE7a t\u1EEBng h\xE3ng|Each brand's official website
Tr\xEAn \xF4 gi\u1EDD t\u1EDBi: tr\u1EDDi l\xFAc Tom t\u1EDBi n\u01A1i|On the arrival box: the weather when you arrive
Tr\u0103ng khuy\u1EBFt|Crescent moon
Tr\u01B0\u1EDBc (0.9.0)|Before (0.9.0)
Tr\u1EDDi \u0111\u1ED5i m\xE0u theo gi\u1EDD, s\u01B0\u01A1ng m\u1EDD ph\xEDa xa khi nghi\xEAng b\u1EA3n \u0111\u1ED3|The sky changes with the time of day, haze in the distance when the map tilts
Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i (s\u1EB5n s\xE0ng)|Voice assistant (ready)
T\xECm trong C\xE0i \u0110\u1EB7t|Search Settings
\u{1F50D} T\xECm trong C\xE0i \u0110\u1EB7t|\u{1F50D} Search Settings
T\xECm \u0111\u01B0\u1EDDng|Routing
T\xF2a nh\xE0 n\u1ED5i kh\u1ED1i \xB7 nh\xE0 g\u1EA7n xe ho\u1EB7c che \u0111\u01B0\u1EDDng t\u1EF1 m\u1EDD \u0111i|Buildings stand up in 3D \xB7 buildings near the car or over the route fade out
T\u1EA1o chuy\u1EBFn m\u1EDBi|New trip
T\u1EA3i Gi\u1ECDng Piper|Download Piper Voice
T\u1EAFt = c\u1EA3nh \u0111\u1EE9ng y\xEAn khi xe ch\u1EA1y (\u0111\u1EE1 nh\u1EE9c m\u1EAFt)|Off = the scene stays still while driving (easier on the eyes)
T\u1EAFt th\xEC m\xE1y \u0111\u1EC3 Rung ho\u1EB7c Im L\u1EB7ng s\u1EBD kh\xF4ng k\xEAu|Off = silent when the phone is on Vibrate or Silent
T\u1ED1c \u0110\u1ED9|Speed
T\u1EEB Servo Saver (Victoria) \xB7 gi\xE1 tr\u1EC5 24 ti\u1EBFng \xB7 c\u1EA7n Kh\xF3a Servo Saver|From Servo Saver (Victoria) \xB7 prices 24 hours old \xB7 needs a Servo Saver key
T\u1EF1 ch\u1ECDn (\xDAc)|Automatic (Australian)
T\u1EF1 gi\u1EA3m 3D khi m\xE1y y\u1EBFu|Ease off 3D on slow phones
T\u1EF1 ph\xE1t ti\u1EBFp khi l\xEAn xe|Resume playing in the car
T\u1EF1 \u0111\u1ED5i c\u1EA3nh theo v\xF9ng|Change scene by area
T\u1EF1 \u0111\u1ED5i khi n\u1EAFng g\u1EAFt|Switch in strong sun
T\u1EF1 \u0111\u1ED5i sang ki\u1EC3u T\u1EBFt|Switch to the T\u1EBFt style
T\u1EF1 \u0111\u1ED9ng|Automatic
T\u1EF1 \u0111\u1ED9ng: ch\u1EA1y r\u1ED3i d\u1EEBng h\u01A1n 3 ph\xFAt l\xE0 ghi \xB7 Ch\u1EC9 khi b\u1EA5m: menu \u22EF \u203A \u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y|Automatic: saved after driving and stopping for over 3 min \xB7 Only when I tap: menu \u22EF \u203A \u{1F17F} Park Here
Vector \xA9 OpenFreeMap \xB7 ki\u1EC3u c\u0169 \xA9 Esri \xB7 \u0110\u1ECBa H\xECnh \xA9 OpenTopoMap \xB7 V\u1EC7 Tinh \xA9 Esri|Vector \xA9 OpenFreeMap \xB7 classic \xA9 Esri \xB7 Terrain \xA9 OpenTopoMap \xB7 Satellite \xA9 Esri
Vector: ch\u1EEF lu\xF4n \u0111\u1EE9ng th\u1EB3ng, xoay m\u01B0\u1EE3t, nghi\xEAng 3D \xB7 Ki\u1EC3u c\u0169: d\xF9ng \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 offline \u0111\xE3 t\u1EA3i \xB7 \u0111\u1ED5i xong m\u1EDF l\u1EA1i app|Vector: labels stay upright, smooth rotation, 3D tilt \xB7 Classic: works with downloaded offline maps \xB7 reopen the app after changing
Vi\u1EC1n m\u1EA3nh \u0111\u1EC1u 4 c\u1EA1nh; t\u1EAFt = kh\xF4ng vi\u1EC1n (m\u1EB7c \u0111\u1ECBnh)|A thin edge on all 4 sides; off = no edge (default)
Vi\u1EC1n s\xE1ng ch\u1EA1y (m\xE0n h\xECnh ch\xEDnh)|Moving edge light (main screen)
Vi\u1EC1n s\xE1ng tr\xEAn m\xE0n h\xECnh ch\u1EDD|Edge light on the idle screen
Vu\u1ED1t \u0111\u1EC3 \u0111\u1ED5i th\xE1ng \xB7 s\u1ED1 \u0111\u1ECF = ng\xE0y ngh\u1EC9 \xB7 xanh l\xE1 = l\u1EC5 \xDAc \xB7 h\u1ED3ng = l\u1EC5 Vi\u1EC7t|Swipe to change month \xB7 red = holiday \xB7 green = Australian holiday \xB7 pink = Vietnamese holiday
V\u01B0\u1EE3t bao nhi\xEAu m\u1EDBi b\xE1o|Alert when over by
V\u1EC1 H\xE0nh Tr\xECnh|Back to Journey
V\u1EC7 Tinh nh\u1EB9 khi ch\u1EA1y nhanh|Light satellite at speed
Trong ph\u1ED1 nghi\xEAng \xEDt, l\xEAn freeway nghi\xEAng nhi\u1EC1u, g\u1EA7n ch\u1ED7 r\u1EBD t\u1EF1 ph\xF3ng to|Less tilt in town, more on freeways, zooms in near turns
Xanh d\u01B0\u01A1ng|Blue
Xem c\u1EA3 n\u0103m|Whole year
Xem tr\u01B0\u1EDBc|Preview
\xC1p su\u1EA5t v\u1ECF (b\u01A1m ngu\u1ED9i)|Tyre pressure (cold)
\xC2m l\u01B0\u1EE3ng gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng|Voice volume
\u0110ANG CH\u1EA0Y TR\xCAN|NOW ON
\u0110ANG D\xD9NG|IN USE
\u0110I \u0110\xC2U?|WHERE TO?
\u0110ang d\xF9ng V\u1EC7 Tinh m\xE0 ch\u1EA1y tr\xEAn 80 km/g ho\u1EB7c xem c\u1EA3 tuy\u1EBFn th\xEC t\u1EA1m d\xF9ng b\u1EA3n \u0111\u1ED3 th\u01B0\u1EDDng cho nh\u1EB9 m\xE1y|On Satellite above 80 km/h or when viewing the whole route, the normal map is used for a while to keep things smooth
\u0110ang l\u1EA5y\u2026|Loading\u2026
\u0110ang t\u1EA3i\u2026|Loading\u2026
\u0110i qua th\xE0nh ph\u1ED1, ngo\u1EA1i \xF4, \u0111\u1ED3ng qu\xEA, r\u1EEBng, bi\u1EC3n\u2026 c\u1EA3nh t\u1EF1 \u0111\u1ED5i (c\u1EA3nh Low-Poly)|Through city, suburbs, country, forest, coast\u2026 the scene changes by itself (Low-Poly scenes)
\u0110\xF3ng l\u1ECBch|Close calendar
\u0110\xF3ng s\u1EB5n trong app l\xFAc build|Packed into the app at build time
\u0110\u0103ng k\xFD mi\u1EC5n ph\xED \u1EDF opendata.transport.vic.gov.au (m\u1EE5c API tokens), ch\xE9p kh\xF3a r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a|Register free at opendata.transport.vic.gov.au (API tokens), copy the key, then tap Paste Key
B\u1EA5m gi\u1EEF thanh nh\u1EA1c (ho\u1EB7c \u0111\u0129a) n\u1EEDa gi\xE2y r\u1ED3i k\xE9o \u0111i \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c \xB7 th\u1EA3 g\u1EA7n m\xE9p t\u1EF1 h\xEDt v\xF4|Hold the music bar (or disc) for half a second, then drag it anywhere \xB7 drop near an edge and it snaps in
Ch\u01B0a c\u1EA5p quy\u1EC1n \u0111\u1ECDc b\xE0i \u0111ang ph\xE1t \u2014 b\u1EA5m \u0111\u1EC3 c\u1EA5p|No permission to read what is playing \u2014 tap to allow
Ch\u1EA1y th\u1EED ngay, kh\xF4ng c\u1EA7n m\u1EDF l\u1EA1i app|Try it now without reopening the app
Ch\u1ECDn l\xE0 th\u1EA5y li\u1EC1n \u1EDF khung xem tr\u01B0\u1EDBc|Shows right away in the preview
D\u01B0\u1EDBi 3 gi\xE2y \xB7 ch\u1EA1m b\u1EA5t c\u1EE9 \u0111\xE2u \u0111\u1EC3 b\u1ECF qua \xB7 m\u1EDF l\u1EA1i trong 5 ph\xFAt th\xEC ch\u1EA1y b\u1EA3n ng\u1EAFn \xB7 T\u1EAFt = m\xE0n h\xECnh ch\xE0o ki\u1EC3u c\u0169|Under 3 seconds \xB7 tap anywhere to skip \xB7 reopened within 5 minutes plays the short one \xB7 Off = the old logo screen
D\u1EA3i c\u1EF1c quang|Aurora
Giao di\u1EC7n thanh nh\u1EA1c|Music bar style
G\u1ED7 & \u0111\u1ED3ng|Wood & copper
Hi\u1EC7n t\u1EA5t c\u1EA3 n\xFAt t\xECm nhanh|Show all quick-search buttons
Hi\u1EC7u \u1EE9ng s\xF3ng|Wave effect
Ho\u1EB7c ch\u1EA1m 2 l\u1EA7n v\xE0o ch\u1ED7 tr\u1ED1ng tr\xEAn thanh nh\u1EA1c \xB7 ch\u1EA1m 2 l\u1EA7n v\xE0o \u0111\u0129a \u0111\u1EC3 m\u1EDF l\u1EA1i \xB7 \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng th\xEC t\u1EF1 thu|Or double-tap an empty spot on the music bar \xB7 double-tap the disc to open it again \xB7 folds by itself while navigating
H\u1EA1t s\xE1ng|Glowing dots
K\xEDnh m\u1EDD|Frosted glass
Ng\u1EABu nhi\xEAn|Random
N\xF3i l\u1EDDi ch\xE0o khi m\u1EDF app|Say a greeting when the app opens
N\xFAt ph\xF3ng to / thu nh\u1ECF (+ \u2212)|Zoom buttons (+ \u2212)
b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i giao di\u1EC7n|hold to change the theme
b\u1EA5m gi\u1EEF \u0111\u1EC3 b\u1EADt/t\u1EAFt Hey Tom|hold to turn Hey Tom on/off
S\xF3ng bi\u1EC3n|Sea waves
S\xF3ng ch\u1EA1y \u0111\u1EC1u, kh\xF4ng theo nh\u1ECBp nh\u1EA1c \xB7 xe ch\u1EA1y th\xEC s\xF3ng ch\u1EADm l\u1EA1i|Waves move evenly, not to the beat \xB7 they slow down while driving
S\xF3ng l\u1EE5a|Silk waves
Theo m\xE0u b\xECa|Album colour
Thu g\u1ECDn n\xFAt t\xECm nhanh|Fold the quick-search buttons
Thu thanh nh\u1EA1c th\xE0nh \u0111\u0129a|Fold the music bar into a disc
Ti\u1EBFng "t\xE1ch" \u0111\u1EC1 m\xE1y, ti\u1EBFng chim kookaburra c\u01B0\u1EDDi|Engine-start click, kookaburra laugh
Ti\u1EBFng c\u1EE7a hi\u1EC7u \u1EE9ng m\u1EDF app|Opening effect sounds
Tom's Car: logo \u0111\xE8n pha, \u0111\u1ED3ng h\u1ED3 \u0111\u1EC1 m\xE1y, b\u1EA3n \u0111\u1ED3 bay xu\u1ED1ng \xB7 \xDAc: kangaroo, koala, kookaburra, bi\u1EC3n v\xE0ng, hoa wattle, ho\xE0ng h\xF4n \xB7 ng\xE0y T\u1EBFt, Noel, ANZAC t\u1EF1 \u0111\u1ED5i|Tom's Car: headlight logo, engine-start gauge, map flies down \xB7 Australia: kangaroo, koala, kookaburra, yellow sign, wattle, sunset \xB7 T\u1EBFt, Christmas and ANZAC Day switch by themselves
ch\u1EA1m ph\xE1t/d\u1EEBng, ch\u1EA1m 2 l\u1EA7n m\u1EDF thanh nh\u1EA1c, vu\u1ED1t \u0111\u1ED5i b\xE0i, b\u1EA5m gi\u1EEF \u0111\u1EC3 d\u1EDDi|tap play/pause, double-tap opens the music bar, swipe changes song, hold to move
T\u1EA5t c\u1EA3 n\xFAt t\xECm nhanh|All quick-search buttons
T\u1EAFt s\xF3ng|No waves
T\u1EAFt s\u1EB5n cho g\u1ECDn \u2014 ph\xF3ng to/thu nh\u1ECF b\u1EB1ng 2 ng\xF3n tay ho\u1EB7c ch\u1EA1m 2 l\u1EA7n tr\xEAn b\u1EA3n \u0111\u1ED3|Off by default to keep it tidy \u2014 zoom with two fingers or double-tap the map
T\u1ED1i \u0111\u1EB7c|Solid dark
V\xED d\u1EE5 "Ch\xE0o bu\u1ED5i s\xE1ng Tom, 22 \u0111\u1ED9" \u2014 m\u1EB7c \u0111\u1ECBnh t\u1EAFt|For example "Good morning Tom, 22 degrees" \u2014 off by default
V\u1EA1ch equalizer|Equalizer bars
V\u1ECB tr\xED thanh nh\u1EA1c v\xE0 \u0111\u0129a|Music bar and disc position
\u0110\u1EA7y \u0111\u1EE7|Full
Ch\u1ED7 m\u1EB7c \u0111\u1ECBnh|Default spot
\u0110\xE3 d\u1EDDi ch\u1ED7|Moved
\u0110\u1EB7t L\u1EA1i V\u1ECB Tr\xED|Reset Position
\u0110\u1EB7t l\u1EA1i v\u1ECB tr\xED thanh nh\u1EA1c|Reset music bar position
Xem Th\u1EED|Preview
Xem th\u1EED hi\u1EC7u \u1EE9ng m\u1EDF app|Preview the opening effect
Hi\u1EC7u \u1EE9ng m\u1EDF app|Opening effect
Ki\u1EC3u m\u1EDF app|Opening style
Theo giao di\u1EC7n app|App theme
Giao di\u1EC7n thanh nh\u1EA1c|Music bar style
\u0110\xE3 \u0111\u01B0a thanh nh\u1EA1c v\xE0 \u0111\u0129a v\u1EC1 ch\u1ED7 c\u0169|Music bar and disc are back in their usual spots
Ch\u1ED7 \u0111\xF3 b\u1ECB che \u2014 th\u1EA3 ch\u1ED7 kh\xE1c nha|That spot is covered \u2014 drop it somewhere else
B\xE0i k\u1EBF \u23ED|Next song \u23ED
\u23EE B\xE0i tr\u01B0\u1EDBc|\u23EE Previous song
\u0110ang nghe \u0111\xE0i n\xE0o th\xEC m\u1EDBi l\u01B0u \u0111\u01B0\u1EE3c|Play a station first, then save it
6 n\xFAt nh\u1EDB \u0111\xE0i \u2014 b\u1EA5m \u0111\u1EC3 nghe, b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe|6 station buttons \u2014 tap to listen, hold to save the station playing now
\u0110\u1ED5i giao di\u1EC7n|Change theme
D\u1EA1, m\u1EDF b\u1EA3ng giao di\u1EC7n n\xE8|OK, opening themes
\u25A6 Workspace|\u25A6 Workspace
\u0110\xE3 b\u1EADt nghe "Hey Tom"|"Hey Tom" listening is on
L\u1ECBch bloc|Tear-off calendar
\u0110\xE8n Nixie|Nixie tubes
T\xE1p-l\xF4 xe|Dashboard
Th\u1ED5 d\xE2n \xDAc|Aboriginal art
C\u1EDD \xDAc|Australian flag
\xC1o v\xE0ng (nam)|Gold jersey (men)
\xC1o v\xE0ng (n\u1EEF)|Gold jersey (women)
Th\xE1i S\u01A1n (nam)|Th\xE1i S\u01A1n (male)
Th\xE1i S\u01A1n (male)|Th\xE1i S\u01A1n (male)
nh\u1EA1c|music
B\u1EA4M M\u1ED8T N\xDAT \u0110\u1EC2 T\xCCM|TAP A BUTTON TO SEARCH
Kh\xF3a l\u1ED7i|Key error
ch\u1EDD ch\xFAt s\u1EBD h\u1ECFi l\u1EA1i|will retry shortly
H\u1ECFi nhi\u1EC1u qu\xE1|Too many requests
\u0110\u0103ng k\xFD \u1EDF Service Victoria \u2192 D\xE1n Kh\xF3a|Register at Service Victoria \u2192 Paste Key
\u0110\u01B0\u1EDDng \u0111i n\u1ED5i|Raised route line
\u0110\u01B0\u1EDDng \u0111\u1ED5i m\xE0u cam/\u0111\u1ECF khi ch\u1EADm/k\u1EB9t \xB7 bi\u1EC3u t\u01B0\u1EE3ng tai n\u1EA1n, l\xE0m \u0111\u01B0\u1EDDng, ch\u1EB7n \u0111\u01B0\u1EDDng \xB7 gi\u1ECDng b\xE1o tr\u01B0\u1EDBc \xB7 c\xF3 \u0111\u01B0\u1EDDng nhanh h\u01A1n th\xEC h\u1ECFi|Roads turn orange/red when slow/jammed \xB7 icons for crashes, roadworks, closures \xB7 spoken warnings \xB7 offers a faster route
\u0110\u1EA3o Nh\u1ECF|Small Island
\u0110\u1EC3 Sau|Later
\u0110\u1ECBa h\xECnh n\u1ED5i + b\xF3ng \u0111\u1ED3i \xB7 x\xE0i th\xEAm ch\xFAt d\u1EEF li\u1EC7u m\u1EA1ng|Raised terrain + hill shading \xB7 uses a little more data
\u0110\u1ED3i n\xFAi 3D|3D hills
\u0110\u1ED5i Workspace|Switch Workspace
\u0110\u1ED5i b\xEAn b\u1EA3n \u0111\u1ED3|Swap map side
\u0110\u1ED9 cao s\xF3ng nh\u1EA1c|Wave height
\u0110\u1ED9 m\u1EDD b\u1EA3ng|Panel opacity
\u0110\u1ED9 trong su\u1ED1t thanh nh\u1EA1c|Music bar transparency
\u0110\u1ED9 \u0111\u1EADm s\xF3ng nh\u1EA1c|Wave strength
\u21BB Th\u1EED L\u1EA1i|\u21BB Try Again
Ch\u01B0a c\xF3 kh\xF3a|No key yet
Ch\u01B0a g\u1EEDi|Not sent
Ch\u01B0a t\u1EA3i|Not downloaded
\u0110\xE3 t\u1EA3i|Downloaded
\u0110ang t\u1EA3i|Downloading
\uFF0B Th\xEAm Ch\u1EB7ng|\uFF0B Add Stop
Xo\xE1 Kh\xF3a|Delete Key
Theo App|Follow App
Th\xE1ng 11|November
\u2014 b\u1EA5m \u0111\u1EC3 xem tr\xEAn b\u1EA3n \u0111\u1ED3| \u2014 tap to see on the map
\xC2m l\u01B0\u1EE3ng nh\u1EA1c|Music volume
Chuy\u1EBFn n\xE0y: |This trip: 
Ngh\u1EC9 ch\xE2n sau |Rest break in 
Th\u1EDDi ti\u1EBFt: |Weather: 
Kh\u1EA9u hi\u1EC7u|Slogan
b\u1EA5m \u0111\u1EC3 xem tr\xEAn b\u1EA3n \u0111\u1ED3|tap to see on the map
ch\u1EA1m \u0111\u1EC3 xem l\u1ECBch|tap for the calendar
ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u b\u1EA3ng|tap to change the panel style
ch\u1EA1m xem chuy\u1EBFn h\xF4m nay|tap for today's trips
k\xE8m chuy\u1EBFn tr\u01B0\u1EDBc|with the previous trip
chuy\u1EBFn \u0111i b\u1EAFt \u0111\u1EA7u v\xE0 chuy\u1EBFn v\u1EC1 k\u1EBFt th\xFAc \u1EDF \u0111\xE2y|trips start here and return trips end here
b\u1EA5m "Chuy\u1EBFn" tr\xEAn Road Trip \u0111\u1EC3 \u0111\u1ED5i|tap "Trip" on Road Trip to change
b\u1EA5m xem nh\u1EADt k\xFD|tap for the log
M\u1ED7i l\u1EA7n ch\u1EA1y r\u1ED3i \u0111\u1EADu xe h\u01A1n 10 ph\xFAt l\xE0 m\u1ED9t ch\u1EB7ng|Each drive followed by more than 10 min parked is one leg
km \u0111o b\u1EB1ng GPS, so v\u1EDBi km \u01B0\u1EDBc t\xEDnh tr\xEAn tuy\u1EBFn.|km measured by GPS, compared with the estimated km on the route.
TR\u1EA0M X\u0102NG|FUEL
KH\xD4NG T\xCCM \u0110\u01AF\u1EE2C (M\u1EA4T M\u1EA0NG?)|NOT FOUND (NO NETWORK?)
B\u1EA4M TH\u1EEC L\u1EA0I|TAP TO RETRY
m\xE0u s\xF3ng theo h\xECnh b\xECa album|wave colour follows the album art
ch\u01B0a hi\u1EC3u, b\u1EA1n n\xF3i l\u1EA1i nha|didn't catch that, please say it again
g\xF5 r\xF5 h\u01A1n (vd "Sydney NSW")|type it more fully (e.g. "Sydney NSW")
ki\u1EC3m tra l\u1EA1i kh\xF3a|check the key
+ Ch\u1EB7ng Gh\xE9|+ Stop
+ Th\xEAm Ch\u1EB7ng|+ Add Stop
+ Th\xEAm \u0111i\u1EC3m d\u1EEBng \u2014 g\xF5 t\xEAn ch\u1ED7|+ Add a stop \u2014 type a place
+ T\u1EA1o|+ Create
. Kh\xF4ng t\u1EF1 \u0111\u1ECDc to \u2014 mu\u1ED1n nghe th\xEC n\xF3i "Hey Tom, \u0111\u1ECDc tin nh\u1EAFn".|. Not read aloud \u2014 to hear it, say "Hey Tom, read messages".
7 NG\xC0Y T\u1EDAI|NEXT 7 DAYS
App V\u1EEBa B\u1ECB T\u1EAFt B\u1EA5t Ng\u1EDD|The App Closed Unexpectedly
App v\u1EEBa b\u1ECB t\u1EAFt b\u1EA5t ng\u1EDD|The app closed unexpectedly
App nh\u1EA1c n\xE0y kh\xF4ng cho xem danh s\xE1ch|This music app does not share its list
Boxing Day (ngh\u1EC9 b\xF9)|Boxing Day (substitute)
Christmas Day (ngh\u1EC9 b\xF9)|Christmas Day (substitute)
Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc|Force apps to resize
B\xE1o s\u1ED1 sai|Report wrong number
B\u1EA1n B\xE8|Friends
B\u1EA3n \u0111\u1ED3 OpenStreetMap \xB7 k\xE9o \u0111\u1EC3 d\u1EDDi, hai ng\xF3n \u0111\u1EC3 ph\xF3ng to|OpenStreetMap \xB7 drag to move, two fingers to zoom
B\u1EA3n \u0111\u1ED3 ki\u1EC3u c\u0169|Classic map
B\u1EA3n \u0111\u1ED3 s\u1EBD t\u1EF1 theo xe sau 10 gi\xE2y|The map follows the car again in 10 s
B\u1EA5m Xo\xE1 l\u1EA7n n\u1EEFa \u0111\u1EC3 xo\xE1 chuy\u1EBFn |Tap Delete again to delete trip 
B\u1EA5m "Xo\xE1 H\u1EBFt" l\u1EA7n n\u1EEFa \u0111\u1EC3 xo\xE1 th\u1EADt|Tap "Delete All" again to really delete
B\u1EA5m bi\u1EC3n ch\u1EB7ng xem chi ti\u1EBFt \xB7 ch\u1EA1m 2 l\u1EA7n \u0111\u1EC3 ph\xF3ng t\u1EDBi \xB7 cu\u1ED9n chu\u1ED9t / + \u2212 \u0111\u1EC3 ph\xF3ng to|Tap a stop sign for details \xB7 double-tap to fly there \xB7 scroll / + \u2212 to zoom
B\u1EA5m v\xF4 k\xEAnh \u0111\u1EC3 xem t\u1EADp \xB7 \u2B07 T\u1EA3i t\u1EEBng t\u1EADp ho\u1EB7c \u2B07 T\u1EA3i T\u1EA5t C\u1EA3 (10 t\u1EADp m\u1EDBi nh\u1EA5t) \xB7 t\u1EF1 xo\xE1 sau 3 ng\xE0y|Tap a show to see episodes \xB7 \u2B07 download one or \u2B07 Download All (10 newest) \xB7 deleted after 3 days
B\u1EA5m \u0111\u1EC3 th\u1EED l\u1EA1i|Tap to try again
B\u1EA5m \u0111\u1EC3 th\u1EED l\u1EA1i \xB7 c\u1EA7n Tom\u2019s Jukebox 0.9.6 tr\u1EDF l\xEAn|Tap to try again \xB7 needs Tom's Jukebox 0.9.6 or later
B\u1EADt ghi nh\u1EADt k\xFD|Turn on the log
B\u1EADt nh\u1EA1c|Play music
B\u1EADt ri\xEAng t\u01B0|Privacy on
B\u1EADt \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng|Turn on spoken directions
T\u1EAFt \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng|Turn off spoken directions
B\u1EAFt \u0110\u1EA7u Chuy\u1EBFn|Start Trip
B\u1ECF qua chuy\u1EBFn n\xE0y|Skip this trip
B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a HERE tr\u01B0\u1EDBc|The clipboard is empty \u2014 copy the HERE key first
B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a Servo Saver tr\u01B0\u1EDBc|The clipboard is empty \u2014 copy the Servo Saver key first
B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a VicTraffic tr\u01B0\u1EDBc|The clipboard is empty \u2014 copy the VicTraffic key first
CU\u1ED8C G\u1ECCI \u0110\u1EBEN|INCOMING CALL
Chia \u0110\u1EC1u|Split Evenly
Chuy\u1EC3n sang nh\u1EA1c trong m\xE1y?|Switch to music on the phone?
Ch\xE1y|Fire
Ch\xE9p|Copy
Ch\u01B0a c\xF3 GPS \u2014 ch\u1EDD ch\xFAt r\u1ED3i b\u1EA5m Th\u1EED L\u1EA1i|No GPS yet \u2014 wait a moment, then tap Try Again
Ch\u01B0a c\xF3 GPS \u2014 \u0111ang hi\u1EC7n k\u1EBFt qu\u1EA3 l\u1EA7n tr\u01B0\u1EDBc|No GPS yet \u2014 showing the last results
Ch\u01B0a c\xF3 b\xE0i y\xEAu th\xEDch \u2014 b\u1EA5m \u2605 b\xEAn c\u1EA1nh b\xE0i|No favourite songs yet \u2014 tap \u2605 next to a song
Ch\u01B0a c\xF3 b\u1EA3n th\xE2u \u2014 \u0111ang nghe radio th\xEC b\u1EA5m \u23FA tr\xEAn thanh nh\u1EA1c|No recordings yet \u2014 while listening to radio, tap \u23FA on the music bar
Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o \u2014 ch\u1EA1y xe r\u1ED3i \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 ghi.|No trips yet \u2014 drive, then park for over 3 min and the app records it.
Ch\u01B0a c\xF3 ch\u1ED7 n\xE0o trong 8 ng\xE0y qua.|No places in the last 8 days.
Ch\u01B0a c\xF3 gi\u1ECDng Ti\u1EBFng Vi\u1EC7t \u2014 v\xE0o C\xE0i \u0110\u1EB7t \u2192 Tr\u1EE3 L\xFD \u2192 T\u1EA3i Gi\u1ECDng Vi\u1EC7t|No Vietnamese voice yet \u2014 go to Settings \u2192 Voice \u2192 Download Vietnamese Voice
Ch\u01B0a c\xF3 tuy\u1EBFn \u0111\u01B0\u1EDDng \u0111\u1EC3 t\u1EA3i|No route to download yet
Ch\u01B0a c\xF3 v\u1ECB tr\xED GPS|No GPS position yet
Ch\u01B0a c\xF3 \u0111\xE0i y\xEAu th\xEDch \u2014 b\u1EA5m \u2605|No favourite stations yet \u2014 tap \u2605
Ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe n\xE0o \u2014 \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 ghi|No parking spot saved \u2014 park for over 3 min and the app saves it
Ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe \u2014 b\u1EA5m \u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y|No parking spot saved \u2014 tap \u{1F17F} Park Here
Ch\u01B0a h\u1ECFi \u0111\u01B0\u1EE3c \u2014 kh\xF4ng c\xF3 m\u1EA1ng?|Could not ask yet \u2014 no network?
Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c danh s\xE1ch t\u1EADp|Could not load the episodes
Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c th\u1EDDi ti\u1EBFt \u2014 c\u1EA7n m\u1EA1ng v\xE0 v\u1ECB tr\xED GPS.|No weather yet \u2014 needs network and GPS.
Ch\u01B0a n\u1ED1i \u0111\u01B0\u1EE3c Tom\u2019s Jukebox|Could not connect to Tom's Jukebox
Ch\u01B0a n\u1ED1i \u2014 m\u1EDF m\xE1y xe \u0111\u1EC3 n\u1ED1i|Not connected \u2014 start the car to connect
Ch\u01B0a ph\xE1t b\xE0i n\xE0o \u2014 ch\u1ECDn b\xE0i \u1EDF tab B\xE0i H\xE1t|Nothing played yet \u2014 pick a song in the Songs tab
Ch\u01B0a theo d\xF5i k\xEAnh n\xE0o \u2014 m\u1EDF m\u1ED9t k\xEAnh r\u1ED3i b\u1EA5m \u2606 Theo D\xF5i|Not following any shows \u2014 open one and tap \u2606 Follow
Ch\u01B0a theo d\xF5i podcast n\xE0o trong Tom's Jukebox|Not following any podcasts in Tom's Jukebox
Ch\u01B0a th\u1EA5y nh\u1EA1c trong m\xE1y (c\u1EA7n cho ph\xE9p \u0111\u1ECDc nh\u1EA1c)|No music found on the phone (music access needed)
Ch\u01B0a t\u1EA3i t\u1EADp n\xE0o|No episodes downloaded
Ch\u01B0a \u0111\u1ECDc \u0111\u01B0\u1EE3c th\u01B0 vi\u1EC7n Tom's Jukebox|Could not read the Tom's Jukebox library
Ch\u1EA1m m\u1ED9t ch\u1ED7 \u0111\u1EC3 th\xEAm v\xE0o chuy\u1EBFn|Tap a place to add it to the trip
Ch\u1EA1y Ti\u1EBFp|Keep Going
Ch\u1EA1y v\xE0i b\u1EEFa l\xE0 app bi\u1EBFt Tom hay \u0111i \u0111\xE2u.|After a few days of driving the app learns where you usually go.
Ch\u1EB7ng k\u1EBF ch\u01B0a c\xF3 to\u1EA1 \u0111\u1ED9|The next stop has no coordinates
Ch\u1EB7ng n\xE0y: ch\u01B0a ch\u1EA1y|This leg: not started
Ch\u1EB7ng v\u1EC1: \u0111\u1EA3o ng\u01B0\u1EE3c ch\u1EB7ng \u0111i + th\xEAm t\u1EEB danh s\xE1ch|Return leg: the outbound leg reversed + added from the list
Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0: \u0111ang b\u1EADt|Privacy Mode: on
Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0: \u0111\xE3 gi\u1EA5u t\xEAn v\xE0 th\xF4ng tin kh\xE1ch \xB7 kh\xF4ng \u0111\u1ECDc t\xEAn ra loa|Privacy Mode: names and customer details hidden \xB7 names not read aloud
Ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y|Kept on this phone only
Ch\u1EC9 \u0110\u01B0\u1EDDng|Directions
Ch\u1EC9 \u0111\u01B0\u1EDDng t\u1EDBi \u2026|Directions to \u2026
Ch\u1ECDn T\u1EEB Th\u01B0 Vi\u1EC7n|Pick From Library
Ch\u1ECDn t\u1ED1i \u0111a 3 \xF4 \u2014 app ho\u1EB7c widget|Pick up to 3 boxes \u2014 apps or widgets
Ch\u1ECDn \xEDt nh\u1EA5t 1 app|Pick at least 1 app
Ch\u1ED7 gh\xE9|Stop
Ch\u1ED7 n\xE0y|This place
Ch\u1ED7 n\xE0y c\xE1ch tuy\u1EBFn \u0111\u01B0\u1EDDng qu\xE1 xa (h\u01A1n 150 km)|This place is too far from the route (over 150 km)
Ch\u1ED7 xu\u1EA5t ph\xE1t|Start
Ch\u1ED7 \u0111\u1EADu xe|Parking spot
Ch\u1EE5p H\xECnh Ch\u1ED7 N\xE0y|Take a Photo Here
Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a HERE \u2014 ch\xE9p l\u1EA1i kh\xF3a r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a|The copied text does not look like a HERE key \u2014 copy the key again, then tap Paste Key
Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a Servo Saver \u2014 ch\xE9p l\u1EA1i r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a|The copied text does not look like a Servo Saver key \u2014 copy it again, then tap Paste Key
Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a VicTraffic \u2014 ch\xE9p l\u1EA1i r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a|The copied text does not look like a VicTraffic key \u2014 copy it again, then tap Paste Key
C\xC1CH CHIA M\xC0N H\xCCNH|SCREEN SPLIT
C\xE0i \u0110\u1EB7t \u2192 Chung|Settings \u2192 General
C\xE1c Chuy\u1EBFn|Trips
C\xE1ch chia \u2014 k\xE9o thanh gi\u1EEFa \u0111\u1EC3 ch\u1EC9nh|Split \u2014 drag the middle bar to adjust
C\xE2u Tr\u1EA3 L\u1EDDi Nhanh|Quick Replies
C\xF2n bao xa|How far
C\u1EA3 ng\xE0y|All day
C\u1EA3nh b\xE1o Kh\u1EA9n c\u1EA5p n\u1EB1m tr\xEAn \u0111\u01B0\u1EDDng \u0111i \u2014 t\xECm \u0111\u01B0\u1EDDng tr\xE1nh?|An Emergency warning is on your route \u2014 find a detour?
C\u1EA7n Tom's Jukebox 0.9.5 tr\u1EDF l\xEAn \u2014 m\u1EDF Jukebox m\u1ED9t l\u1EA7n r\u1ED3i b\u1EA5m l\u1EA1i|Needs Tom's Jukebox 0.9.5 or later \u2014 open Jukebox once, then tap again
C\u1EA7n Tom\u2019s Jukebox 0.9.5 \u0111\u1EC3 xem th\u01B0 vi\u1EC7n ngay \u0111\xE2y|Needs Tom's Jukebox 0.9.5 to show the library here
C\u1EA7n c\xF3 m\u1EA1ng|Needs a network
Danh s\xE1ch ph\xE1t / album ch\u1ECDn b\xEAn app nh\u1EA1c|Playlists / albums are chosen in the music app
D\u1EA1, ch\u01B0a c\xF3 \u0111\u01B0\u1EDDng n\xE0o \u0111\u1EC3 \u0111\u1ED5i|There is no other route to switch to
D\u1EA1, ch\u1EC9 th\xE2u \u0111\u01B0\u1EE3c khi nghe radio trong Tom\u2019s Car|Recording only works while listening to radio in Tom's Car
D\u1EA1, m\u1EDF danh s\xE1ch podcast|OK, opening podcasts
D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng|Stop navigation
D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng?|Stop navigation?
D\u1EEF li\u1EC7u VicTraffic l\u1EA1 \u2014 b\xE1o Claude|Unexpected VicTraffic data \u2014 tell Claude
D\u1EF1 b\xE1o th\u1EDDi ti\u1EBFt|Weather forecast
Gia \u0110\xECnh|Family
Gi\u1EA3i ph\xF3ng mi\u1EC1n Nam|Reunification Day
Gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng: English|Voice: English
Gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng: Ti\u1EBFng Vi\u1EC7t|Voice: Vietnamese
Gi\u1ED7 T\u1ED5 H\xF9ng V\u01B0\u01A1ng|H\xF9ng Kings' Festival
G\xF5 ch\u1ED7 mu\u1ED1n t\u1EDBi tr\u01B0\u1EDBc nha|Type where you want to go first
G\xF5 n\u01A1i t\u1EDBi tr\u01B0\u1EDBc nha|Type the destination first
G\xF5 t\xEAn k\xEAnh podcast \u0111\u1EC3 t\xECm|Type a podcast name to search
G\xF5 t\xEAn/\u0111\u1ECBa ch\u1EC9 ho\u1EB7c d\xE1n link|Type a name/address or paste a link
G\u1ECCN, T\u1EF0 TO KHI G\u1EA6N CH\u1ED6 QU\u1EB8O|COMPACT, GROWS NEAR A TURN
G\u1ECDi \u2026|Call \u2026
G\u1EEDi B\xE1o L\u1ED7i|Send Bug Report
Hey Tom, ph\xE1t\u2026|Hey Tom, play\u2026
Hey Tom, t\xECm\u2026|Hey Tom, find\u2026
Hey Tom, \u0111i t\u1EDBi\u2026|Hey Tom, go to\u2026
Hey Tom, \u0111\u1ECDc tin nh\u1EAFn|Hey Tom, read messages
Hi\u1EC7n thanh t\xE1c v\u1EE5 DeX|Show the DeX taskbar
Ho\u1EB7c d\xE1n link Google Maps|Or paste a Google Maps link
H\xD4M NAY \xB7 THEO GI\u1EDC|TODAY \xB7 HOURLY
H\u01B0\u1EDBng B\u1EAFc l\xEAn tr\xEAn|North up
Theo h\u01B0\u1EDBng xe ch\u1EA1y|Heading up
KI\u1EC2U CH\xCDNH|MAIN STYLE
Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 n\xF3i "Hey Tom, ph\xE1t\u2026"|Typing is locked while driving \u2014 say "Hey Tom, play\u2026"
Kh\xE1ch H\xE0ng|Customers
Kh\xF4ng c\xF3 b\xE0i|No songs
Kh\xF4ng c\xF3 l\u1ECBch h\u1EB9n|No appointments
Kh\xF4ng hi\u1EC7n b\u0103ng \u2014 ch\u1EC9 \u0111\u1ECDc gi\u1ECDng "Qu\u1EB9o tr\xE1i v\xF4 Nova Avenue"|No banner \u2014 voice only: "Turn left onto Nova Avenue"
Kh\xF4ng nghe r\xF5 \u2014 b\u1EA5m mic th\u1EED l\u1EA1i|Didn't hear clearly \u2014 tap the mic to try again
Kh\xF4ng th\u1EA5y \u0111\xE0i|No stations found
Kh\xF4ng th\u1EA5y \u2014 th\u1EED ch\u1EEF kh\xE1c|Nothing found \u2014 try other words
Kh\xF4ng t\xEAn|No name
Kh\xF4ng t\xECm th\u1EA5y \u2014 th\u1EED g\xF5 th\xEAm t\xEAn v\xF9ng (vd Parafield Gardens SA)|Not found \u2014 try adding the area (e.g. Parafield Gardens SA)
Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c (m\u1EA5t m\u1EA1ng?) \u2014 b\u1EA5m Th\u1EED L\u1EA1i|Not found (no network?) \u2014 tap Try Again
Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c \u0111\u01B0\u1EDDng (m\u1EA5t m\u1EA1ng?) \u2014 th\u1EED l\u1EA1i|No route found (no network?) \u2014 try again
Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c \u0111\u01B0\u1EDDng \u2014 ki\u1EC3m tra m\u1EA1ng r\u1ED3i th\u1EED l\u1EA1i|No route found \u2014 check the network and try again
Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c danh m\u1EE5c \u2014 ki\u1EC3m tra m\u1EA1ng|Could not load the list \u2014 check the network
Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c ch\u1ED7 trong link n\xE0y|Could not read a place from this link
K\xE9o \u0111\u1EC3 ch\u1EC9nh \xE2m l\u01B0\u1EE3ng|Drag to change the volume
K\xE9o \u0111\u1EC3 d\u1EDDi \xB7 xe ch\u1EA1y th\xEC 10 gi\xE2y sau t\u1EF1 v\u1EC1 Theo Xe|Drag to move \xB7 while driving it returns to Follow Car after 10 s
K\xEAnh Tom theo d\xF5i|Shows you follow
K\xEAnh tin t\u1EE9c|News channels
K\u1EB9t xe|Traffic jam
La b\xE0n|Compass
L\xE0m \u0111\u01B0\u1EDDng|Roadworks
L\xE1i \u0110\xEAm|Night Drive
L\xEAn \u0111\u01B0\u1EDDng d\u1EABn|Take the ramp
L\u01B0u Ch\u1ED7 \u0110ang \u0110\u1EE9ng|Save Where I Am
L\u01B0u Workspace|Save Workspace
L\u01B0u \xFD|Advice
L\u1EC5 Ph\u1EADt \u0110\u1EA3n|Vesak
L\u1ECBch Google|Google Calendar
L\u1EDDi t\u1EEB LRCLIB \xB7 t\u1EF1 cu\u1ED9n theo b\xE0i|Lyrics from LRCLIB \xB7 scrolls with the song
Mi\u1EC1n qu\xEA|Countryside
Mu\u1ED1n ch\u1EC9 b\u1ECF qua chuy\u1EBFn n\xE0y th\xEC b\u1EA5m \u2298 thay v\xEC xo\xE1.|To just skip this trip, tap \u2298 instead of deleting.
M\xE0n H\xECnh G\u1ECDn|Compact Screen
M\xECnh s\u1EAFp t\u1EDBi r\u1ED3i|Almost there
M\u1EA1ng ch\u1EADm \u2014 kh\xF4ng t\xECm \u0111\u01B0\u1EE3c|Slow network \u2014 nothing found
M\u1EA1ng ch\u1EADm \u2014 kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c link|Slow network \u2014 could not read the link
M\u1EA1ng ch\u1EADm \u2014 \u0111ang th\u1EED l\u1EA1i\u2026|Slow network \u2014 trying again\u2026
M\u1EA5t m\u1EA1ng \u2014 \u0111ang hi\u1EC7n k\u1EBFt qu\u1EA3 l\u1EA7n tr\u01B0\u1EDBc|No network \u2014 showing the last results
M\u1EDF m\xE1y \u0111\u1EC3 n\u1ED1i OBD|Start the car to connect OBD
M\u1EDF \u0111\xE0i \u2026|Play station \u2026
NH\u1EACT K\xDD CHUY\u1EBEN \u0110I|TRIP LOG
NH\u1EAEC NGH\u1EC8 CH\xC2N|REST REMINDER
Ngo\u1EA1i \xF4|Suburbs
Ng\xE0y ngh\u1EC9|Holiday
Ng\u1EADp n\u01B0\u1EDBc|Flooding
Nh\xE0 v\u1EC7 sinh c\xF4ng c\u1ED9ng|Public toilets
Nh\u1EA1c X\u01B0a|Oldies
Nh\u1EA1c t\u1EF1 nh\u1ECF l\u1EA1i trong l\xFAc nghe \xB7 "t\xEDt" nh\u1EB9 khi b\u1EAFt \u0111\u1EA7u|Music dips while listening \xB7 a soft beep when it starts
Nh\u1EADp l\xE0n|Merge
Nh\u1EADt k\xFD \u0111ang t\u1EAFt.|The log is off.
Nh\u1ECF l\u1EA1i 10%|10% quieter
To l\xEAn 10%|10% louder
Nh\u1ECF ti\u1EBFng|Quieter
N\u0103m sau|Next year
N\u0103m tr\u01B0\u1EDBc|Previous year
OBD-II \xB7 \u0111\xE3 n\u1ED1i|OBD-II \xB7 connected
OK, c\u1EA3m \u01A1n|OK, thanks
PH\xCDA TR\u01AF\u1EDAC TR\xCAN \u0110\u01AF\u1EDCNG \u0110ANG CH\u1EA0Y|AHEAD ON THIS ROAD
Ph\u1EA3i L\u1EDBn|Right Large
Tr\xE1i L\u1EDBn|Left Large
Ph\u1EE5 n\u1EEF Vi\u1EC7t Nam|Vietnamese Women's Day
Quay \u0111\u1EA7u|Make a U-turn
Qu\u1EB9o g\u1EAFt qua ph\u1EA3i|Sharp right
Qu\u1EB9o g\u1EAFt qua tr\xE1i|Sharp left
Qu\u1EB9o nh\u1EB9 qua ph\u1EA3i|Slight right
Qu\u1EB9o nh\u1EB9 qua tr\xE1i|Slight left
Qu\u1EB9o ph\u1EA3i|Turn right
Qu\u1EB9o tr\xE1i|Turn left
Qu\u1ED1c Kh\xE1nh|National Day
Qu\u1ED1c t\u1EBF Lao \u0111\u1ED9ng|International Workers' Day
Qu\u1ED1c t\u1EBF Ph\u1EE5 n\u1EEF|International Women's Day
Ra kh\u1ECFi b\xF9ng binh|Exit the roundabout
Radio qua m\u1EA1ng|Internet radio
Radio qua m\u1EA1ng \xB7 ~30\u201360 MB/gi\u1EDD|Internet radio \xB7 ~30\u201360 MB/hour
R\u1EB1m Th\xE1ng Gi\xEAng|First Full Moon Festival
School Zone \xB7 gi\u1EDD h\u1ECDc|School Zone \xB7 school hours
S\u1EAFp X\u1EBFp G\u1ECDn|Tidy Up
S\u1EEDa T\xEAn|Rename
TH\xCAM|ADD
TH\xCAM \u0110I\u1EC2M D\u1EEANG|ADD A STOP
Tai nghe / \xE2m thanh xe|Headset / car audio
Tai n\u1EA1n|Crash
Theo D\xF5i|Follow
Theo d\xF5i v\xE0 h\xE0nh \u0111\u1ED9ng|Watch and Act
Theo h\u01B0\u1EDBng xe: h\u01B0\u1EDBng ch\u1EA1y lu\xF4n \u1EDF ph\xEDa tr\xEAn, nh\u01B0 Google Maps \xB7 n\xFAt la b\xE0n c\u0169ng \u0111\u1ED5i \u0111\u01B0\u1EE3c|Heading up: the direction of travel stays at the top, like Google Maps \xB7 the compass button also switches it
Thi\u1EBFt b\u1ECB Bluetooth|Bluetooth device
Thi\u1EBFt b\u1ECB USB|USB device
Th\xE2u Radio|Record Radio
Th\xE2u \u0111\xE0i|Record station
Th\xEAm Ch\u1EB7ng|Add Stop
Th\xEAm Giao Di\u1EC7n|More Themes
Th\xEAm T\u1EEB Danh S\xE1ch|Add From List
Th\xEAm t\u1EEB danh s\xE1ch|Add from list
Th\xEAm b\xE0i b\xEAn Tom\u2019s Jukebox|Add songs in Tom's Jukebox
Th\xEAm nh\u1EA1c trong Tom's Jukebox|Add music in Tom's Jukebox
Th\xF4i|Cancel
Th\u01B0 vi\u1EC7n Tom\u2019s Jukebox|Tom's Jukebox library
Tom's Car \u0111\xE3 t\u1EF1 m\u1EDF l\u1EA1i. B\u1EA5m G\u1EEDi B\xE1o L\u1ED7i \u0111\u1EC3 g\u1EEDi l\xFD do cho Tom's Technology Solutions (kh\xF4ng k\xE8m d\u1EEF li\u1EC7u ri\xEAng).|Tom's Car reopened by itself. Tap Send Bug Report to send the reason to Tom's Technology Solutions (no personal data included).
Tr\xEAn DeX: m\u1EDF C\xE0i \u0111\u1EB7t \u2192 Samsung DeX \u2192 DeX Labs \u2192 b\u1EADt "Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc"|On DeX: open Settings \u2192 Samsung DeX \u2192 DeX Labs \u2192 turn on "Force apps to resize"
Tr\u0103ng h\u1EA1 huy\u1EC1n|Last quarter
Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m|Crescent
Tr\u0103ng non|New moon
Tr\u0103ng th\u01B0\u1EE3ng huy\u1EC1n|First quarter
Tr\u0103ng tr\xF2n|Full moon
T\xEAn Workspace|Workspace name
T\xEAn chuy\u1EBFn|Trip name
T\xEAn m\u1EDBi|New name
T\xECm app|Find app
T\xECm app trong m\xE1y (vd: spo)|Find an app on the phone (e.g. spo)
T\xECm tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t|Find the nearest fuel station
T\u1EA1m d\u1EEBng v\xEC c\xF3 cu\u1ED9c g\u1ECDi|Paused for a call
T\u1EA1o Chuy\u1EBFn|Create Trip
T\u1EA1o Workspace|Create Workspace
T\u1EADp \u0111\xE3 t\u1EA3i t\u1EF1 xo\xE1 sau 3 ng\xE0y \xB7 \u23EE l\xF9i 15 gi\xE2y \xB7 \u23ED t\u1EDBi 30 gi\xE2y|Downloaded episodes are deleted after 3 days \xB7 \u23EE back 15 s \xB7 \u23ED forward 30 s
T\u1EAFt ghi nh\u1EADt k\xFD|Turn off the log
T\u1EAFt nh\u1EA1c|Stop music
T\u1EBFt D\u01B0\u01A1ng L\u1ECBch|New Year's Day
T\u1EBFt Nguy\xEAn \u0110\xE1n \xB7 M\xF9ng 1|Lunar New Year \xB7 Day 1
T\u1EBFt \xB7 M\xF9ng 2|T\u1EBFt \xB7 Day 2
T\u1EBFt \xB7 M\xF9ng 3|T\u1EBFt \xB7 Day 3
T\u1EBFt \u0110oan Ng\u1ECD|Double Fifth Festival
T\u1ED1i g\u1ECDi l\u1EA1i nh\xE9|I'll call you tonight
T\u1EF1 chuy\u1EC3n \u0111ang t\u1EAFt (C\xE0i \u0110\u1EB7t \u2192 Chung) \u2014 b\u1EA5m V\xE0o Ngay|Auto-switch is off (Settings \u2192 General) \u2014 tap Go Now
T\u1EF1 v\xE0o H\xE0nh Tr\xECnh sau 4 gi\xE2y \u2014 kh\xF4ng c\u1EA7n b\u1EA5m|Goes to Journey after 4 s \u2014 no need to tap
V\xE0o H\xE0nh Tr\xECnh|Go to Journey
V\xED d\u1EE5 l\u1EC7nh (b\u1EA5m th\u1EED \u0111\u01B0\u1EE3c):|Example commands (tap to try):
V\xF4 ACT: qua xe c\u1EE9u th\u01B0\u01A1ng/c\u1EA3nh s\xE1t \u0111ang \u0111\u1EADu ch\u1EDBp \u0111\xE8n ph\u1EA3i ch\u1EA1y 40 km/h.|Entering ACT: pass stopped emergency vehicles with flashing lights at 40 km/h.
V\xF4 New South Wales: qua xe c\u1EE9u th\u01B0\u01A1ng/c\u1EA3nh s\xE1t \u0111ang \u0111\u1EADu ch\u1EDBp \u0111\xE8n ph\u1EA3i ch\u1EA1y 40 km/h. Camera b\u1EAFt d\xF9ng \u0111i\u1EC7n tho\u1EA1i khi l\xE1i.|Entering New South Wales: pass stopped emergency vehicles with flashing lights at 40 km/h. Cameras catch phone use while driving.
V\xF4 Northern Territory: \u0111\u01B0\u1EDDng d\xE0i \xEDt tr\u1EA1m x\u0103ng \u2014 \u0111\u1ED5 \u0111\u1EA7y tr\u01B0\u1EDBc khi \u0111i.|Entering the Northern Territory: long roads with few fuel stops \u2014 fill up before you go.
V\xF4 Queensland: QLD kh\xF4ng \u0111\u1ED5i gi\u1EDD m\xF9a h\xE8. Qua xe c\u1EE9u th\u01B0\u01A1ng/c\u1EA3nh s\xE1t \u0111ang \u0111\u1EADu ch\u1EDBp \u0111\xE8n ph\u1EA3i ch\u1EA1y ch\u1EADm l\u1EA1i.|Entering Queensland: QLD has no daylight saving. Slow down past stopped emergency vehicles with flashing lights.
V\xF4 South Australia: gi\u1EDD SA ch\u1EADm h\u01A1n VIC 30 ph\xFAt. Qua xe c\u1EE9u th\u01B0\u01A1ng/c\u1EA3nh s\xE1t \u0111ang \u0111\u1EADu ch\u1EDBp \u0111\xE8n ch\u1EA1y 25 km/h. C\xF3 tr\u1EA1m ki\u1EC3m d\u1ECBch tr\xE1i c\xE2y t\u01B0\u01A1i.|Entering South Australia: SA time is 30 min behind VIC. Pass stopped emergency vehicles with flashing lights at 25 km/h. There is a fruit fly checkpoint.
V\xF4 Tasmania: c\xF3 ki\u1EC3m d\u1ECBch tr\xE1i c\xE2y/rau t\u01B0\u01A1i.|Entering Tasmania: fresh fruit and vegetables are checked.
V\xF4 Victoria: qua xe c\u1EE9u th\u01B0\u01A1ng/c\u1EA3nh s\xE1t \u0111ang \u0111\u1EADu ch\u1EDBp \u0111\xE8n ph\u1EA3i ch\u1EA1y 40 km/h.|Entering Victoria: pass stopped emergency vehicles with flashing lights at 40 km/h.
V\xF4 Western Australia: c\xF3 tr\u1EA1m ki\u1EC3m d\u1ECBch, kh\xF4ng mang tr\xE1i c\xE2y/rau t\u01B0\u01A1i. Gi\u1EDD WA kh\xE1c nhi\u1EC1u.|Entering Western Australia: there is a quarantine checkpoint, no fresh fruit or vegetables. WA time is very different.
V\xF4 SA \xB7 \u221230 ph|Into SA \xB7 \u221230 min
V\xF4 VIC \xB7 +30 ph|Into VIC \xB7 +30 min
V\xF9ng tr\u01B0\u1EDDng h\u1ECDc, ch\u1EA1y 40 c\xE2y s\u1ED1 gi\u1EDD|School zone, 40 kilometres an hour
V\xF9ng:|Area:
V\u1EADt c\u1EA3n / nguy hi\u1EC3m|Hazard on the road
Xe t\xF4i \u1EDF \u0111\xE2u?|Where is my car?
Xe \u0111ang ch\u1EA1y \u2014 \u0111\u1EADu xe r\u1ED3i m\u1EDBi t\u1EA1o chuy\u1EBFn m\u1EDBi|Driving \u2014 park before creating a new trip
Xe \u0111ang ch\u1EA1y: \u1EA9n n\u1ED9i dung tin nh\u1EAFn|Driving: message text hidden
Xem tr\u01B0\u1EDBc b\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng|Direction banner preview
Xo\xE1 H\u1EB3n|Delete Forever
Xo\xE1 H\u1EBFt|Delete All
Xo\xE1 Workspace|Delete Workspace
Xo\xE1 chuy\u1EBFn n\xE0y|Delete this trip
Xo\xE1 ch\u1EB7ng|Delete stop
Xo\xE1 th\u1EADt?|Really delete?
Xu\u1EA5t ph\xE1t|Start
XU\u1EA4T PH\xC1T|START
\xD4ng T\xE1o v\u1EC1 tr\u1EDDi|Kitchen Gods' Day
\u2014 (kh\xF4ng xo\xE1)|\u2014 (not deleted)
\u2190 Ch\u1ED7 \u0110\xE3 L\u01B0u|\u2190 Saved Places
\u21A9 Tr\u1EA3 L\u1EDDi|\u21A9 Reply
\u21BA \u0110\u1EB7t l\u1EA1i|\u21BA Reset
\u25B6 Ph\xE1t H\u1EBFt|\u25B6 Play All
\u25C0 M\xE0n H\xECnh G\u1ECDn|\u25C0 Compact Screen
\u2605 \u0110ang Theo D\xF5i|\u2605 Following
\u2606 Theo D\xF5i|\u2606 Follow
\u2B50 Theo D\xF5i|\u2B50 Follow
\u26A1 \u0110ang s\u1EA1c|\u26A1 Charging
\u2713 B\u1EA3n \u0111\u1ED3 offline \u0111\xE3 t\u1EA3i|\u2713 Offline map downloaded
\u2713 \u0110\xE3 th\xEAm|\u2713 Added
\u2713 \u0111\xE3 c\xF3|\u2713 already added
\u2713 \u0111\xE3 gh\xE9|\u2713 visited
\u292E Tr\u1ED9n T\u1EA5t C\u1EA3|\u292E Shuffle All
\u2B07 T\u1EA3i T\u1EA5t C\u1EA3|\u2B07 Download All
\u2B07 T\u1EA3i b\u1EA3n \u0111\u1ED3 offline|\u2B07 Download offline map
\u{1F17F} Ch\u1ED7 \u0110\u1EADu Xe|\u{1F17F} Parking Spot
\u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y|\u{1F17F} Park Here
\u{1F3E0} \u0110\u1EB7t Nh\xE0 / Ch\u1ED7 L\xE0m|\u{1F3E0} Set Home / Work
\u{1F3EB} V\xF9ng tr\u01B0\u1EDDng h\u1ECDc \xB7 40 km/g|\u{1F3EB} School zone \xB7 40 km/h
\u{1F441} Xem tr\u01B0\u1EDBc \u2014 ch\u1EA1m b\u1EA5t k\u1EF3 ch\u1ED7 n\xE0o \u0111\u1EC3 v\u1EC1 C\xE0i \u0110\u1EB7t|\u{1F441} Preview \u2014 tap anywhere to go back to Settings
\u{1F4D2} Nh\u1EADt K\xFD Chuy\u1EBFn \u0110i|\u{1F4D2} Trip Log
\u{1F4F7} Camera t\u1ED1c \u0111\u1ED9 ph\xEDa tr\u01B0\u1EDBc|\u{1F4F7} Speed camera ahead
\u{1F50A} \u0110\u1ECDc|\u{1F50A} Read
\u{1F525} C\u1EA5m \u0110\u1ED1t L\u1EEDa|\u{1F525} Total Fire Ban
\u{1F558} T\xCCM G\u1EA6N \u0110\xC2Y|\u{1F558} RECENT SEARCHES
\u{1F558} Xo\xE1 L\u1ECBch S\u1EED T\xECm|\u{1F558} Clear Search History
\uFF0B T\u1EEB Danh S\xE1ch|\uFF0B From List
\u0110ang t\xECm \u0111\u01B0\u1EDDng m\u1EDBi\u2026|Finding a new route\u2026
\u0110ang t\xECm \u0111\u01B0\u1EDDng m\u1EDBi|Recalculating
\u0110\xE3 t\u1EDBi n\u01A1i|You have arrived
\u0110\xE3 d\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng|Navigation stopped
D\u1EA1, \u0111\xE3 \u0111\u1ED5i \u0111\u01B0\u1EDDng|Route changed
Ch\u1EB7n \u0111\u01B0\u1EDDng|Road closed
Xe ch\u1EBFt m\xE1y|Broken-down vehicle
S\u1EF1 ki\u1EC7n|Event
B\xE3o|Storm
S\u1EF1 c\u1ED1|Incident
Kh\u1EA9n c\u1EA5p|Emergency
camera t\u1ED1c \u0111\u1ED9|speed camera
\u0110ang ch\u1EDD l\u1EA7n h\u1ECFi \u0111\u1EA7u\u2026|Waiting for the first check\u2026
Kh\xF3a b\u1ECB t\u1EEB ch\u1ED1i|Key refused
\u25CF \u0110ang ch\u1EA1y th\u1EED|\u25CF Demo running
`;
  const D = {};
  RAW.split("\n").forEach((l) => {
    const i = l.indexOf("|");
    if (i > 0) D[l.slice(0, i)] = l.slice(i + 1);
  });
  const PRE = [
    ["T\u1EA1m d\u1EEBng: ", "Paused: "],
    ["\u0110ang ph\xE1t: ", "Playing: "],
    ["\u0110\xE3 l\u01B0u ", "Saved "],
    ["B\u1EA5m gi\u1EEF n\xFAt ", "Hold button "],
    ["N\xFAt ", "Button "],
    ["Ch\xE0o bu\u1ED5i s\xE1ng ", "Good morning "],
    ["Ch\xE0o bu\u1ED5i tr\u01B0a ", "Good afternoon "],
    ["Ch\xE0o bu\u1ED5i chi\u1EC1u ", "Good afternoon "],
    ["Ch\xE0o bu\u1ED5i t\u1ED1i ", "Good evening "],
    ["D\u1EA1, \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng t\u1EDBi ", "OK, directions to "],
    ["D\u1EA1, \u0111ang g\u1ECDi ", "OK, calling "],
    ["D\u1EA1, \u0111ang m\u1EDF ", "OK, opening "],
    ["D\u1EA1, \u0111ang t\xECm ", "OK, searching for "],
    ["D\u1EA1, m\xECnh kh\xF4ng t\xECm th\u1EA5y ", "Sorry, I couldn't find "],
    ["D\u1EA1, xe \u0111\u1EADu \u1EDF ", "Your car is parked at "],
    ["D\u1EA1, c\xF2n ", "OK, "],
    ["\u0110\xE3 l\u01B0u Nh\xE0: ", "Home saved: "],
    ["\u0110\xE3 l\u01B0u Ch\u1ED7 L\xE0m: ", "Work saved: "],
    ["\u0110\xE3 l\u01B0u: ", "Saved: "],
    ["\u0110ang l\u01B0u: ", "Saved: "],
    ["\u0110\xE3 th\xEAm \u0111i\u1EC3m d\u1EEBng: ", "Stop added: "],
    ["\u0110\xE3 th\xEAm v\xE0o ch\u1EB7ng gh\xE9: ", "Added to stops: "],
    ["\u0110\xE3 th\xEAm ", "Added "],
    ["\u0110\xE3 n\u1ED1i \xB7 ", "Connected \xB7 "],
    ["\u{1F3C1} \u0110\xE3 t\u1EDBi ", "\u{1F3C1} Arrived at "],
    ["\u0110ang t\xECm trong ", "Searching within "],
    ["\u0110ang t\xECm ", "Searching for "],
    ["T\u1EDBi ", "To "],
    ["H\u1EB9n ", "Appt "],
    ["Gi\xF3 ", "Wind "],
    ["M\u01B0a ", "Rain "],
    ["M\u1ECDc ", "Rise "],
    ["L\u1EB7n ", "Set "],
    ["Ki\u1EC3u b\u1EA3n \u0111\u1ED3: ", "Map style: "],
    ["\u0110\xE3 chuy\u1EC3n sang ", "Switched to "],
    ["Xe \u0111\u1EADu \u1EDF ", "Parked at "],
    ["\u0110ang n\u1ED1i ", "Connecting "],
    ["Ngu\u1ED3n: ", "Source: "],
    ["V\xF9ng hi\u1EC7n t\u1EA1i: ", "Current region: "],
    ["\u0110\xE3 g\u1EEDi qua ", "Sent via "],
    ["B\u1EAFt \u0110\u1EA7u \xB7 t\u1EDBi ", "Start \xB7 to "],
    ["Ch\u1EB7ng n\xE0y: ", "This leg: "],
    ["Chuy\u1EBFn n\xE0y: ", "This trip: "],
    ["C\xF2n 10 ph\xFAt l\xE0 h\u1EBFt gi\u1EDD \u0111\u1EADu xe ", "Parking time runs out in 10 min "],
    ["C\xF3 \u0111\u01B0\u1EDDng nhanh h\u01A1n ", "Faster route "],
    ["C\u1EA3m gi\xE1c ", "Feels like "],
    ["C\u1EA3nh b\xE1o ", "Warning "],
    ["Gi\u1EDD n\xE0y Tom hay \u0111i ", "Around now you often go to "],
    ["H\xECnh nh\u01B0 b\u1EA1n \u0111ang ch\u1EA1y chuy\u1EBFn ", "Looks like you are on the trip "],
    ["Kh\xF3a b\u1ECB t\u1EEB ch\u1ED1i (", "Key refused ("],
    ['Kh\xF4ng t\xECm th\u1EA5y "', 'Not found: "'],
    ['M\xECnh nghe l\xE0 "', 'I heard "'],
    ["Ph\xEDa tr\u01B0\u1EDBc ", "Ahead "],
    ["S\u1EBD nh\u1EAFc tr\u01B0\u1EDBc 10 ph\xFAt khi h\u1EBFt gi\u1EDD ", "Will remind you 10 min before time runs out "],
    ["Tom \u0111ang tr\xEAn \u0111\u01B0\u1EDDng t\u1EDBi ", "Tom is on the way to "],
    ["Tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t c\xE1ch ", "Nearest fuel station: "],
    ["T\u1EA3i kho\u1EA3ng ", "Download about "],
    ["VicTraffic tr\u1EA3 l\u1ED7i ", "VicTraffic error "],
    ["V\xE0o v\xF9ng m\u1EDBi \xB7 ", "New area \xB7 "],
    ["T\u1EDBi b\xF9ng binh, ", "At the roundabout, "],
    ["\u23F0 Nh\u1EAFc l\xFAc ", "\u23F0 Reminder at "],
    ["\u23FA \u0110ang th\xE2u \xB7 ", "\u23FA Recording \xB7 "],
    ["\u26A0 C\xF3 \u0111o\u1EA1n thu ph\xED: ", "\u26A0 Toll road: "],
    ["\u0110\u01B0\u1EDDng n\xE0y c\xF3 \u0111o\u1EA1n thu ph\xED: ", "This route has tolls: "],
    ["Qu\u1EB9o tr\xE1i v\xF4 ", "Turn left onto "],
    ["Qu\u1EB9o ph\u1EA3i v\xF4 ", "Turn right onto "],
    ["\u0110i th\u1EB3ng v\xF4 ", "Continue onto "],
    ["Chuy\u1EBFn \u0111i Tom's Car ", "Tom's Car trip "],
    ["G\xF3p \xDD Tom's Car ", "Tom's Car feedback "],
    ['T\xECm: "', 'Search: "'],
    ["Ngh\u1EC9 sau ", "Rest in "],
    ["T\u1ED1c \u0111\u1ED9 ", "Speed "],
    ["Ch\u1EB7ng \u0111i: ", "Outbound leg: "],
    ["Ch\u1EB7ng v\u1EC1: ", "Return leg: "],
    ["H\xF4m nay: ", "Today: "],
    ["\u0110\u1ED3ng h\u1ED3 ", "Clock "],
    ["\u0110i\u1EC7n tho\u1EA1i ", "Phone "],
    ["T\u1ED1c \u0111\u1ED9 ", "Speed "],
    ["Th\xE0nh ph\u1ED1 ", "City "],
    ["\xC2L ", "Lunar "],
    ["\xC2m l\u1ECBch ", "Lunar "]
  ].sort((a, b) => b[0].length - a[0].length);
  const RX = [
    [/^(\d+) phút$/, "$1 min"],
    [/^(\d+) ph$/, "$1 min"],
    [/(\d+) phút nữa/g, "$1 min"],
    [/(\d+) phút trước/g, "$1 min ago"],
    [/(\d+) giờ trước/g, "$1 h ago"],
    [/(\d+) ngày trước/g, "$1 days ago"],
    [/(\d+) phút/g, "$1 min"],
    [/(\d+) giờ (\d+) ph(?![a-zà-ỹ])/g, "$1 h $2 min"],
    [/(\d+) giờ SA/g, "$1 SA time"],
    [/(\d+) giờ VIC/g, "$1 VIC time"],
    [/(\d+) giờ(?![a-zà-ỹ])/g, "$1 h"],
    [/(\d+) ph(?![a-zà-ỹ])/g, "$1 min"],
    [/^Nghỉ chân sau (.+)$/, "Rest break in $1"],
    [/\b(\d+)g(\d\d)\b/g, "$1h$2"],
    [/^Tải 1 lần \(khoảng (\d+) MB\) qua Wi-Fi rồi chạy offline$/, "Download once (about $1 MB) over Wi-Fi, then it works offline"],
    [/(\d+) câu\b/g, "$1 replies"],
    [/^(\d+) bài$/, "$1 songs"],
    [/^(\d+) sự cố gần đây \((\d+) toàn VIC\)$/, "$1 incidents nearby ($2 across VIC)"],
    [/^cập nhật (.+)$/, "updated $1"],
    [/^(\d+) mét có (.+)$/, (m, a, b) => a + " m: " + tr(b)],
    [/^(\d+) mét$/, "$1 m"],
    [/^Khóa (.+)…(.+)$/, "Key $1\u2026$2"],
    [/^Lần trước (.+)$/, "Last time $1"],
    [/^Đang tải… (\d+)%$/, "Downloading\u2026 $1%"],
    [/^Đã tải · (\d+) MB$/, "Downloaded \xB7 $1 MB"],
    [/^(\d+) kết quả$/, "$1 results"],
    [/^Gọi đi · (.+)$/, "Outgoing \xB7 $1"],
    [/^Gọi đến · (.+)$/, "Incoming \xB7 $1"],
    [/^Hôm qua (\d+:\d+)$/, "Yesterday $1"],
    [/^Âm lượng nhạc (\d+)%$/, "Music volume $1%"],
    [/\bcòn (\d+)g(\d+)/g, "$1h$2 left"],
    [/(^|\s)còn (\d+)h(\d+)/g, "$1$2h$3 left"],
    [/\bcòn (\d+) km/g, "$1 km left"],
    [/dự kiến (\d+:\d+)/g, "due $1"],
    [/, giới hạn (\d+)/g, ", limit $1"],
    [/^(Chủ Nhật|Thứ Hai|Thứ Ba|Thứ Tư|Thứ Năm|Thứ Sáu|Thứ Bảy), (\d+) tháng (\d+), (\d+)$/, (m, w, d, mo, y) => ({ "Ch\u1EE7 Nh\u1EADt": "Sunday", "Th\u1EE9 Hai": "Monday", "Th\u1EE9 Ba": "Tuesday", "Th\u1EE9 T\u01B0": "Wednesday", "Th\u1EE9 N\u0103m": "Thursday", "Th\u1EE9 S\xE1u": "Friday", "Th\u1EE9 B\u1EA3y": "Saturday" })[w] + ", " + d + " " + ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][+mo] + " " + y],
    [/^Tháng (\d+)$/, (m, mo) => ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][+mo] || m],
    [/^còn (\d+:\d\d)$/, "$1 left"],
    [/^(.+) — bấm giữ để đổi kiểu$/, (m, a) => tr(a) + " \u2014 hold to change the style"],
    [/^Lái (\d+):(\d\d)$/, "Driving $1:$2"],
    [/^Đang chạy trên (.+)$/, "Now on $1"],
    [/^Hướng (.+)$/, (m, a) => "Heading " + ({ "B\u1EAFc": "N", "B\u1EAFc \u0110\xF4ng B\u1EAFc": "NNE", "\u0110\xF4ng B\u1EAFc": "NE", "\u0110\xF4ng \u0110\xF4ng B\u1EAFc": "ENE", "\u0110\xF4ng": "E", "\u0110\xF4ng \u0110\xF4ng Nam": "ESE", "\u0110\xF4ng Nam": "SE", "Nam \u0110\xF4ng Nam": "SSE", "Nam": "S", "Nam T\xE2y Nam": "SSW", "T\xE2y Nam": "SW", "T\xE2y T\xE2y Nam": "WSW", "T\xE2y": "W", "T\xE2y T\xE2y B\u1EAFc": "WNW", "T\xE2y B\u1EAFc": "NW", "B\u1EAFc T\xE2y B\u1EAFc": "NNW" }[a] || a)],
    [/^Hôm nay ([\d,.]+) km$/, "Today $1 km"],
    [/^(\d+) ÂL$/, "lunar day $1"],
    [/^Thanh (thời tiết|đồng hồ|đang chạy): (.+)$/, (m, a, b) => ({ "th\u1EDDi ti\u1EBFt": "Weather bar", "\u0111\u1ED3ng h\u1ED3": "Clock bar", "\u0111ang ch\u1EA1y": "Now-on bar" })[a] + ": " + tr(b)],
    [/^(\d+) đường đã nhớ$/, "$1 saved"],
    [/^Mưa (\d+)% trong (\d+) phút$/, "Rain $1% in $2 min"],
    [/^Mưa (\d+)% lúc (\d+)h$/, "Rain $1% at $2:00"],
    [/^Gió giật (\d+) km\/g$/, "Gusts $1 km/h"],
    [/^Chỉ số UV (\d+)$/, "UV index $1"],
    [/^(\d+)° · nhớ uống nước$/, "$1\xB0 \xB7 drink water"],
    [/^Sắp hết (.+)$/, "Leaving $1"],
    [/^(Nhanh nhất|Đường khác|Ngắn hơn|Không thu phí|⭐ Đường quen)( · ⭐ quen)? · (.+)$/, (m, a, b, c) => tr(a) + (b ? " \xB7 \u2B50 usual" : "") + " \xB7 via " + c],
    [/^Việt Nam (.)$/, "Vietnam $1"],
    [/^(\d+)% sáng$/, "$1% lit"],
    [/^còn (\d+) ngày tới rằm$/, "$1 days to full moon"],
    [/^còn (\d+) ngày tới mùng 1$/, "$1 days to new moon"],
    [/^Âm lịch: (\d+) tháng (\d+) năm (.+)$/, "Lunar: day $1, month $2, year $3"],
    [/^Âm lịch: tháng (\d+) – (\d+) năm (.+)$/, "Lunar: months $1 \u2013 $2, year $3"],
    [/km\/g/g, "km/h"],
    [/^Chúa Nhật$/, "Sunday"],
    [/^Thứ Hai$/, "Monday"],
    [/^Thứ Ba$/, "Tuesday"],
    [/^Thứ Tư$/, "Wednesday"],
    [/^Thứ Năm$/, "Thursday"],
    [/^Thứ Sáu$/, "Friday"],
    [/^Thứ Bảy$/, "Saturday"],
    [/\bCN\b/g, "Sun"],
    [/\bT2\b/g, "Mon"],
    [/\bT3\b/g, "Tue"],
    [/\bT4\b/g, "Wed"],
    [/\bT5\b/g, "Thu"],
    [/\bT6\b/g, "Fri"],
    [/\bT7\b/g, "Sat"],
    [/\bTh (\d)\b/g, (m, d) => ["", "", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][+d]],
    [/^Hôm nay\b/, "Today"],
    [/mưa (\d+)%/g, "rain $1%"],
    [/gió (\d+)/g, "wind $1"]
  ];
  const VI = /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹĐ]/i;
  const cache = /* @__PURE__ */ new Map();
  const tr = (s) => {
    if (!s) return s;
    if (!VI.test(s) && !/km\/g|\bCN\b|\bT[2-7]\b/.test(s) && D[s.trim()] == null) return s;
    if (cache.has(s)) return cache.get(s);
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2];
    let out = null;
    if (D[core] != null) out = D[core];
    if (out == null) {
      const sm = core.match(/^([^A-Za-zÀ-ỹ0-9"(]+)(.+)$/);
      if (sm && D[sm[2]] != null) out = sm[1] + D[sm[2]];
    }
    if (out == null && core.indexOf(" \xB7 ") > 0) out = core.split(" \xB7 ").map((p) => tr(p)).join(" \xB7 ");
    if (out == null && core.indexOf(" \u2014 ") > 0) out = core.split(" \u2014 ").map((p) => tr(p)).join(" \u2014 ");
    if (out == null && core.indexOf(", ") > 0 && core.split(", ").every((p) => D[p] != null)) out = core.split(", ").map((p) => D[p]).join(", ");
    if (out == null) {
      for (const [a, b] of PRE) if (core.indexOf(a) === 0) {
        out = b + tr(core.slice(a.length));
        break;
      }
    }
    if (out == null) {
      out = core;
      RX.forEach(([r, w]) => {
        out = out.replace(r, w);
      });
    }
    const res = m[1] + out + m[3];
    if (cache.size > 4e3) cache.clear();
    cache.set(s, res);
    return res;
  };
  window.tcTr = (s) => window.TC_LANG === "en" ? tr(s) : s;
  const ATTR = ["placeholder", "aria-label", "title"];
  const fixEl = (el) => {
    ATTR.forEach((a) => {
      const v = el.getAttribute && el.getAttribute(a);
      if (v) {
        const t = tr(v);
        if (t !== v) el.setAttribute(a, t);
      }
    });
  };
  const walk = (n) => {
    if (n.nodeType === 3) {
      const t = tr(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
      return;
    }
    if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
    fixEl(n);
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  };
  let obs = null, on = false;
  const start = () => {
    if (on) return;
    on = true;
    walk(document.body);
    obs = new MutationObserver((ms) => {
      ms.forEach((m) => {
        if (m.type === "characterData") walk(m.target);
        else if (m.type === "attributes") fixEl(m.target);
        else m.addedNodes.forEach(walk);
      });
    });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  };
  window.tcLangSync = (lang) => {
    const was = window.TC_LANG;
    window.TC_LANG = lang;
    document.documentElement.lang = lang === "en" ? "en" : "vi";
    if (lang === "en") {
      if (document.body) start();
    } else if (was === "en" && on) {
      try {
        location.reload();
      } catch (e) {
      }
    }
  };
})();
