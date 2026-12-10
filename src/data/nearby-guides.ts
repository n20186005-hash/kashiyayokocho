import { withLang, type Lang } from '@i18n/index';

export const nearbyAreas = ['old-town', 'castle', 'temples', 'outskirts'] as const;
type Area = (typeof nearbyAreas)[number];

export const nearbyAreaLabels: Record<Area, Record<Lang, string>> = {
  'old-town': { ja: '蔵造り・横丁周辺', en: 'Warehouse district and candy lane' },
  castle: { ja: '川越城跡・氷川神社周辺', en: 'Castle district and Hikawa Shrine' },
  temples: { ja: '喜多院・仙波と駅周辺', en: 'Kitain, Senba and the station area' },
  outskirts: { ja: '川越郊外', en: 'Beyond the town center' },
};

interface SpotText {
  name: string;
  description: string;
  access: string;
  tip: string;
  hours: string | null;
  fee: string | null;
}

export interface NearbyGuide {
  slug: string;
  area: Area;
  address: string;
  enAddress: string;
  source: string;
  photo: string;
  credit: string;
  operator: 'city' | 'street' | 'machikawa' | 'yaoko' | 'self' | 'yamazaki' | 'hattori' | 'none';
  listingId: string | null;
  rating?: { value: number; count: number; date: Record<Lang, string>; source: string };
  ja: SpotText;
  en: SpotText;
}

