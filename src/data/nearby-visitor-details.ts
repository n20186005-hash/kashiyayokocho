import type { Lang } from '@i18n/index';

type Localized = Record<Lang, string>;

const kinds = {
  street: { ja: '歴史街区・商店街', en: 'Historic shopping street' },
  exterior: { ja: '歴史建築・外観見学', en: 'Historic building, exterior viewing' },
  heritage: { ja: '文化財・歴史施設', en: 'Historic site or heritage facility' },
  museum: { ja: '博物館・美術館', en: 'Museum or art gallery' },
  temple: { ja: '寺院', en: 'Buddhist temple' },
  shrine: { ja: '神社', en: 'Shinto shrine' },
  park: { ja: '水辺・史跡公園', en: 'Waterfront or historic park' },
  shops: { ja: '歴史建築を活用した商業施設', en: 'Visitor complex in historic buildings' },
};

type Kind = keyof typeof kinds;

const planning: Record<Kind, Localized> = {
  street: { ja: '店が開く前は建物の正面を眺めやすく、買い物を重ねるなら営業時間に合わせて通りを歩きます。', en: 'Walk before shops open for a quieter look at the façades, or time your visit around shop hours if you want to browse.' },
  exterior: { ja: '建物の正面を眺める短い立ち寄りとして、近くの通りや見学施設と組み合わせます。', en: 'Allow a short stop for the exterior and pair it with a nearby street walk or indoor attraction.' },
  heritage: { ja: '現地の案内図から見学を始めると、建物や遺構を周囲の町並みと結び付けて見られます。', en: 'Start at the interpretation panel or site map to put the building or ruins in context with the surrounding town.' },
  museum: { ja: '入館の締切に間に合うように展示を先に見て、屋外での散策や写真はその後に回します。', en: 'See the exhibits before last admission, then leave the street walk and exterior photos for afterwards.' },
  temple: { ja: '門前から本堂へ進み、拝観区画に入る場合は参拝と見学にそれぞれ時間を取ります。', en: 'Start at the gate and walk towards the main hall. Allow separate time for worship and any ticketed areas you plan to see.' },
  shrine: { ja: '鳥居と参道を通って先に参拝し、境内を見たり撮影したりする時間をあとに取ります。', en: 'Approach through the torii and visit the worship hall first, then leave time to explore or photograph the grounds.' },
  park: { ja: '明るいうちに入口へ着き、道の状態に合わせて短い往復か園内の周回を選びます。', en: 'Arrive in daylight and choose either a short out-and-back walk or a loop depending on path conditions.' },
  shops: { ja: '館内案内で見たい部屋や利用したい店舗を先に選び、合わせて建物の外観も見て回ります。', en: 'Use the floor guide to choose which rooms or shops to visit, then leave time to see the building from outside.' },
};

const kindsBySlug: Readonly<Record<string, Kind>> = {
  'toki-no-kane': 'exterior', ichibangai: 'street', 'festival-museum': 'museum', 'hikawa-shrine': 'shrine',
  'taisho-roman-yume-dori': 'street', kitain: 'temple', 'yamazaki-villa': 'heritage', 'koedo-kurari': 'shops',
  renkeiji: 'temple', 'kumano-shrine': 'shrine', 'honmaru-goten': 'heritage', 'city-museum': 'museum',
  'city-art-museum': 'museum', 'miyoshino-shrine': 'shrine', 'nakanomon-moat': 'heritage', 'senba-toshogu': 'shrine',
  nakain: 'temple', 'naritasan-kawagoe': 'temple', hachimangu: 'shrine', isanuma: 'park',
  'kawagoe-residence-ruins': 'park', 'senba-river-landing-park': 'park', 'fujimi-turret-ruins': 'heritage',
  'senba-hie-shrine': 'shrine', 'osawa-house': 'exterior', 'resona-coedo-terrace': 'shops',
  'chamber-of-commerce': 'exterior', 'yaoko-art-museum': 'museum', 'yamazaki-art-museum': 'museum',
  'hattori-folk-museum': 'museum', 'former-yamakichi': 'exterior', tennenji: 'temple', tomyoji: 'temple',
  'kosaiji-kitamachi': 'temple', yojuin: 'temple', gyodenji: 'temple', kenryuji: 'temple',
};