export const nearbyGuides: NearbyGuide[] = [
  {
    "slug": "toki-no-kane",
    "area": "old-town",
    "address": "幸町15-7",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011562.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/562/tokinokane1.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011562.html",
    "operator": "city",
    "listingId": "toki-no-kane",
    "ja": {
      "name": "時の鐘",
      "description": "鐘楼を通りから見上げ、6時・12時・15時・18時の鐘に耳を澄ませましょう。今の3層の鐘楼は明治26年の大火の翌年に再建されました。",
      "access": "一番街バス停から徒歩2分。",
      "hours": "鐘は6:00・12:00・15:00・18:00",
      "fee": "外観見学無料",
      "tip": "一番街側と東側の路地から撮ると、鐘楼の正面と木組みを別々に写せます。鐘を待つ間は店先や車道を空けましょう。"
    },
    "en": {
      "name": "Toki no Kane Bell Tower",
      "description": "Look up at the three-tiered tower from the lane and listen at 6 am, noon, 3 pm or 6 pm. The current tower was rebuilt the year after the great fire of 1893.",
      "access": "It is a two-minute walk from the Ichibangai bus stop.",
      "hours": "Chimes at 06:00, 12:00, 15:00 and 18:00",
      "fee": "Free exterior viewing",
      "tip": "Try one frame from the Ichibangai side and another from the lane to the east to show the front and timber frame. Keep entrances and the road clear while waiting for the chime."
    },
    "enAddress": "Saiwaicho 15-7",
    "rating": {
      "value": 4,
      "count": 9410,
      "date": {
        "ja": "2026年11月27日",
        "en": "November 27, 2026"
      },
      "source": "https://mio.travel/p/toki-no-kane"
    }
  },
  {
    "slug": "ichibangai",
    "area": "old-town",
    "address": "幸町・元町周辺",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011559.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/559/130920113940_0.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011559.html",
    "operator": "city",
    "listingId": "kawagoe-ichibangai",
    "ja": {
      "name": "蔵造りの町並み・一番街",
      "description": "黒漆喰の壁、太い格子、屋根の鬼瓦を見比べながら一番街を歩きましょう。蔵造りは延焼を防ぐために発達した町家の建築です。",
      "access": "札の辻交差点から一番街を南へ。歩道から建物を眺めます。",
      "hours": null,
      "fee": "通りの散策は無料",
      "tip": "黒い外壁の細部は日陰でも撮れます。通り全体を撮るときは歩道の広い位置を選び、店舗の入口を空けておきます。"
    },
    "en": {
      "name": "Ichibangai Warehouse District",
      "description": "Walk along Ichibangai and compare the black plaster, stout lattices and ornamental roof tiles. These merchant houses use a construction style developed to slow the spread of fire.",
      "access": "From Fuda-no-Tsuji junction, walk south along Ichibangai and view the buildings from the sidewalk.",
      "hours": null,
      "fee": "Free to walk",
      "tip": "The dark walls make good detail shots even in shade. For a wider street view, choose a broad stretch of sidewalk and leave shop entrances clear."
    },
    "enAddress": "Saiwaicho  / Motomachi area"
  },
  {
    "slug": "festival-museum",
    "area": "old-town",
    "address": "元町2-1-10",
    "source": "https://www.city.kawagoe.saitama.jp/shisei/shisetsu/kanko/1013322/1013323.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/013/323/kaikanshoumen.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/shisei/shisetsu/kanko/1013322/1013323.html",
    "operator": "city",
    "listingId": "festival-museum",
    "ja": {
      "name": "川越まつり会館",
      "description": "展示室では実物の山車を見上げ、映像では山車が通りですれ違う川越まつりの様子を見られます。雨の日の散策にも組み込みやすい施設です。",
      "access": "菓子屋横丁から一番街に出て北へ。元町の会館入口へ進みます。",
      "hours": "4～9月 9:30～18:30、10～3月 9:30～17:30。最終入館30分前。第2・第4水曜休館（休日の場合は翌日）",
      "fee": "一般300円、小中学生100円",
      "tip": "上映の間隔は20分です。映像を先に見てから展示室に向かうと、山車が通りを進むときの大きさを想像しやすくなります。"
    },
    "en": {
      "name": "Kawagoe Festival Museum",
      "description": "Look up at the full-size festival floats, then watch the film to see the floats passing each other in the streets. The museum makes a good stop on a rainy day.",
      "access": "Leave the candy lane for Ichibangai, turn north and look for the museum entrance in Motomachi.",
      "hours": "Apr–Sep 09:30–18:30, Oct–Mar 09:30–17:30. Last admission 30 minutes before closing. Closed on the second and fourth Wednesday (the following day if a holiday).",
      "fee": "Adults ¥300, elementary and junior high students ¥100",
      "tip": "The film runs every 20 minutes. Seeing it before the displays helps you picture just how much of the street a float takes up."
    },
    "enAddress": "Motomachi 2-1-10"
  },
  {
    "slug": "hikawa-shrine",
    "area": "castle",
    "address": "宮下町2-11-3",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011572/1011581.html",
    "photo": "https://jinjafan.jp/img/shrine/saitama/1101595/1101595_2.jpg",
    "credit": "https://jinjafan.jp/1101595/",
    "operator": "self",
    "listingId": "hikawa-shrine",
    "ja": {
      "name": "川越氷川神社",
      "description": "大鳥居から拝殿へ。川越まつりの起源とされる神幸祭の神社で、本殿には山車人形を題材にした彫刻があります。",
      "access": "横丁から札の辻を経由して宮下町へ。参拝後は近くの新河岸川沿いへ足を延ばせます。",
      "hours": null,
      "fee": null,
      "tip": "鳥居を含めた写真は参道の端から。参拝列や祭事がある日は、撮影より通行を優先します。"
    },
    "en": {
      "name": "Kawagoe Hikawa Shrine",
      "description": "Walk from the tall torii to the worship hall. The shrine procession is regarded as the origin of the Kawagoe Festival, and its main sanctuary bears carvings inspired by festival floats.",
      "access": "Walk through Fuda-no-Tsuji toward Miyashitamachi. After visiting, continue to the nearby Shingashi River if you have time.",
      "hours": null,
      "fee": null,
      "tip": "Frame the torii from the side of the approach. When a line forms or a ceremony is under way, leave the main walkway clear."
    },
    "enAddress": "Miyashitamachi 2-11-3"
  },
  {
    "slug": "taisho-roman-yume-dori",
    "area": "old-town",
    "address": "連雀町・仲町",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011570.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/570/120202093156_0.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011570.html",
    "operator": "street",
    "listingId": "taisho-roman",
    "ja": {
      "name": "大正浪漫夢通り",
      "description": "石畳の通りには、洋風の外壁や昔ながらの店構えが混在します。間口の広さや窓の形を見比べながら、蓮馨寺や熊野神社まで歩けます。",
      "access": "一番街の南側から入り、本川越駅方面へ歩けます。",
      "hours": null,
      "fee": "通りの散策は無料。買い物は店舗ごと。",
      "tip": "窓枠や看板を撮るなら、道の片側から反対側を斜めに見ると奥行きが出ます。季節の飾りは商店街の案内で確認できます。"
    },
    "en": {
      "name": "Taisho Roman Yume Dori",
      "description": "Western-style façades and traditional shopfronts line the stone-paved street. Compare the widths of the storefronts and the shapes of their windows on the way to Renkeiji or Kumano Shrine.",
      "access": "Enter from the south end of the warehouse district and continue toward Hon-Kawagoe Station.",
      "hours": null,
      "fee": "Free to walk. Purchases are priced by each shop.",
      "tip": "Shoot storefront windows and signs diagonally from the other side of the street for depth. The shopping street's announcements are the place to look for seasonal decorations."
    },
    "enAddress": "Renjakucho  / Nakacho"
  },
  {
    "slug": "kitain",
    "area": "temples",
    "address": "小仙波町1-20-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011584.html",
    "photo": "https://d2yuneokf1xzk4.cloudfront.net/nap-camp-files/wp-uploads/mag/2025/06/kg5-600x398.jpg",
    "credit": "https://www.nap-camp.com/mag/20235",
    "operator": "self",
    "listingId": "kitain",
    "ja": {
      "name": "喜多院",
      "description": "まず境内で多宝塔を見上げ、有料拝観では五百羅漢の表情を見比べます。天海が住職を務めた寺で、江戸城から移された建物も残ります。",
      "access": "成田山川越別院の南側。仙波東照宮や中院と歩いて回れます。",
      "hours": "有料拝観は8:50開始。終了時刻は季節と曜日で異なります。",
      "fee": "有料拝観は大人400円・小人200円",
      "tip": "五百羅漢は一体ずつ表情が違うので、少し時間を取って眺めてみましょう。有料区画の撮影は当日の掲示に従います。"
    },
    "en": {
      "name": "Kitain Temple",
      "description": "Start at the pagoda, then look for the different expressions on the stone arhats in the ticketed area. The priest Tenkai served here, and buildings relocated from Edo Castle survive on the grounds.",
      "access": "The temple is south of Naritasan Kawagoe Betsuin, within walking distance of Senba Toshogu and Nakain.",
      "hours": "Ticketed visits start at 08:50. Closing time depends on the season and day of the week.",
      "fee": "Ticketed areas: adults ¥400, children ¥200",
      "tip": "Leave time to look at the different faces of the stone arhats. Follow the posted photography rules in the ticketed areas."
    },
    "enAddress": "Kosenbamachi 1-20-1"
  },
  {
    "slug": "yamazaki-villa",
    "area": "old-town",
    "address": "松江町2-7-8",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011563.html",
    "photo": "https://online.bunka.go.jp/heritage/43967/_365461/43967_365461007249249823010_900.jpg",
    "credit": "https://online.bunka.go.jp/heritages/detail/401741",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "旧山崎家別邸",
      "description": "和館と洋館のつながりを見てから庭へ。保岡勝也が手がけた茶室と庭の配置に注目すると、菓子商の別邸としての使われ方が見えてきます。",
      "access": "仲町バス停から徒歩5分。本川越駅から徒歩15分。",
      "hours": "4～9月 9:30～18:30、10～3月 9:30～17:30。最終入場30分前。第1・第3水曜休館（休日の場合は翌日）",
      "fee": "一般100円、大学生・高校生50円、中学生以下無料",
      "tip": "母屋の2階は非公開です。公開部分を見終えたら庭から建物を振り返り、洋館と和館の屋根の違いを見比べます。"
    },
    "en": {
      "name": "Former Yamazaki Family Villa",
      "description": "Look at how the Japanese and Western wings connect before heading into the garden. The arrangement of the tea room and grounds, designed by Yasuoka Katsuya, shows how the confectioner’s family used the villa.",
      "access": "Five minutes on foot from Nakacho bus stop, or 15 minutes from Hon-Kawagoe Station.",
      "hours": "Apr–Sep 09:30–18:30, Oct–Mar 09:30–17:30. Last admission 30 minutes before closing. Closed on the first and third Wednesday (the following day if a holiday).",
      "fee": "Adults ¥100, high school and university students ¥50, junior high students and younger free",
      "tip": "The upper floor is closed to visitors. After seeing the rooms open to the public, look back from the garden to compare the roofs of the Japanese and Western wings."
    },
    "enAddress": "Matsuecho 2-7-8"
  },
  {
    "slug": "koedo-kurari",
    "area": "old-town",
    "address": "新富町1-10-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011564/index.html",
    "photo": "https://img.tabiiro.jp/plans.tabiiro.jp/plans/images/spots/1754280107-%E8%94%B5%E9%87%8C%E5%86%99%E7%9C%9F%E5%BA%83%E8%A7%92%E7%89%88.jpg",
    "credit": "https://tabiiro.jp/plan/2986/",
    "operator": "machikawa",
    "listingId": null,
    "ja": {
      "name": "小江戸蔵里",
      "description": "旧鏡山酒造の蔵を使った施設です。菓子や土産を選ぶときは、売り場を移動しながら、酒造りに使われた蔵の大きさも見てみましょう。",
      "access": "本川越駅から旧市街へ向かう途中に立ち寄れます。",
      "hours": null,
      "fee": null,
      "tip": "通りから入り口を撮っておくと、蔵が並ぶ敷地の形が写真で残ります。飲食や買い物は目当ての売り場の時間に合わせましょう。"
    },
    "en": {
      "name": "Koedo Kurari",
      "description": "The visitor complex occupies former Kagamiyama sake brewery buildings. While shopping for sweets or souvenirs, pause to take in the scale of the old brewery warehouses.",
      "access": "Stop here on the way from Hon-Kawagoe Station to the old town.",
      "hours": null,
      "fee": null,
      "tip": "A view from the street captures how the brewery buildings are arranged. Plan around the hours of the specific shop or dining space you want to visit."
    },
    "enAddress": "Shintomicho 1-10-1"
  },
  {
    "slug": "renkeiji",
    "area": "old-town",
    "address": "連雀町7-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011569.html",
    "photo": "https://view.japan-web-magazine.com/wp-content/uploads/2024/07/renkeiji-temple-summer-kawagoe-saitama-japan.jpg",
    "credit": "https://view.japan-web-magazine.com/renkeiji-temple-summer-kawagoe-saitama-japan",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "蓮馨寺",
      "description": "正面の呑龍堂は大正初期の建築です。子育ての呑龍様として親しまれ、毎月8日の呑龍デーには普段の参拝とは違ったにぎわいがあります。",
      "access": "大正浪漫夢通りから連雀町へ。山門から正面の呑龍堂に進みます。",
      "hours": null,
      "fee": null,
      "tip": "呑龍堂の写真は境内の端から撮ると、屋根と正面の柱が一枚に収まります。縁日には露店の通路を空けておきます。"
    },
    "en": {
      "name": "Renkeiji Temple",
      "description": "The Donryudo hall dates to the early Taisho period. It is associated with Donryu, a priest revered for protecting children. The observance on the eighth of each month brings more activity to the grounds.",
      "access": "From Taisho Roman Yume Dori, head into Renjakucho and walk from the temple gate toward Donryudo.",
      "hours": null,
      "fee": null,
      "tip": "Shoot from the side of the courtyard to fit Donryudo’s roof and columns in one frame. Keep aisles between stalls clear on market days."
    },
    "enAddress": "Renjakucho 7-1"
  },
  {
    "slug": "kumano-shrine",
    "area": "old-town",
    "address": "連雀町17-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011571.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/571/haiden.png",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011557/1011571.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "川越熊野神社",
      "description": "熊野の神々をまつる神社です。参道の足踏み健康ロードと、境内の銭洗弁財天を一緒に見られます。",
      "access": "大正浪漫夢通りの南側から連雀町の鳥居へ。",
      "hours": null,
      "fee": null,
      "tip": "足踏み健康ロードは路面に凹凸があります。足元に不安があるときは通常の参道を選びましょう。"
    },
    "en": {
      "name": "Kawagoe Kumano Shrine",
      "description": "The shrine enshrines the Kumano deities. Look for the stone foot-massage path on the approach and the coin-washing Benzaiten shrine within the grounds.",
      "access": "Approach the torii in Renjakucho from the southern end of Taisho Roman Yume Dori.",
      "hours": null,
      "fee": null,
      "tip": "The foot-massage path has a deliberately uneven surface. Take the ordinary approach if you prefer smoother footing."
    },
    "enAddress": "Renjakucho 17-1"
  },
  {
    "slug": "honmaru-goten",
    "area": "castle",
    "address": "郭町2-13-1",
    "source": "https://www.city.kawagoe.saitama.jp/museum/honmaru/1011573.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/573/honmaru.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/museum/honmaru/1011573.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "川越城本丸御殿",
      "description": "城の中心にあった御殿の一部が残ります。玄関の屋根を見てから、畳敷きの部屋と中庭を望む廊下へ進むと、藩主の住まいと政務の場の規模が伝わります。",
      "access": "市立博物館・美術館の向かい側。中ノ門堀跡から郭町を東へ。",
      "hours": "9:00～17:00（最終入館16:30）。月曜（休日の場合は翌日）・第4金曜（休日を除く）休館。",
      "fee": "一般100円、高校生・大学生50円、中学生以下無料",
      "tip": "玄関と家老詰所の両方を見て、御殿の接客と執務の空間を比べられます。入館締切は閉館の30分前です。"
    },
    "en": {
      "name": "Kawagoe Castle Honmaru Goten",
      "description": "Part of the palace at the heart of the castle survives. Look at the entrance roof first, then follow the corridors to the tatami rooms and courtyard to get a sense of how the domain was run from here.",
      "access": "The palace stands opposite the city museum and art museum. From the Naka-no-mon Moat, continue east through Kuruwamachi.",
      "hours": "09:00–17:00 (last admission 16:30). Closed Mondays (the following day if a holiday) and fourth Fridays except holidays.",
      "fee": "Adults ¥100, high school and university students ¥50, junior high students and younger free",
      "tip": "Compare the spaces for receiving guests and conducting business at the entrance and the senior retainers’ quarters. Last admission is 30 minutes before closing."
    },
    "enAddress": "Kuruwamachi 2-13-1"
  },
  {
    "slug": "city-museum",
    "area": "castle",
    "address": "郭町2-30-1",
    "source": "https://www.city.kawagoe.saitama.jp/museum/index.html",
    "photo": "https://www.japan-guide.com/blog/a-stroll-through/g/180110_kawagoe_24.jpg",
    "credit": "https://www.japan-guide.com/blog/a-stroll-through/180110.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "川越市立博物館",
      "description": "城下町から商業の町へと変わった川越の歴史を、模型や資料でたどれます。蔵造りの仕組みを見てから一番街へ戻ると、実際の建物の見え方が変わります。",
      "access": "本丸御殿の向かい。隣の市立美術館と入口を見分けて入館します。",
      "hours": null,
      "fee": null,
      "tip": "先に城下町の模型で城と商店街の位置を確認すると、歩いてきた道を昔の町割りに重ねやすくなります。"
    },
    "en": {
      "name": "Kawagoe City Museum",
      "description": "Models and artifacts trace Kawagoe’s development from castle town to commercial center. See how the storehouses were built here, then look for the same features when you return to Ichibangai.",
      "access": "The museum is opposite Honmaru Goten. Use the city museum entrance beside the separate art museum.",
      "hours": null,
      "fee": null,
      "tip": "Start with a model of the castle town to locate the castle and the shopping streets, then compare the historical layout with the route you walked."
    },
    "enAddress": "Kuruwamachi 2-30-1"
  },
  {
    "slug": "city-art-museum",
    "area": "castle",
    "address": "郭町2-30-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011572/1011575/index.html",
    "photo": "https://assets.st-note.com/img/1764231061-vo04dUaJPbutejmW85Yz72Ow.jpg?width=1200",
    "credit": "https://note.com/naota_t/n/n235b95f0e99c",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "川越市立美術館",
      "description": "川越ゆかりの作家の作品を扱う市立美術館です。企画展を旅の中心にするときは、展示替えの時期を確認してから本丸御殿や博物館も組み合わせましょう。",
      "access": "市立博物館と同じ敷地にあり、美術館の表示を目印に進みます。",
      "hours": null,
      "fee": null,
      "tip": "展示を一つ選んでから本丸御殿への移動時間を確保すると、建物見学と作品鑑賞の両方に時間を使えます。"
    },
    "en": {
      "name": "Kawagoe City Art Museum",
      "description": "This municipal gallery features artists with ties to Kawagoe. If a particular exhibition is the focus of the visit, check its dates before pairing it with Honmaru Goten or the city museum.",
      "access": "The art museum shares a site with the city museum. Follow the signs for the art museum’s own entrance.",
      "hours": null,
      "fee": null,
      "tip": "Pick an exhibition and leave time for the short transfer to Honmaru Goten so you can spend time with both the art and the palace."
    },
    "enAddress": "Kuruwamachi 2-30-1"
  },
  {
    "slug": "miyoshino-shrine",
    "area": "castle",
    "address": "郭町2-25-11",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011572/1011580.html",
    "photo": "https://www.kawagoe-kankou.net/photo/miyoshino.jpg",
    "credit": "https://www.kawagoe-kankou.net/kankou/miyoshino/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "三芳野神社",
      "description": "川越城の鎮守として再建された神社です。わらべ歌「とおりゃんせ」と結び付けられる細い参道を歩き、朱色の社殿を正面から眺めます。",
      "access": "本丸御殿側から初雁公園へ進み、神社の参道へ入ります。",
      "hours": null,
      "fee": null,
      "tip": "参道の入口から鳥居と細道を一緒に入れると、歌の舞台と伝わる道の幅が伝わります。"
    },
    "en": {
      "name": "Miyoshino Shrine",
      "description": "Rebuilt as the guardian shrine of Kawagoe Castle, Miyoshino has a narrow approach associated with the children’s song Tōryanse. Follow it to the vermilion shrine buildings.",
      "access": "From Honmaru Goten, head toward Hatsukari Park and take the shrine approach.",
      "hours": null,
      "fee": null,
      "tip": "From the start of the approach, frame the torii with the narrow lane to show the scale of the path associated with the song."
    },
    "enAddress": "Kuruwamachi 2-25-11"
  },
  {
    "slug": "nakanomon-moat",
    "area": "castle",
    "address": "郭町1-8-6",
    "source": "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1004082.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/004/082/nakanomon1.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1004082.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "川越城中ノ門堀跡",
      "description": "案内板を読んでから、復元された傾斜を横から見てみましょう。旧城内に残る堀跡で、敵が本丸へ直進しにくいよう設けられた防御の跡です。",
      "access": "市役所付近から本丸御殿に向かう途中。門のある見学広場に入ります。",
      "hours": "9:00～17:00。年末年始（12月29日～1月3日）休園。",
      "fee": "無料",
      "tip": "堀の底に下りなくても、見学広場から斜面と土塀の位置関係を見られます。"
    },
    "en": {
      "name": "Naka-no-mon Moat Ruins",
      "description": "Read the interpretation panel, then look at the reconstructed slope from the side. This surviving moat site shows how the castle defenses interrupted a direct approach to the inner enclosure.",
      "access": "Look for the gated viewing area on the way from City Hall to Honmaru Goten.",
      "hours": "09:00–17:00. Closed December 29–January 3.",
      "fee": "Free",
      "tip": "The viewing area shows the relationship between the slope and the earthen wall without a descent into the moat."
    },
    "enAddress": "Kuruwamachi 1-8-6"
  },
  {
    "slug": "senba-toshogu",
    "area": "temples",
    "address": "小仙波町1-21-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011585.html",
    "photo": "https://pds.exblog.jp/pds/1/201910/18/42/b0212342_13452345.jpg",
    "credit": "https://bunkaisan.exblog.jp/33291444/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "仙波東照宮",
      "description": "喜多院で家康の法要が営まれたことをきっかけに建てられた社です。石段の先に社殿があり、公開日に合わせると近くで建築を見られます。",
      "access": "喜多院の南側にある東照宮の参道へ。",
      "hours": null,
      "fee": null,
      "tip": "扉が閉まっている日は、門の手前で石段と木立の重なりを眺めてから、喜多院側へ戻ります。"
    },
    "en": {
      "name": "Senba Toshogu Shrine",
      "description": "The shrine was founded after a memorial service for Tokugawa Ieyasu at Kitain. Its buildings stand above the stone steps. Plan around public opening dates for a closer look.",
      "access": "Use the separate Toshogu approach south of Kitain.",
      "hours": null,
      "fee": null,
      "tip": "If the gate is closed, look at the steps and trees from the approach before heading back toward Kitain."
    },
    "enAddress": "Kosenbamachi 1-21-1"
  },
  {
    "slug": "nakain",
    "area": "temples",
    "address": "小仙波町5-15-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011586.html",
    "photo": "https://www.city.kawagoe.saitama.jp/locationlibrary/images/location/location_thumb_103_1.png",
    "credit": "https://www.city.kawagoe.saitama.jp/locationlibrary/location/103.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "中院",
      "description": "山門から入り、本堂前のしだれ桜へ。島崎藤村ゆかりの茶室「不染亭」が移された寺で、花の季節以外は庭のつくりや石碑にも目を向けてみましょう。",
      "access": "仙波東照宮から南の小仙波町へ。中院の山門を目印にします。",
      "hours": null,
      "fee": null,
      "tip": "花を撮るときは通路から枝を見上げると、本堂の屋根も背景に入れやすくなります。"
    },
    "en": {
      "name": "Nakain Temple",
      "description": "Enter through the gate and look for the weeping cherry in front of the main hall. The relocated Fusentei tea house has ties to writer Shimazaki Toson. Outside flowering season, look closely at the garden layout and stone monuments.",
      "access": "Head south from Senba Toshogu into Kosenbamachi and look for Nakain’s gate.",
      "hours": null,
      "fee": null,
      "tip": "When the trees are in flower, shoot upwards from the path to bring the main hall roof into the background."
    },
    "enAddress": "Kosenbamachi 5-15-1"
  },
  {
    "slug": "naritasan-kawagoe",
    "area": "temples",
    "address": "久保町9-2",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011587.html",
    "photo": "https://tesshow.jp/saitama/kawagoe/images/kubo_narita2.jpg",
    "credit": "https://tesshow.jp/saitama/kawagoe/temple_kubo_narita.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "成田山川越別院",
      "description": "地元でお不動様と親しまれる成田山新勝寺の別院です。骨董を見たいなら、境内に店が並ぶ毎月28日の蚤の市を旅程に入れましょう。",
      "access": "喜多院の北側。久保町の成田山の入口から入ります。",
      "hours": null,
      "fee": null,
      "tip": "蚤の市の日は商品を手に取る前に店主へ声をかけ、参拝の通路をふさがない場所で立ち止まります。"
    },
    "en": {
      "name": "Naritasan Kawagoe Betsuin Temple",
      "description": "This branch of Naritasan Shinshoji is known locally as Ofudo-sama. If browsing antiques is part of the trip, aim for the flea market held in the grounds on the 28th of each month.",
      "access": "The temple lies north of Kitain. Enter through its gate in Kubomachi.",
      "hours": null,
      "fee": null,
      "tip": "On flea market days, speak to the stallholder before handling items and stop where you will leave the route to the hall clear."
    },
    "enAddress": "Kubomachi 9-2"
  },
  {
    "slug": "hachimangu",
    "area": "temples",
    "address": "南通町19-1",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011588.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/588/hachimanngu.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011583/1011588.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "川越八幡宮",
      "description": "朱塗りの灯籠が並ぶ参道を進み、縁結びイチョウと足腰の健康を祈る相撲稲荷に立ち寄れます。駅から旧市街へ歩く日に寄りやすい神社です。",
      "access": "川越駅東口側から南通町へ。鳥居から参道を歩きます。",
      "hours": null,
      "fee": null,
      "tip": "参道を撮るときは灯籠の列が奥に続く方向から。クレアモールへ戻れば駅と旧市街のどちらにも歩けます。"
    },
    "en": {
      "name": "Kawagoe Hachimangu Shrine",
      "description": "Follow the red lanterns to the shrine, then find the ginkgo associated with matchmaking and Sumo Inari, where worshippers pray for healthy legs and backs. This is an easy stop on the walk from the station into town.",
      "access": "From Kawagoe Station’s east side, head into Minamitorimachi and take the approach from the torii.",
      "hours": null,
      "fee": null,
      "tip": "Frame the lanterns looking along the approach. From nearby Crea Mall you can then walk toward either the station or the old town."
    },
    "enAddress": "Minamitorimachi 19-1"
  },
  {
    "slug": "isanuma",
    "area": "outskirts",
    "address": "伊佐沼・西岸遊歩道",
    "source": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011589/1011594.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/011/594/isanuma03_hp.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011589/1011594.html",
    "operator": "none",
    "listingId": null,
    "ja": {
      "name": "伊佐沼",
      "description": "西岸の遊歩道から水面を眺めましょう。春の桜、夏のハス、季節ごとに入れ替わる水鳥が見どころで、市街地の建物巡りとは違う景色を楽しめます。",
      "access": "旧市街から離れた東部にあります。西岸を目的地にして車やタクシーで移動すると歩き始めやすくなります。",
      "hours": null,
      "fee": null,
      "tip": "水鳥を見るなら双眼鏡があると便利です。夕方は西岸から水面の色の変化を楽しめます。"
    },
    "en": {
      "name": "Isanuma Lake",
      "description": "Take the west-bank path for open views of the water. Cherry blossoms in spring, lotus in summer and seasonal waterbirds give this stop a different pace from the historic center.",
      "access": "The lake is east of the old town. Set the west bank as the destination if arriving by car or taxi.",
      "hours": null,
      "fee": null,
      "tip": "Binoculars help with watching waterbirds. In the late afternoon, watch how the colors on the water change from the west bank."
    },
    "enAddress": "Isanuma west-bank path"
  },
  {
    "slug": "kawagoe-residence-ruins",
    "area": "outskirts",
    "address": "上戸",
    "source": "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1004081.html",
    "photo": "https://www.city.kawagoe.saitama.jp/locationlibrary/images/location/location_thumb_009_1.png",
    "credit": "https://www.city.kawagoe.saitama.jp/locationlibrary/location/009.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "河越館跡史跡公園",
      "description": "中世の河越氏の居館跡を保存した公園です。広場から案内板と地形を見比べ、城下町の蔵造りより古い時代の川越を知ることができます。",
      "access": "東武東上線の霞ヶ関駅から上戸方面へ。公園の入口を地図で確認して歩きます。",
      "hours": "4～9月 9:00～18:00、10～3月 9:00～17:00。年末年始休園。",
      "fee": null,
      "tip": "周辺の細い道は生活道路です。車では現地案内に従い、徒歩なら公園の案内板から見学を始めましょう。"
    },
    "en": {
      "name": "Kawagoe Clan Residence Ruins Park",
      "description": "The park preserves the site of the medieval Kawagoe clan’s residence. Compare the interpretation panels with the shape of the grounds for a look at Kawagoe before the warehouse district.",
      "access": "Walk toward Uwado from Kasumigaseki Station on the Tobu Tojo Line. Use the map to locate the park entrance.",
      "hours": "Apr–Sep 09:00–18:00, Oct–Mar 09:00–17:00. Closed over the New Year break.",
      "fee": null,
      "tip": "The narrow surrounding roads serve local residents. Drivers should follow the posted access signs. On foot, start with the park’s interpretation panels."
    },
    "enAddress": "Uwado"
  },
  {
    "slug": "senba-river-landing-park",
    "area": "temples",
    "address": "仙波町4-21-2",
    "source": "https://www.city.kawagoe.saitama.jp/kurashi/sports/1003258/1003275/1003284.html",
    "photo": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/003/284/41eb4ec2002.jpg",
    "credit": "https://www.city.kawagoe.saitama.jp/kurashi/sports/1003258/1003275/1003284.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "仙波河岸史跡公園",
      "description": "旧仙波河岸の近くを整備した公園で、散策路から池や木立を見られます。寺社巡りのあと、新河岸川舟運の歴史にも触れられる立ち寄り先です。",
      "access": "川越駅東口側から仙波町4丁目へ。園内散策は案内図に沿って進みます。",
      "hours": null,
      "fee": null,
      "tip": "湿地を横切る木道は植物や水辺を観察しやすい場所です。雨の後は滑りやすいので足元を見ながら歩きます。"
    },
    "en": {
      "name": "Senba River Landing Historic Park",
      "description": "The paths look out over ponds and trees near the former Senba landing. After visiting the temples, stop here for a different piece of local history tied to freight traffic on the Shingashi River.",
      "access": "Head toward Senbamachi 4-chome from Kawagoe Station’s east side. Follow the posted park map once inside.",
      "hours": null,
      "fee": null,
      "tip": "The boardwalk is a good place to observe wetland plants. After rain, watch your footing on the wooden surface."
    },
    "enAddress": "Senbamachi 4-21-2"
  },
  {
    "slug": "fujimi-turret-ruins",
    "area": "castle",
    "address": "郭町2-15",
    "source": "https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/019/489/74770322537001735100369/r7_seirihyo.pdf#page=59",
    "photo": "https://tesshow.jp/saitama/kawagoe/images/sight/kruwa_fjimi.jpg",
    "credit": "https://tesshow.jp/saitama/kawagoe/sight_kruwa_fjimi.html",
    "operator": "city",
    "listingId": null,
    "ja": {
      "name": "川越城富士見櫓跡",
      "description": "高台の形から、天守の代わりに使われた櫓の位置を読み取れます。本丸御殿と中ノ門堀跡を先に見ておくと、城内での位置関係がつかみやすくなります。",
      "access": "本丸御殿から郭町の住宅街へ。見学は案内のある通路に沿って進みます。",
      "hours": null,
      "fee": null,
      "tip": "高低差が見える位置で立ち止まると、平地から見ただけでは分かりにくい櫓の立地をつかめます。"
    },
    "en": {
      "name": "Fujimi Turret Ruins",
      "description": "The rise in the ground marks the tower that served in place of a castle keep. Visit Honmaru Goten and the Naka-no-mon Moat first to put the hill in context.",
      "access": "Walk from Honmaru Goten into the Kuruwamachi residential area and follow the posted route.",
      "hours": null,
      "fee": null,
      "tip": "Pause where you can see the change in elevation to understand the choice of site for the turret."
    },
    "enAddress": "Kuruwamachi 2-15"
  },
  {
    "slug": "senba-hie-shrine",
    "area": "temples",
    "address": "小仙波町1-4-1",
    "source": "https://www.kawagoe-kankou.net/kankou/hie/",
    "photo": "https://cdn-ak.f.st-hatena.com/images/fotolife/w/wave0131/20230113/20230113140900.jpg",
    "credit": "https://wave2017.hatenablog.com/entry/senba-hie-jinja",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "仙波日枝神社",
      "description": "短い参道の先に鎮座する日枝神社です。鳥居と社殿の間の距離が短く、喜多院の大きな境内とあわせて歩くと神社ごとの規模の違いが分かります。",
      "access": "喜多院の山門付近から日枝神社の鳥居を探します。",
      "hours": null,
      "fee": null,
      "tip": "隣の喜多院と入口が異なります。石鳥居を確かめ、参拝者が通れる幅を空けて撮影しましょう。"
    },
    "en": {
      "name": "Senba Hie Shrine",
      "description": "A short approach leads through the stone torii to this compact shrine. Visiting it alongside Kitain makes the contrast between a small shrine and a large temple precinct easy to see.",
      "access": "Look for the Hie Shrine torii near Kitain’s main gate.",
      "hours": null,
      "fee": null,
      "tip": "The entrance is separate from Kitain’s. Look for the stone torii and keep room for worshippers to pass while taking a photo."
    },
    "enAddress": "Kosenbamachi 1-4-1"
  },
  {
    "slug": "osawa-house",
    "area": "old-town",
    "address": "元町1-15-2",
    "source": "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1003798/1003800/1003815.html",
    "photo": "https://san-tatsu.jp/assets/uploads/2020/02/21105001/8f30a99c0c7a12dff1cf5e58e281b4d6-1500x1200.jpg",
    "credit": "https://san-tatsu.jp/spots/18435/",
    "operator": "none",
    "listingId": null,
    "ja": {
      "name": "大沢家住宅",
      "description": "1792年に建てられた店蔵で、明治の川越大火を 焼け残った建物です。通りから軒と厚い壁を見て、近隣の明治期の蔵造りと比べてみましょう。",
      "access": "札の辻の南側、一番街の舗装された歩道から見学します。",
      "hours": null,
      "fee": null,
      "tip": "歩道から窓と庇の位置を見比べましょう。店先で立ち止まるときは買い物客の動線を空けます。"
    },
    "en": {
      "name": "Osawa Family House",
      "description": "Built in 1792, this shop and storehouse survived the great Kawagoe fire. Study its eaves and thick walls from the street, then compare them with nearby Meiji-era storehouses.",
      "access": "View the house from the sidewalk on Ichibangai, just south of Fuda-no-Tsuji.",
      "hours": null,
      "fee": null,
      "tip": "Compare the windows and eaves from the sidewalk. Leave the shop entrance clear when you stop."
    },
    "enAddress": "Motomachi 1-15-2"
  },
  {
    "slug": "resona-coedo-terrace",
    "area": "old-town",
    "address": "幸町4-1",
    "source": "https://www.kawagoe-kankou.net/kankou/resona/",
    "photo": "https://www.princehotels.co.jp/nippon/article/img/093/img_resonakoedo-1.webp",
    "credit": "https://www.princehotels.co.jp/nippon/article/093.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "りそな コエドテラス",
      "description": "旧銀行の塔と明るい外壁が、黒い蔵造りの並ぶ一番街で目を引きます。現在は飲食や買い物ができる複合施設です。",
      "access": "時の鐘の近く。一番街に面した旧銀行の正面を目印にします。",
      "hours": null,
      "fee": null,
      "tip": "塔は通りの斜め向かいから見ると外壁と屋根をまとめて眺められます。建物に入るなら目当ての店舗の営業時間を確認しましょう。"
    },
    "en": {
      "name": "Resona Coedo Terrace",
      "description": "The tower and pale façade of the former bank stand out among Ichibangai’s dark storehouses. The building now houses places to eat and shop.",
      "access": "Near Toki no Kane, look for the old bank’s façade on Ichibangai.",
      "hours": null,
      "fee": null,
      "tip": "An oblique view from across the street takes in both the tower and the roof. Check the individual shop’s hours if planning to go inside."
    },
    "enAddress": "Saiwaicho 4-1"
  },
  {
    "slug": "chamber-of-commerce",
    "area": "old-town",
    "address": "仲町1-12",
    "source": "https://www.kawagoe-kankou.net/kankou/shoukoukaigisho/",
    "photo": "https://www.cc.kyoto-su.ac.jp/~terasaki/202208IMG_5175.jpg",
    "credit": "https://www.cc.kyoto-su.ac.jp/~terasaki/11saitama.html",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "川越商工会議所",
      "description": "旧銀行の建物を使う商工会議所です。正面の列柱と三角形の破風が見どころで、大正浪漫夢通りの商店建築と合わせて眺められます。",
      "access": "仲町交差点付近。外観は歩道から見学します。",
      "hours": null,
      "fee": null,
      "tip": "列柱は正面から、角の建物としての厚みは交差点の斜め側から見やすくなります。"
    },
    "en": {
      "name": "Kawagoe Chamber of Commerce Building",
      "description": "The chamber occupies a former bank. View its columns and triangular pediment from the street, then compare the façade with the commercial buildings on Taisho Roman Yume Dori.",
      "access": "The building stands near Nakacho junction. View it from the sidewalk.",
      "hours": null,
      "fee": null,
      "tip": "View the columns head-on, then use a diagonal view from the junction to see the depth of the corner building."
    },
    "enAddress": "Nakacho 1-12"
  },
  {
    "slug": "yaoko-art-museum",
    "area": "castle",
    "address": "氷川町109-1",
    "source": "https://www.kawagoe-kankou.net/kankou/yaokomuseum/",
    "photo": "https://grutto-plus.com/uploads/_Q5A3589_resize.jpg",
    "credit": "https://grutto-plus.com/area/kawagoe/505/",
    "operator": "yaoko",
    "listingId": null,
    "ja": {
      "name": "ヤオコー川越美術館",
      "description": "三栖右嗣の絵を中心に展示する美術館です。氷川神社から川を越えて訪れると、町歩きの途中で落ち着いて絵に向き合う時間を取れます。",
      "access": "川越氷川神社から新河岸川の対岸へ。美術館の入口は氷川町側です。",
      "hours": null,
      "fee": null,
      "tip": "氷川神社と一緒に回るなら、屋内の鑑賞時間を先に確保し、残りの時間を河岸の散策に充てましょう。"
    },
    "en": {
      "name": "Yaoko Kawagoe Art Museum",
      "description": "This gallery focuses on paintings by Misu Yūji. Cross the river from Hikawa Shrine to set aside some quiet time for the paintings during a walk around town.",
      "access": "Cross the Shingashi River from Kawagoe Hikawa Shrine. The museum entrance is on the Hikawacho side.",
      "hours": null,
      "fee": null,
      "tip": "If combining the gallery with Hikawa Shrine, set aside time for the indoor exhibits first and use the rest for a riverside walk."
    },
    "enAddress": "Hikawacho 109-1"
  },
  {
    "slug": "yamazaki-art-museum",
    "area": "old-town",
    "address": "仲町4-13",
    "source": "https://www.koedo-kameya.com/sp.html",
    "photo": "https://cdn.4travel.jp/img/thumbnails/imk/tips_pict/17/54/51/650x450_17545171.jpg?updated_at=1601628184",
    "credit": "https://4travel.jp/dm_shisetsu/10013870",
    "operator": "yamazaki",
    "listingId": null,
    "ja": {
      "name": "山崎美術館",
      "description": "老舗菓子店の一角にある美術館で、川越にゆかりのある日本画家、橋本雅邦の作品を扱います。蔵の外観と館内の絵を一緒に楽しめる立ち寄り先です。",
      "access": "一番街の南側、仲町の龜屋本店を目印に美術館の案内を探します。",
      "hours": null,
      "fee": null,
      "tip": "一番街の散策と組み合わせ、菓子店の店先と美術館の入口を見分けてから館内へ進みましょう。"
    },
    "en": {
      "name": "Yamazaki Art Museum",
      "description": "This museum occupies part of a longtime confectionery business and holds paintings by Hashimoto Gahō, who had ties to Kawagoe. Look at the warehouse exterior as well as the art inside.",
      "access": "At the south end of Ichibangai, look for the art museum sign by the main Kameya shop in Nakacho.",
      "hours": null,
      "fee": null,
      "tip": "Pair it with a walk along Ichibangai and look for the gallery entrance beside the confectionery storefront."
    },
    "enAddress": "Nakacho 4-13"
  },
  {
    "slug": "hattori-folk-museum",
    "area": "old-town",
    "address": "幸町6-8",
    "source": "https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1003798/1003884/1003904/1003918.html",
    "photo": "https://livedoor.blogimg.jp/ofuroudo/imgs/2/0/208c48b2.jpg",
    "credit": "https://blog.livedoor.jp/ofuroudo/archives/52164772.html",
    "operator": "hattori",
    "listingId": null,
    "ja": {
      "name": "服部民俗資料館",
      "description": "蔵造りの建物で暮らしや商いの道具を扱う資料館です。一番街で外観を見たあと、開館日に立ち寄れば町家の暮らしにも目を向けられます。",
      "access": "幸町の一番街沿い。入口の案内で公開状況を確認します。",
      "hours": null,
      "fee": null,
      "tip": "小さな展示施設を目当てにする場合は、開館日に合わせて一番街の散策順を決めると回りやすくなります。"
    },
    "en": {
      "name": "Hattori Folk Museum",
      "description": "This storehouse museum presents objects used in everyday life and trade. After looking at the façades on Ichibangai, visit on an opening day to see what life inside a merchant house was like.",
      "access": "Find it on Ichibangai in Saiwaicho and check the notice at the entrance for opening information.",
      "hours": null,
      "fee": null,
      "tip": "If this small museum is a priority, arrange your Ichibangai walk around the days it opens."
    },
    "enAddress": "Saiwaicho 6-8"
  },
  {
    "slug": "former-yamakichi",
    "area": "old-town",
    "address": "仲町6-6",
    "source": "https://www.mof.go.jp/public_relations/finance/202508/202508g.html",
    "photo": "https://blog-imgs-153-origin.fc2.com/k/e/n/keny72/7DSCN2066_convert_20220616230909.jpg",
    "credit": "https://keny72.blog.fc2.com/blog-entry-3710.html",
    "operator": "none",
    "listingId": null,
    "ja": {
      "name": "旧山吉デパート",
      "description": "角地に沿って曲がる洋風の外観が特徴です。黒い蔵造りが並ぶ一番街から来ると、壁や窓の造りの違いがよく分かります。",
      "access": "仲町交差点近くで、向かいの歩道から建物全体を眺められます。",
      "hours": null,
      "fee": null,
      "tip": "歩道から見上げると、角を回り込む窓の列が分かります。車道に出ずに建物を眺めましょう。"
    },
    "en": {
      "name": "Former Yamakichi Department Store",
      "description": "The Western-style façade curves around a street corner. Approach from Ichibangai to see how its walls and windows differ from the dark storehouses nearby.",
      "access": "Near Nakacho junction, view the full building from the sidewalk across the street.",
      "hours": null,
      "fee": null,
      "tip": "Look up from the sidewalk to see how the windows wrap around the corner. Stay clear of the roadway."
    },
    "enAddress": "Nakacho 6-6"
  },
  {
    "slug": "tennenji",
    "area": "temples",
    "address": "仙波町4-10-10",
    "source": "https://www.kawagoe-kankou.net/kankou/tennenji/",
    "photo": "https://post.hotokami.jp/20221119-214633_UGjYgz4Api.jpg",
    "credit": "https://hotokami.jp/area/saitama/Hkktr/Hkktrtr/Dmzst/45421/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "天然寺",
      "description": "小江戸川越七福神の寿老人をまつる寺です。七福神巡りなら、近くの仙波河岸史跡公園にも寄り道できます。",
      "access": "川越駅東口から仙波町4丁目へ。寺の門を目的地にします。",
      "hours": null,
      "fee": null,
      "tip": "駅から七福神巡りを始めるときは、天然寺と周辺の公園を先に回り、喜多院方面へ北上する順にできます。"
    },
    "en": {
      "name": "Tennenji Temple",
      "description": "This temple enshrines Jurōjin on the Little Edo Seven Lucky Gods route. If walking the circuit, the nearby Senba River Landing Historic Park is an easy detour.",
      "access": "From Kawagoe Station’s east exit, head to Senbamachi 4-chome and use the temple gate as your destination.",
      "hours": null,
      "fee": null,
      "tip": "If starting the Seven Lucky Gods walk at the station, visit Tennenji and the nearby park first, then head north toward Kitain."
    },
    "enAddress": "Senbamachi 4-10-10"
  },
  {
    "slug": "tomyoji",
    "area": "old-town",
    "address": "志多町13-1",
    "source": "https://www.kawagoe-kankou.net/kankou/toumyouji/",
    "photo": "https://www.kawagoe-kankou.net/photo/toumyouji.jpg",
    "credit": "https://www.kawagoe-kankou.net/kankou/toumyouji/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "東明寺",
      "description": "河越夜戦を伝える石碑がある寺です。本丸御殿や中ノ門堀跡を巡る日に、城の周辺で起きた戦いを知る場所として組み込めます。",
      "access": "菓子屋横丁から北側の志多町へ。住宅街を通って寺の入口を探します。",
      "hours": null,
      "fee": null,
      "tip": "門前の案内や石碑を読んでから城跡へ向かうと、戦いの話と郭町の地形を一緒に考えられます。"
    },
    "en": {
      "name": "Tomyoji Temple",
      "description": "A stone marker at the temple commemorates the night battle of Kawagoe. Pair it with Honmaru Goten and the moat ruins to see how the story reaches beyond the castle grounds.",
      "access": "Walk north from the candy lane into Shitamachi and look for the temple entrance among the houses.",
      "hours": null,
      "fee": null,
      "tip": "Read the markers before continuing to the castle sites to connect the account of the battle with the terrain around Kuruwamachi."
    },
    "enAddress": "Shitamachi 13-1"
  },
  {
    "slug": "kosaiji-kitamachi",
    "area": "old-town",
    "address": "喜多町5-1",
    "source": "https://www.kawagoe-kankou.net/kankou/kousaiji/",
    "photo": "https://www.koedo.biz/imedia/20061611-10.jpg",
    "credit": "https://www.koedo.biz/kosaiji-kitamachi/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "広済寺",
      "description": "喜多町にある寺院です。蔵造りの通りから北へ歩くと、店が並ぶ観光の中心から住宅地の寺町へと風景が変わります。",
      "access": "同名の寺との混同を避けるため、喜多町5-1を行き先に指定します。",
      "hours": null,
      "fee": null,
      "tip": "短い立ち寄りなら、喜多町側の門前から寺号を確かめて東明寺方面へ進むと寺町の散策がつながります。"
    },
    "en": {
      "name": "Kosaiji Temple (Kitamachi)",
      "description": "This temple is in Kitamachi. Walk north from the warehouse streets and watch the shopfronts give way to residential lanes and temple gates.",
      "access": "Use the address in Kitamachi to distinguish it from temples with the same name.",
      "hours": null,
      "fee": null,
      "tip": "For a short stop, check the name at the Kitamachi gate, then continue toward Tomyoji to link the temples in one walk."
    },
    "enAddress": "Kitamachi 5-1"
  },
  {
    "slug": "yojuin",
    "area": "old-town",
    "address": "元町2-11-1",
    "source": "https://www.kawagoe-kankou.net/kankou/youjuin/",
    "photo": "https://www.kawagoe-kankou.net/photo/youjuin.jpg",
    "credit": "https://www.kawagoe-kankou.net/kankou/youjuin/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "養寿院",
      "description": "横丁のすぐそばに山門を構える曹洞宗の寺院です。買い物でにぎわう通りから離れ、門前で石柱や屋根の形を見てから散策へ戻れます。",
      "access": "菓子屋横丁から元町2丁目の山門へ。",
      "hours": null,
      "fee": null,
      "tip": "横丁から寺へ入ると雰囲気が変わります。寺の行事や法要がある日は静かに門前を通りましょう。"
    },
    "en": {
      "name": "Yojuin Temple",
      "description": "This Soto Zen temple stands beside the candy lane. Step away from the shops to look at the stone pillars and roof of the gate before returning to the market streets.",
      "access": "From the candy lane, look for the temple gate in Motomachi 2-chome.",
      "hours": null,
      "fee": null,
      "tip": "The mood changes as you leave the candy lane for the temple. Pass quietly when a service is under way."
    },
    "enAddress": "Motomachi 2-11-1"
  },
  {
    "slug": "gyodenji",
    "area": "old-town",
    "address": "末広町2-4-2",
    "source": "https://www.kawagoe-kankou.net/kankou/gyoudenji/",
    "photo": "https://www.koedo.biz/imedia/20072011-05.jpg",
    "credit": "https://www.koedo.biz/gyodenji/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "行傳寺",
      "description": "末広町の寺院で、元町から西に歩いた住宅地にあります。寺町をたどる散策では、入口の寺号と境内の静かな雰囲気がこの場所の目印になります。",
      "access": "元町から末広町2丁目へ。行傳寺・行伝寺のどちらの表記でも案内されます。",
      "hours": null,
      "fee": null,
      "tip": "元町からの往復より、末広町を通って本川越駅側へ抜ける散策に入れると同じ道を戻らずに済みます。"
    },
    "en": {
      "name": "Gyodenji Temple",
      "description": "This temple stands in the residential area west of Motomachi. On a walk through the temple district, look for the name at the gate as the streets become quieter.",
      "access": "Head west from Motomachi to Suehirocho 2-chome. The temple name also appears in simplified Japanese characters.",
      "hours": null,
      "fee": null,
      "tip": "For a one-way walk, continue through Suehirocho toward Hon-Kawagoe Station after visiting."
    },
    "enAddress": "Suehirocho 2-4-2"
  },
  {
    "slug": "kenryuji",
    "area": "old-town",
    "address": "元町2-9-11",
    "source": "https://www.kawagoe-kankou.net/kankou/kenryuji/",
    "photo": "https://www.kawagoe-kankou.net/photo/kenryuji.jpg",
    "credit": "https://www.kawagoe-kankou.net/kankou/kenryuji/",
    "operator": "self",
    "listingId": null,
    "ja": {
      "name": "見立寺",
      "description": "元町にある寺院です。菓子屋横丁から短い寄り道で、門と塀が続く寺町の風景を見られます。",
      "access": "元町2-9-11の門を目指し、周辺では住宅の出入口を空けて歩きます。",
      "hours": null,
      "fee": null,
      "tip": "門前から見学する場合は住宅の入口を空け、参拝の案内があるときは現地の掲示に沿って進みます。"
    },
    "en": {
      "name": "Kenryuji Temple",
      "description": "This Motomachi temple is a short detour from the candy lane. Its gate and walls are part of the quieter temple streets behind the shops.",
      "access": "Use the gate at Motomachi 2-9-11 as your destination and keep residential entrances clear on the way.",
      "hours": null,
      "fee": null,
      "tip": "If viewing the gate from outside, keep residential entrances clear and follow any visitor instructions posted there."
    },
    "enAddress": "Motomachi 2-9-11"
  }
];

export const nearbyGuideHref = (slug: string, lang: Lang) =>
  withLang(`/nearby/${slug}/`, lang);

export function existingSpotGuideHref(id: string, lang: Lang) {
  const guide = nearbyGuides.find((spot) => spot.listingId === id);
  return guide && nearbyGuideHref(guide.slug, lang);
}