const courtesy: Record<Kind, Localized> = {
  street: { ja: '軒先で立ち止まるときは店の入口を空け、反対側へ移るときは横断歩道を利用します。', en: 'Keep shop entrances clear when stopping to look, and use a crossing to reach the other side of the street.' },
  exterior: { ja: '歩道の端から見学し、建物の入口や車の通り道を空けます。', en: 'View the building from the sidewalk and keep entrances and vehicle access clear.' },
  heritage: { ja: '見学通路から建物や遺構を眺め、柵や閉鎖表示のある区画には立ち入りません。', en: 'View the building or ruins from the visitor route and stay outside fenced or closed sections.' },
  museum: { ja: '作品を近くで見る前に展示室の撮影表示を確認し、ほかの人が通れる幅を空けます。', en: 'Check each gallery’s photo signs and leave room for other visitors to pass while you look closely at the work.' },
  temple: { ja: '法要やお参りの動線を空け、堂内や墓地での撮影は寺の案内に沿って行います。', en: 'Give services and worshippers room, and follow the temple’s signs for photography in halls and burial areas.' },
  shrine: { ja: '参道は端を歩き、拝殿前では参拝の列を空けてから写真を撮ります。', en: 'Keep to the edge of the approach and step clear of the worship line before taking photos.' },
  park: { ja: '水辺や斜面には下りず、遊歩道から観察します。足元が濡れている日は木道や土の道をゆっくり進みます。', en: 'Observe the water or slopes from the paths. Take your time on wet boards and unpaved sections.' },
  shops: { ja: '食事や買い物の列を横切らず、通路から蔵や旧店舗の造りを眺めます。', en: 'Look at the historic rooms from the circulation areas and keep the dining and shop queues clear.' },
};

type FacilityDetails = { source: string; hours?: Localized; fee?: Localized; transit?: Localized };
const dayMuseum = { ja: '9:00～17:00（最終入館16:30）', en: '09:00–17:00, last admission 16:30' };
const cityTransit = { ja: '小江戸巡回バス「博物館・美術館前」で降り、本丸御殿向かいの施設案内を目印に進みます。', en: 'Take the Co-Edo Loop Bus to the museum and art museum stop. Follow the facility signs opposite Honmaru Goten.' };
const facilityDetails: Readonly<Partial<Record<string, FacilityDetails>>> = {
  'city-museum': {
    source: 'https://www.city.kawagoe.saitama.jp/museum/1013701/1013703.html', hours: dayMuseum, transit: cityTransit,
    fee: { ja: '一般200円、高校生・大学生100円、中学生以下無料。', en: 'Adults ¥200, high school and university students ¥100, junior high school age and younger free.' },
  },
  'city-art-museum': {
    source: 'https://www.city.kawagoe.saitama.jp/artmuseum/a-info/1013686.html', hours: dayMuseum, transit: cityTransit,
    fee: { ja: '常設展は一般200円、高校生・大学生100円、中学生以下無料。特別展は展覧会ごとに設定。', en: 'Permanent collection: adults ¥200, high school and university students ¥100, junior high school age and younger free. Special exhibition prices are set separately.' },
  },
  'yaoko-art-museum': {
    source: 'https://www.yaoko-net.com/museum/info/',
    hours: { ja: '10:00～17:00（最終入館16:30）。月曜休館（祝日の場合は翌平日）。', en: '10:00–17:00, last admission 16:30. Closed Mondays, or the following weekday when Monday is a public holiday.' },
    fee: { ja: '大人300円、高校生・大学生200円、中学生以下無料。', en: 'Adults ¥300, high school and university students ¥200, junior high school age and younger free.' },
    transit: { ja: '川越駅東口7番または本川越駅5番のりばから、川越氷川神社を経由する東武バスを利用します。', en: 'Use Tobu bus routes via Kawagoe Hikawa Shrine from stop 7 at Kawagoe Station’s east exit or stop 5 at Hon-Kawagoe Station.' },
  },
  'yamazaki-art-museum': {
    source: 'https://www.koedo-kameya.com/sp.html',
    hours: { ja: '9:30～17:00（最終入館16:30）。月・木曜休館（祝日は開館）。', en: '09:30–17:00, last admission 16:30. Closed Mondays and Thursdays, except public holidays.' },
    fee: { ja: '一般500円、高校生・大学生350円、小学生・中学生200円。', en: 'Adults ¥500, high school and university students ¥350, elementary and junior high school students ¥200.' },
    transit: { ja: '川越駅から市内バスで「仲町」下車。龜屋本店の一角に入口があります。', en: 'Take a city bus from Kawagoe Station to Nakacho. The entrance is by the main Kameya shop.' },
  },
  'hattori-folk-museum': {
    source: 'https://koedo.or.jp/spot_197/',
    hours: { ja: '11:00～17:00（不定休）。', en: '11:00–17:00, with irregular closing days.' },
    fee: { ja: '入館無料。', en: 'Free admission.' },
  },
  'kawagoe-residence-ruins': {
    source: 'https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1004081.html',
    fee: { ja: '入園無料。', en: 'Free admission.' },
    transit: { ja: '東武東上線の霞ヶ関駅から上戸方面へ徒歩約15分。', en: 'About 15 minutes on foot toward Uwado from Kasumigaseki Station on the Tobu Tojo Line.' },
  },
  'resona-coedo-terrace': {
    source: 'https://www.saitamaresona.co.jp/labtama/koedo-terrace/',
    hours: { ja: '旧金庫室のResonaギャラリーは10:00～17:00。飲食店は店舗別。', en: 'The Resona Gallery in the former vault is open 10:00–17:00. Restaurants keep their own hours.' },
  },
  'koedo-kurari': {
    source: 'https://www.machikawa.co.jp/souvenir/',
    hours: { ja: 'おみやげ処の明治蔵は10:00～18:00。飲食店や他の蔵は各施設の営業案内へ。', en: 'The Meiji souvenir warehouse is open 10:00–18:00. Check individual listings for restaurants and the other warehouses.' },
    fee: { ja: '蔵の見学は無料。食事・試飲・買い物は実費。', en: 'Free to explore the warehouses. Pay separately for meals, tastings and purchases.' },
  },
  'senba-toshogu': {
    source: 'https://rurubu.jp/andmore/spot/80008542',
    hours: { ja: '社殿の公開は日曜・祝日。', en: 'The shrine buildings are open to visitors on Sundays and public holidays.' },
    fee: { ja: '拝観無料。', en: 'Free admission.' },
  },
  'kumano-shrine': {
    source: 'https://www.kawagoekumano.jp/',
    hours: { ja: '御朱印の直書きは16:40まで。通常は17:00まで書き置きを授与。', en: 'Handwritten goshuin stamps are available until 16:40. Prewritten slips are usually available until 17:00.' },
  },
  'hikawa-shrine': {
    source: 'https://www.kawagoehikawa.jp/',
    transit: { ja: '川越駅または本川越駅から東武バス「川越氷川神社」下車。宮下町側の鳥居が目印です。', en: 'Take a Tobu bus from Kawagoe or Hon-Kawagoe Station to Kawagoe Hikawa Shrine. Look for the torii on the Miyashitamachi side.' },
  },
  'senba-river-landing-park': {
    source: 'https://www.city.kawagoe.saitama.jp/kurashi/sports/1003258/1003275/1003284.html',
    fee: { ja: '入園無料。', en: 'Free admission.' },
  },
};

const exteriorFee = { ja: '歩道からの外観見学は無料。', en: 'Free to view from the sidewalk.' };
const exteriorHours = { ja: '外観を撮るなら日中に。', en: 'Visit during daylight for exterior photos.' };
const streetHours = { ja: '通りの散策は日中がおすすめ。店舗の営業は店ごと。', en: 'Daylight is best for a street walk. Shops keep individual hours.' };

const museumPassFaq = {
  question: { ja: '近くの施設も見るなら共通券は使えますか？', en: 'Can I use a combined ticket for nearby attractions?' },
  answer: { ja: '市立博物館と市立美術館常設展の2館券に加え、本丸御殿を含む3館券と川越まつり会館まで含む4館券があります。', en: 'Options include a two-site ticket for the city museum and the city art museum’s permanent collection, a three-site ticket adding Honmaru Goten, and a four-site ticket that also covers the Festival Museum.' },
};
const extraQuestions: Readonly<Partial<Record<string, { question: Localized; answer: Localized }>>> = {
  'city-museum': museumPassFaq,
  'city-art-museum': museumPassFaq,
  'honmaru-goten': museumPassFaq,
  'festival-museum': museumPassFaq,
  'yaoko-art-museum': {
    question: { ja: 'バスで来るときはどこで降りますか？', en: 'Where should I get off the bus?' },
    answer: { ja: '「川越氷川神社」で下車し、地図で氷川町側の美術館入口を確認します。', en: 'Get off at Kawagoe Hikawa Shrine and use the map to find the museum entrance on the Hikawacho side.' },
  },
  'hattori-folk-museum': {
    question: { ja: '季節によって展示は変わりますか？', en: 'Do the displays change by season?' },
    answer: { ja: 'ひな人形は3月、五月人形は5月の見どころです。ほかの季節は商いと暮らしの資料に目を向けてみましょう。', en: 'Look for the Hina dolls in March and May festival dolls in May. In other seasons, focus on the artifacts of trade and everyday life.' },
  },
};

export function visitorDetails(slug: string, lang: Lang) {
  const kind = kindsBySlug[slug];
  if (!kind) throw new Error(`Missing visitor category for ${slug}`);
  const details = facilityDetails[slug];
  const hours = details?.hours ?? (kind === 'exterior' ? exteriorHours : kind === 'street' ? streetHours : undefined);
  const fee = details?.fee ?? (kind === 'exterior' ? exteriorFee : undefined);
  const faq = extraQuestions[slug];
  return {
    category: kinds[kind][lang],
    planning: planning[kind][lang],
    courtesy: courtesy[kind][lang],
    hours: hours?.[lang],
    fee: fee?.[lang],
    transit: details?.transit?.[lang],
    source: details?.source,
    extraFaq: faq && { question: faq.question[lang], answer: faq.answer[lang] },
  };
}

export const stayByArea = {
  'old-town': { ja: '一番街を朝に歩くなら元町・幸町周辺。荷物を預けて鉄道も使うなら本川越駅周辺を拠点にすると動きやすくなります。', en: 'Stay near Motomachi or Saiwaicho for an early walk on Ichibangai, or near Hon-Kawagoe Station for luggage and rail connections.' },
  castle: { ja: '本川越駅周辺を拠点に、午前に城跡や博物館、午後に氷川神社へ。川越駅周辺に泊まる場合は路線バスを組み合わせます。', en: 'Base yourself near Hon-Kawagoe Station for a morning at the castle or museums and an afternoon near Hikawa Shrine. Use local buses if staying near Kawagoe Station.' },
  temples: { ja: '川越駅東口か本川越駅周辺に泊まると、寺社巡りを駅との往復に組み込みやすくなります。', en: 'Stay near Kawagoe Station’s east exit or Hon-Kawagoe Station to include the temple district in a walk to or from your accommodation.' },
  outskirts: { ja: '川越駅周辺を主な宿泊拠点にして、郊外への出発と帰りの移動を宿に戻る時間まで含めて計画します。', en: 'Use Kawagoe Station as an overnight base and allow time for the return trip from the outskirts when planning the day.' },
};
