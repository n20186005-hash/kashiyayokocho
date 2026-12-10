import type { Lang } from '@i18n/index';

interface VisitNotes {
  history: string;
  features: string;
  route: string;
  faq: { question: string; answer: string };
}

export const nearbyHistorySources: Readonly<Partial<Record<string, string>>> = {
  kitain: 'https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1003798/1003884/1003885/1003895.html',
  'kosaiji-kitamachi': 'https://www.city.kawagoe.saitama.jp/kurashi/bunka/1003787/1003798/1003884/1003925/1004016.html',
  yojuin: 'https://www.city.kawagoe.saitama.jp/shisei/toshikei/1010554/1010635/1010678/1010684/1010686.html',
  gyodenji: 'https://www.city.kawagoe.saitama.jp/shisei/toshikei/1010554/1010635/1010678/1010684/1010686.html',
  kenryuji: 'https://kawagoeshi-1034443.ndljp.grikk.co.jp/26/02-kawagoetichi/',
};

export const nearbyVisitNotes: Readonly<Record<string, Record<Lang, VisitNotes>>> = {
  "toki-no-kane": {
    "ja": {
      "history": "江戸時代から城下の時刻を知らせた鐘楼です。1893年の川越大火の翌年に再建され、町の復興を今に伝えます。",
      "features": "上層の鐘と、それを支える木の柱を順に見上げると、約16メートルの塔の構造が分かります。",
      "route": "一番街から鐘の小路へ入り、東側の路地へ抜けて角度を変えます。",
      "faq": {
        "question": "鐘が鳴るまでどこで待てますか？",
        "answer": "通りで鐘楼が見える位置を選び、店舗の入口や車の通り道を空けてください。"
      }
    },
    "en": {
      "history": "The town bell kept time for Kawagoe from the Edo period onward. The tower standing today was rebuilt the year after the 1893 fire.",
      "features": "Look from the bell chamber down to the timber posts that support the roughly 16-metre tower.",
      "route": "Turn off Ichibangai into the bell-tower lane, then continue to the east side for a second angle.",
      "faq": {
        "question": "Where should I wait for the chime?",
        "answer": "Choose a point on the street with a view of the tower and keep entrances and traffic lanes clear."
      }
    }
  },
  "ichibangai": {
    "ja": {
      "history": "大火のあとに増えた耐火性の高い商家が、川越の商いの通りを形づくっています。",
      "features": "店ごとに異なる軒の出と、屋根の鬼瓦を見比べます。",
      "route": "札の辻から南へ歩き、大沢家住宅の正面を見てから時の鐘の小路へ曲がります。",
      "faq": {
        "question": "お店に入らなくても町並みを楽しめますか？",
        "answer": "通りの歩道から蔵造りの壁や屋根を見比べられます。"
      }
    },
    "en": {
      "history": "Fire-resistant merchant houses became more common after the great fire and still define Kawagoe’s main trading street.",
      "features": "Compare how far the eaves project over each shop and how the ornamental roof tiles differ.",
      "route": "Walk south from Fuda-no-Tsuji, pause opposite the Osawa House and turn into the bell-tower lane.",
      "faq": {
        "question": "Can I see the townscape without entering shops?",
        "answer": "Yes. Compare the warehouse walls and roofs from the sidewalk."
      }
    }
  },
  "festival-museum": {
    "ja": {
      "history": "川越氷川神社の祭礼に由来する川越まつりを、祭りの日以外にも知ることができます。",
      "features": "山車の車輪の高さから人形の載る上部まで見上げ、狭い通りを進むときの大きさを想像してみましょう。",
      "route": "先に上映で祭りの動きを確認し、山車を見学したあと、一番街へ出て道幅を見比べます。",
      "faq": {
        "question": "雨の日にも山車を見られますか？",
        "answer": "山車は館内展示で見られます。上映も組み合わせると祭り当日の動きが分かります。"
      }
    },
    "en": {
      "history": "The museum explains the Kawagoe Festival, which grew out of a shrine procession, even when the festival itself is over.",
      "features": "Follow the float from its wheels up to the figure at the top and picture how much of a narrow street it occupies.",
      "route": "Start with the film, look at the floats, then go out to Ichibangai to compare their size with the street.",
      "faq": {
        "question": "Can I see the floats on a rainy day?",
        "answer": "The floats are displayed indoors. Adding the film shows how they move during the festival."
      }
    }
  },
  "hikawa-shrine": {
    "ja": {
      "history": "川越城の北側に位置し、城下の総鎮守として信仰を集めてきた神社です。",
      "features": "鳥居と参道の軸をたどったあと、本殿の彫刻は公開されている位置から眺めます。",
      "route": "宮下町の鳥居から参拝し、境内を出て新河岸川の橋へ進むと、対岸の美術館にも寄れます。",
      "faq": {
        "question": "川越まつり会館と合わせると何が分かりますか？",
        "answer": "神社では祭礼の背景を、会館では山車のつくりと通りを進む様子を見られます。"
      }
    },
    "en": {
      "history": "Standing north of the castle site, the shrine served as the guardian of the castle town.",
      "features": "Follow the axis from the torii up the approach, then look for the sanctuary carvings from the areas open to visitors.",
      "route": "Enter from Miyashitamachi, then walk to the Shingashi River bridge for the art museum across the water.",
      "faq": {
        "question": "What do I gain by visiting the Festival Museum too?",
        "answer": "The shrine gives context for the festival, while the museum shows the floats up close and depicts them moving through the streets."
      }
    }
  },
  "taisho-roman-yume-dori": {
    "ja": {
      "history": "蔵造りが並ぶ一番街の南にあり、時代ごとに増えた店舗建築を一つの散歩で見比べられます。",
      "features": "石畳と洋風の窓、低い軒の町家を順に見ます。同じ道でも建物の幅や高さは一様ではありません。",
      "route": "仲町側から通りへ入り、熊野神社の参道を見て、連雀町側の蓮馨寺まで歩きます。",
      "faq": {
        "question": "一番街から歩いて回れますか？",
        "answer": "仲町側から南へ続けて歩けます。熊野神社の参道も途中で見られます。"
      }
    },
    "en": {
      "history": "Just south of the warehouse quarter, this commercial street puts several generations of shop architecture within one walk.",
      "features": "Look for the paving, Western-style windows and low townhouse eaves. The widths and heights vary noticeably along the same street.",
      "route": "Enter from Nakacho, look down the Kumano Shrine approach and continue through Renjakucho to Renkeiji.",
      "faq": {
        "question": "Can I continue here on foot from Ichibangai?",
        "answer": "Yes. Continue south from Nakacho and look for the approach to Kumano Shrine along the way."
      }
    }
  },
  "kitain": {
    "ja": {
      "history": "寺伝では830年に始まり、後に天海が住職を務めて徳川家との結び付きが深まりました。",
      "features": "屋外では多宝塔の上下の輪郭に注目し、有料区画では建物の室内と石造の羅漢像を見比べます。",
      "route": "山門から多宝塔と有料区画へ進み、次に南側の仙波東照宮、時間があれば中院へ歩きます。",
      "faq": {
        "question": "境内散策と有料拝観はどう分ければよいですか？",
        "answer": "先に屋外の多宝塔を見て、建物の室内や五百羅漢も見る場合は有料拝観を組み込みます。"
      }
    },
    "en": {
      "history": "Temple tradition traces Kitain to 830. Its association with the Tokugawa grew stronger when Tenkai became head priest.",
      "features": "Outside, look at the pagoda’s two contrasting storeys. In the ticketed area, compare the palace interiors with the carved stone arhats.",
      "route": "From the main gate, visit the pagoda and the ticketed area, then continue south to Senba Toshogu and, if time allows, Nakain.",
      "faq": {
        "question": "How should I divide my time between the grounds and ticketed areas?",
        "answer": "See the pagoda outdoors first, then add a ticketed visit for the interiors and stone arhats."
      }
    }
  },
  "yamazaki-villa": {
    "ja": {
      "history": "老舗菓子商の別邸として1925年に建てられた住宅です。主屋と庭を歩くと、大正期の接客と暮らしの両方が見えてきます。",
      "features": "洋館から和館へ視線を移し、庭側から茶室・主屋の位置を確かめます。",
      "route": "松江町の入口から主屋へ入り、庭に回って建物の背面を見てから仲町へ戻ります。",
      "faq": {
        "question": "庭と主屋はどちらから見るとよいですか？",
        "answer": "玄関から和洋の室内を見たあと庭へ回ると、窓から見えた景色の位置関係が分かります。"
      }
    },
    "en": {
      "history": "Built in 1925 as the retreat of a confectionery merchant, the villa offers a glimpse of both hospitality and domestic life in the Taisho era.",
      "features": "Look from the Western wing to the Japanese wing, then locate the tea room and main house from the garden.",
      "route": "Enter from Matsuecho, tour the main house, then see the garden side before returning toward Nakacho.",
      "faq": {
        "question": "Should I start with the house or garden?",
        "answer": "Start with the interiors, then use the garden to place the views you saw through the windows."
      }
    }
  },
  "koedo-kurari": {
    "ja": {
      "history": "旧鏡山酒造の酒蔵が、川越の商品と食文化に触れる施設として使われています。",
      "features": "蔵がいくつも並ぶ配置と、売り場のある大きな室内に注目。入口の表示で目当ての蔵を選びます。",
      "route": "本川越駅側から敷地に入り、蔵を順に回って連雀町方面へ歩きます。",
      "faq": {
        "question": "食事と買い物は同じ蔵でできますか？",
        "answer": "用途の異なる蔵があるので、敷地の案内板で目的の売り場や飲食店を探してください。"
      }
    },
    "en": {
      "history": "The former Kagamiyama brewery now houses a complex devoted to Kawagoe products and food.",
      "features": "Notice the arrangement of separate brewery buildings and the scale of their interiors. Check the entrance signs for the room you want.",
      "route": "Enter from the Hon-Kawagoe Station side, visit the different storehouses and continue toward Renjakucho.",
      "faq": {
        "question": "Are the shops and restaurants in the same storehouse?",
        "answer": "The buildings have different uses. Check the site signs for the shop or dining space you need."
      }
    }
  },
  "renkeiji": {
    "ja": {
      "history": "川越の城下に根付いた浄土宗の寺院です。門前の商店街から入ると、道と境内の距離の近さに気づきます。",
      "features": "呑龍堂の正面だけでなく、脇から屋根の張り出しと参拝の空間を見てみましょう。",
      "route": "連雀町の門から呑龍堂へ進み、参拝後は大正浪漫夢通りへ向かいます。",
      "faq": {
        "question": "静かに境内を見たい場合は？",
        "answer": "呑龍デーには境内がにぎわいます。堂の外観をゆっくり見るなら通常の参拝日を選べます。"
      }
    },
    "en": {
      "history": "This Jodo school temple grew up alongside the castle town. From the shopping streets you can see how closely the grounds and the town fit together.",
      "features": "Look at the front of Donryudo and then from the side, where the projecting roof and space for worship are easier to read.",
      "route": "Enter from Renjakucho, approach Donryudo and continue to Taisho Roman Yume Dori after the visit.",
      "faq": {
        "question": "When should I visit for a quieter look around?",
        "answer": "Observances on Donryu Day draw more people. Choose an ordinary visiting day to spend longer looking at the hall."
      }
    }
  },
  "kumano-shrine": {
    "ja": {
      "history": "紀州の熊野信仰を川越に伝える神社で、現在も商店街の散策と合わせて参拝できます。",
      "features": "鳥居の先の短い参道と拝殿を見てから、足踏み道や銭洗弁財天へ。狭い場所では参拝列を先に通します。",
      "route": "連雀町の鳥居から入り、拝殿と境内の小社を巡ってから大正浪漫夢通りへ出ます。",
      "faq": {
        "question": "足踏み道を通らずに参拝できますか？",
        "answer": "足元が気になるときは、石を敷いた足踏み道を避けて通常の参道を進めます。"
      }
    },
    "en": {
      "history": "The shrine brings the Kumano tradition of Kishu into Kawagoe and remains an active place of worship in the shopping district.",
      "features": "See the short approach and worship hall before finding the foot path and the Benzaiten coin-washing area. Give worshippers room at pinch points.",
      "route": "Enter through the Renjakucho torii, see the worship hall and smaller shrines, then return to Taisho Roman Yume Dori.",
      "faq": {
        "question": "Can I visit without using the foot-massage path?",
        "answer": "Yes. Take the ordinary approach if you prefer to avoid the uneven stones on the foot path."
      }
    }
  },
  "honmaru-goten": {
    "ja": {
      "history": "1848年に建てられた本丸御殿の一部が、川越藩の政務の場を伝えています。",
      "features": "玄関の大きな破風と、畳の部屋が廊下でつながる構成に注目。家老詰所まで見ると用途の違いが分かります。",
      "route": "先に中ノ門堀跡で防御の地形を見て、本丸御殿に入り、道の向かいの市立博物館へ進みます。",
      "faq": {
        "question": "城を短時間で見学するならどこから？",
        "answer": "まず玄関の破風を見て、館内では廊下から畳の部屋がどうつながるかに注目してください。"
      }
    },
    "en": {
      "history": "The surviving part of the palace, built in 1848, tells the story of government in the Kawagoe domain.",
      "features": "Notice the large entrance gable and how the corridors connect the tatami rooms. Visit the retainers’ quarters to see the difference in function.",
      "route": "Begin with the defensive landscape at the Naka-no-mon Moat, visit the palace, then cross to the city museum.",
      "faq": {
        "question": "What should I see on a short castle visit?",
        "answer": "Look at the entrance gable first. Inside, see how the corridors connect the tatami rooms."
      }
    }
  },
  "city-museum": {
    "ja": {
      "history": "城下町、町の商業、蔵造りの成り立ちを同じ館内でたどれます。",
      "features": "蔵造りに使われた材料と組み立て方を展示で確認し、一番街の実物に照らし合わせます。",
      "route": "本丸御殿から道路を渡り、模型と蔵造りの展示を見たあと、隣の市立美術館に回れます。",
      "faq": {
        "question": "蔵造りの通りへ行く前に見るとよい展示は？",
        "answer": "建築の材料や造りが分かる展示を見ると、一番街でどこに注目すればよいかつかめます。"
      }
    },
    "en": {
      "history": "The exhibits bring together the castle town, merchant life and the development of Kawagoe’s warehouse buildings.",
      "features": "Look at the materials and building methods in the display and compare them with the storehouses on Ichibangai.",
      "route": "Cross from Honmaru Goten, see the town models and warehouse exhibits, then head next door to the art museum.",
      "faq": {
        "question": "Which exhibit prepares me for a walk along Ichibangai?",
        "answer": "Start with the displays on warehouse materials and construction so you know what to look for on the street."
      }
    }
  },
  "city-art-museum": {
    "ja": {
      "history": "市制施行80周年にあたる2002年に開館し、川越ゆかりの美術を紹介してきました。",
      "features": "ガラス面のある入口を目印にして、隣の博物館との外観の違いを見比べましょう。",
      "route": "本丸御殿向かいの敷地で美術館側の入口へ。展示観覧後は三芳野神社の参道へ足を延ばせます。",
      "faq": {
        "question": "市立博物館の入館口と同じですか？",
        "answer": "建物は隣接していますが入口は別です。市立美術館の表示を目印にしてください。"
      }
    },
    "en": {
      "history": "Opened in 2002 for the city’s 80th anniversary, the gallery presents art connected with Kawagoe.",
      "features": "Look for the glazed entrance and compare the art museum’s façade with the separate history museum next door.",
      "route": "Use the art museum entrance opposite the palace. After the exhibition, continue to the approach to Miyoshino Shrine.",
      "faq": {
        "question": "Is the entrance shared with the city museum?",
        "answer": "The buildings are adjacent and have separate entrances. Follow the city art museum signs."
      }
    }
  },
  "miyoshino-shrine": {
    "ja": {
      "history": "川越城内の鎮守だった神社です。「とおりゃんせ」の細道を連想させる参道と城跡を一緒に歩けます。",
      "features": "鳥居から正面の社殿へ視線を通すと、細道と朱塗りの建物の位置関係が分かります。",
      "route": "初雁公園側から参道に入り、社殿を見たあと、本丸御殿へ戻ります。",
      "faq": {
        "question": "細い参道はどこで見られますか？",
        "answer": "初雁公園側から鳥居と社殿を結ぶ方向を見通すと、参道の幅が分かります。"
      }
    },
    "en": {
      "history": "The shrine protected the castle grounds. Its narrow approach, associated with the song Tōryanse, can be visited on the same walk as the castle site.",
      "features": "Look through the torii toward the vermilion shrine to see how the narrow approach and the buildings line up.",
      "route": "Enter the approach from Hatsukari Park, see the shrine and return to Honmaru Goten.",
      "faq": {
        "question": "Where can I see the narrow approach?",
        "answer": "From Hatsukari Park, look past the torii toward the hall to see how narrow the approach is."
      }
    }
  },
  "nakanomon-moat": {
    "ja": {
      "history": "城の西側から本丸への進入を防ぐための堀で、城の防御を地形で理解できる史跡です。",
      "features": "見学広場の冠木門と土塀、その奥の掘り下げられた斜面を順に観察します。",
      "route": "市役所側から冠木門に入り、説明板と堀を見てから郭町を東へ歩きます。",
      "faq": {
        "question": "堀の中に下りて見学する必要はありますか？",
        "answer": "見学広場から斜面が見えます。柵の外から地形と土塀を観察してください。"
      }
    },
    "en": {
      "history": "The moat interrupted access to the inner enclosure from the west and gives a clear view of how the castle defenses used terrain.",
      "features": "Observe the roofless gate and earthen wall at the viewing area, then the sunken slopes behind them.",
      "route": "Approach the gate from City Hall, read the panel and see the moat, then walk east through Kuruwamachi.",
      "faq": {
        "question": "Do I need to go down into the moat?",
        "answer": "The slope is visible from the viewing area. Observe the ground and earthen wall from behind the boundary."
      }
    }
  },
  "senba-toshogu": {
    "ja": {
      "history": "家康の遺骸を日光へ運ぶ途中に喜多院で営まれた法要をきっかけに建てられました。",
      "features": "石段の下から門と高台の位置を確認。公開時は社殿の柱や装飾の細部を観察できます。",
      "route": "喜多院から南へ、東照宮の参道と石段へ進み、見学後は小仙波町の中院へ向かいます。",
      "faq": {
        "question": "門が閉まっている場合は何を見られますか？",
        "answer": "参道から石段と高台の配置を眺め、詳しく社殿を見るなら公開日に再訪できます。"
      }
    },
    "en": {
      "history": "The shrine grew out of a memorial service at Kitain while Tokugawa Ieyasu’s remains were being taken to Nikko.",
      "features": "From below the steps, look at the gate and its elevated setting. When the precinct is open, look for the details of the columns and decoration.",
      "route": "Go south from Kitain to the Toshogu approach and steps, then continue to Nakain in Kosenbamachi.",
      "faq": {
        "question": "What can I see when the gate is shut?",
        "answer": "View the steps and raised setting from the approach. Look for a public opening day for a closer view of the buildings."
      }
    }
  },
  "nakain": {
    "ja": {
      "history": "かつての星野山無量寿寺の系譜を引く寺院です。島崎藤村にゆかりのある茶室も移されています。",
      "features": "本堂前のしだれ桜と周囲の庭、石碑を別々に見ると、境内の奥行きが伝わります。",
      "route": "仙波東照宮から南へ、山門から本堂前へ。庭と石碑を見てから小仙波町の通りへ戻ります。",
      "faq": {
        "question": "桜の時期以外に見るものは？",
        "answer": "庭の小道に沿って木立と石碑を見て、茶室が移された背景を案内からたどれます。"
      }
    },
    "en": {
      "history": "Nakain traces its roots to the Hoshinozan Muryōjuji temple complex. The grounds also contain a relocated tea room associated with Shimazaki Toson.",
      "features": "Look separately at the weeping cherry, surrounding garden and stone monuments to appreciate the depth of the grounds.",
      "route": "Walk south from Senba Toshogu, enter Nakain’s gate and see the main hall, garden and monuments before returning to Kosenbamachi.",
      "faq": {
        "question": "What can I see outside cherry blossom season?",
        "answer": "Follow the garden paths to the trees and monuments, and read about the relocated tea room."
      }
    }
  },
  "naritasan-kawagoe": {
    "ja": {
      "history": "幕末に始まった成田山新勝寺の別院で、地元では「お不動様」と呼ばれます。",
      "features": "山門から本堂までの空間を見て、蚤の市の日にはその間に露店が並ぶ様子も楽しめます。",
      "route": "久保町の入口から本堂へ。喜多院は寺の南側なので、そのまま二つの寺を巡れます。",
      "faq": {
        "question": "蚤の市と参拝を同じ日にできますか？",
        "answer": "毎月28日の蚤の市の日にも、参拝者の通り道を確保して本堂と露店の両方を見られます。"
      }
    },
    "en": {
      "history": "Founded toward the end of the Edo era as a branch of Naritasan Shinshoji, it is known locally as Ofudo-sama.",
      "features": "Look at the space between the gate and hall. On flea market days that same space fills with stalls.",
      "route": "Enter from Kubomachi and visit the main hall. Continue south to Kitain to see both temples in one walk.",
      "faq": {
        "question": "Can I visit the hall on a flea market day?",
        "answer": "Yes. On the 28th, keep the approach clear as you visit the hall and explore the stalls."
      }
    }
  },
  "hachimangu": {
    "ja": {
      "history": "源頼信の必勝祈願が創建の由来として伝わる神社です。駅と旧市街の間に、参道の景観が残ります。",
      "features": "朱色の灯籠が並ぶ参道を抜け、イチョウと相撲稲荷が境内のどこにあるか見ておきます。",
      "route": "川越駅の東側から南通町の鳥居へ。参拝後はクレアモールを通って本川越方面へ向かえます。",
      "faq": {
        "question": "駅に戻る途中の立ち寄り先になりますか？",
        "answer": "南通町にあるので、旧市街からクレアモールを経て川越駅へ戻る散策に組み込めます。"
      }
    },
    "en": {
      "history": "The shrine’s founding tradition recalls Minamoto no Yorinobu’s prayer for victory. Its approach survives between the station district and old town.",
      "features": "Follow the red lanterns and locate the ginkgo and Sumo Inari within the grounds.",
      "route": "From Kawagoe Station head to the torii in Minamitorimachi, then take Crea Mall toward Hon-Kawagoe afterwards.",
      "faq": {
        "question": "Can I stop here on my way back to the station?",
        "answer": "Yes. Include it on a walk from the old town via Crea Mall toward Kawagoe Station."
      }
    }
  },
  "isanuma": {
    "ja": {
      "history": "川越の東部に残る沼で、水辺を一周する計画よりも、西岸で季節の景色をじっくり見る散策に向いています。",
      "features": "西岸の遊歩道から、桜並木と水面の間隔、ハスの広がりや鳥が集まる浅瀬を見比べます。",
      "route": "旧市街から西岸まで移動し、遊歩道で水面を見ながら進み、日没前に来た道を戻ります。",
      "faq": {
        "question": "初めてならどちらの岸を目指せばよいですか？",
        "answer": "遊歩道のある西岸を目的地にすると、水面を見ながら歩き始められます。"
      }
    },
    "en": {
      "history": "This lake on Kawagoe’s eastern side rewards a slow walk along the west bank to see seasonal changes in the water and vegetation.",
      "features": "From the west-bank path, compare the line of cherry trees with the open water and look for lotus beds and shallows used by birds.",
      "route": "Travel from the old town to the west bank, follow the path beside the water and return the same way before dark.",
      "faq": {
        "question": "Which bank should I choose for a first visit?",
        "answer": "Set the west bank as your destination and start walking from the lakeside path."
      }
    }
  },
  "kawagoe-residence-ruins": {
    "ja": {
      "history": "中世の武士、河越氏の居館があった国指定史跡です。後世の川越城とは時代も場所も異なります。",
      "features": "園内では案内図と地面の起伏を見比べ、居館跡の広さを歩いてつかみます。",
      "route": "霞ヶ関駅から上戸へ歩き、入口の案内板を起点に公開区域を巡り、同じ駅へ戻ります。",
      "faq": {
        "question": "川越城本丸御殿と同じ場所ですか？",
        "answer": "河越氏の居館跡は上戸にあり、本丸御殿は郭町です。霞ヶ関駅から上戸の史跡公園を目指してください。"
      }
    },
    "en": {
      "history": "This nationally designated site preserves the medieval Kawagoe clan’s residence, which predates the later castle and occupies a different site.",
      "features": "Compare the interpretation map with the ground contours and walk the site to get a sense of the estate’s size.",
      "route": "Walk from Kasumigaseki Station to Uwado, use the entrance map to explore the public area and return to the station.",
      "faq": {
        "question": "Is this the same place as Honmaru Goten?",
        "answer": "The clan residence is in Uwado, while the palace is in Kuruwamachi. Use Kasumigaseki Station for the Uwado site."
      }
    }
  },
  "senba-river-landing-park": {
    "ja": {
      "history": "仙波河岸は、新河岸川の舟運で川越と江戸を結んだ水辺の記憶を残しています。",
      "features": "木道と観察デッキから湿地と水路を眺め、交通の場だった水辺が公園になった経緯を案内板で確認します。",
      "route": "仙波町の入口から案内図を見て、木道と観察デッキへ。寺社巡りと組み合わせるなら天然寺の方向へ戻ります。",
      "faq": {
        "question": "雨上がりでも木道を歩けますか？",
        "answer": "開放されている範囲を歩けますが、濡れた木道は滑りやすいので歩幅を小さくしてください。"
      }
    },
    "en": {
      "history": "The former Senba landing recalls the freight boats that linked Kawagoe with Edo along the Shingashi River.",
      "features": "Look over the wetlands and waterways from the boardwalk and viewing deck. Use the interpretation signs to connect today’s park with its transport history.",
      "route": "Check the park map at the Senbamachi entrance, then walk to the boardwalk and viewing deck. Return toward Tennenji to add a temple stop.",
      "faq": {
        "question": "Can I walk the boardwalk after rain?",
        "answer": "Stay on the open route and take short steps, as wet decking can be slippery."
      }
    }
  },
  "fujimi-turret-ruins": {
    "ja": {
      "history": "天守を持たなかった川越城で、富士見櫓は物見を担いました。今は建物よりも高台そのものに注目する場所です。",
      "features": "住宅地側の平地と史跡の高さを見比べます。現地の通行表示に従い、見学できる範囲から地形を観察します。",
      "route": "本丸御殿から県立川越高校の南側を目指し、高台を見て郭町へ戻ります。",
      "faq": {
        "question": "櫓が現存していますか？",
        "answer": "現在見られるのは櫓の跡地です。周囲の低い道路との高低差が見どころです。"
      }
    },
    "en": {
      "history": "Fujimi served as a lookout for Kawagoe Castle, which had no keep. The rise itself is the main feature to look for today.",
      "features": "Compare the height of the site with the residential streets below. Follow posted access signs and observe the contours from the public route.",
      "route": "From Honmaru Goten, walk toward the south side of Kawagoe High School, see the rise and return through Kuruwamachi.",
      "faq": {
        "question": "Is the original turret still standing?",
        "answer": "The site survives as a rise. The difference in height between it and the surrounding streets is what to look for."
      }
    }
  },
  "senba-hie-shrine": {
    "ja": {
      "history": "喜多院近くの小さな社で、埼玉に残る古い神社建築の一つとして本殿が保護されています。",
      "features": "石鳥居と小さな境内を見たうえで、本殿は公開範囲から屋根の形を眺めます。",
      "route": "喜多院山門の近くから日枝神社へ寄り、石鳥居から参拝して元の道に戻ります。",
      "faq": {
        "question": "喜多院と入口は共通ですか？",
        "answer": "日枝神社には独立した石鳥居があります。喜多院山門の近くで神社の名を確認してください。"
      }
    },
    "en": {
      "history": "This small shrine beside Kitain preserves an old sanctuary recognized for its architectural significance.",
      "features": "Take in the stone torii and compact precinct, then look for the sanctuary’s roof from the public area.",
      "route": "Detour from Kitain’s main gate, enter Hie Shrine through its stone torii and return by the same lane.",
      "faq": {
        "question": "Does Hie Shrine share Kitain’s entrance?",
        "answer": "The shrine has its own stone torii. Check the shrine name near Kitain’s main gate."
      }
    }
  },
  "osawa-house": {
    "ja": {
      "history": "1792年の店蔵で、1893年の大火を免れたことから後の蔵造りを考える手がかりになります。",
      "features": "通りから見える壁と窓、軒の深さを観察。建物の横幅は一番街側から見ると分かりやすくなります。",
      "route": "札の辻から南へ歩き、正面を見たあと、隣の町家の外観にも目を向けます。",
      "faq": {
        "question": "大沢家住宅の外観はどこから見られますか？",
        "answer": "一番街の歩道から正面を見られます。入口をふさがずに窓と軒を見比べてください。"
      }
    },
    "en": {
      "history": "The 1792 merchant house survived the fire of 1893 and offers a reference point for the storehouses that followed.",
      "features": "Study the walls, windows and depth of the eaves from the street. Ichibangai gives the clearest sense of the building’s width.",
      "route": "Walk south from Fuda-no-Tsuji, pause opposite the house and compare the façades of the neighbouring merchant buildings.",
      "faq": {
        "question": "Where can I see the exterior of the Osawa House?",
        "answer": "Use the sidewalk on Ichibangai and leave the entrance clear while looking at the windows and eaves."
      }
    }
  },
  "resona-coedo-terrace": {
    "ja": {
      "history": "旧銀行の建物を活用した交流施設で、蔵造りの商家と銀行建築が同じ通りに残る川越らしい一角です。",
      "features": "交差点側から塔と窓の配置を確認し、正面では背の高い外壁と隣の蔵の高さを見比べます。",
      "route": "一番街の時の鐘入口から旧銀行の角へ。外観を見てから店やテラスに立ち寄ります。",
      "faq": {
        "question": "銀行だった頃の面影はどこにありますか？",
        "answer": "建物の角の塔と外壁を通りから見上げると、周囲の商家との違いが分かります。"
      }
    },
    "en": {
      "history": "Reused as a visitor and community complex, the former bank illustrates how bank architecture and merchant storehouses coexist on this street.",
      "features": "Look at the tower and window arrangement from the corner, then compare the façade’s height with the storehouses next door.",
      "route": "Walk from the bell-tower turnoff to the bank corner, see the exterior, then stop at a shop or terrace.",
      "faq": {
        "question": "Where can I see signs of the old bank?",
        "answer": "Look up at the corner tower and façade from the street and compare them with surrounding merchant buildings."
      }
    }
  },
  "chamber-of-commerce": {
    "ja": {
      "history": "旧武州銀行の建物を商工会議所が使っています。商業の町に銀行が進出した時代の面影が残ります。",
      "features": "正面の柱と三角形の破風を組み合わせた構成を、歩道の正面と斜めの両方から見比べます。",
      "route": "仲町交差点で列柱の面を見たあと、大正浪漫夢通りへ進んで異なる洋風建築を探します。",
      "faq": {
        "question": "建物を見るために中へ入る必要はありますか？",
        "answer": "列柱や破風は歩道から見えます。外観を眺める立ち寄り先として計画できます。"
      }
    },
    "en": {
      "history": "The Chamber of Commerce occupies a former Bushu Bank building, a reminder of when modern banks arrived in the merchant district.",
      "features": "Compare the arrangement of the columns and triangular pediment from straight ahead and at an angle, staying on the sidewalk.",
      "route": "See the columned front at Nakacho junction, then continue to Taisho Roman Yume Dori to look for other Western-style shop buildings.",
      "faq": {
        "question": "Do I need to enter the building to see its architecture?",
        "answer": "The columns and pediment are visible from the sidewalk, so plan this as an exterior stop."
      }
    }
  },
  "yaoko-art-museum": {
    "ja": {
      "history": "ヤオコーが運営し、三栖右嗣の作品を中心に紹介する美術館です。市立美術館とは別施設です。",
      "features": "川側から建物と敷地の関係を眺め、入館後は展示室ごとに作品の距離や光の当たり方を観察します。",
      "route": "氷川神社から橋を渡って氷川町側の入口へ。鑑賞後は同じ橋で旧市街へ戻れます。",
      "faq": {
        "question": "川越市立美術館と同じ場所ですか？",
        "answer": "ヤオコー川越美術館は氷川町です。氷川神社から新河岸川を渡る経路を使えます。"
      }
    },
    "en": {
      "history": "Operated by Yaoko, this gallery focuses on Misu Yūji and has its own site apart from the municipal art museum.",
      "features": "See how the building sits near the river, then notice the viewing distances and lighting inside the galleries.",
      "route": "Cross the river from Hikawa Shrine to the Hikawacho entrance and use the same bridge to return to the old town.",
      "faq": {
        "question": "Is this the same place as the Kawagoe City Art Museum?",
        "answer": "The Yaoko museum is in Hikawacho. From Hikawa Shrine, cross the Shingashi River to reach it."
      }
    }
  },
  "yamazaki-art-museum": {
    "ja": {
      "history": "川越ゆかりの日本画家、橋本雅邦の作品を収蔵する美術館で、老舗菓子店の一角に設けられました。",
      "features": "通りでは蔵造りの店構えを、展示室では作品の筆づかいや余白をゆっくり見ます。",
      "route": "仲町の龜屋本店を目印に入口を探し、鑑賞後は一番街へ。旧山崎家別邸へは松江町方面へ歩きます。",
      "faq": {
        "question": "旧山崎家別邸と入口は同じですか？",
        "answer": "美術館は仲町の龜屋本店の一角です。別邸を訪れる場合は松江町へ向かいます。"
      }
    },
    "en": {
      "history": "Set into the premises of a longtime confectioner, the gallery holds works by Hashimoto Gahō, a Japanese painter with ties to Kawagoe.",
      "features": "Observe the storehouse frontage outside, then take time with the brushwork and open space in the paintings.",
      "route": "Find the entrance by Kameya in Nakacho. Continue to Ichibangai after the gallery, or head toward Matsuecho for the former Yamazaki villa.",
      "faq": {
        "question": "Does it share an entrance with the former Yamazaki villa?",
        "answer": "The museum is by the main Kameya shop in Nakacho. The former villa has its own site in Matsuecho."
      }
    }
  },
  "hattori-folk-museum": {
    "ja": {
      "history": "大火後に建てられた服部家の旧店舗を利用し、川越の商いや暮らしの道具を紹介しています。",
      "features": "表の塗り込めた壁と側面の造りの違いに注目すると、通り側の防火を意識した工夫が分かります。",
      "route": "一番街を幸町まで歩き、服部家の建物と入口表示を確認。公開日には室内も見学します。",
      "faq": {
        "question": "閉館日に一番街から何を見られますか？",
        "answer": "服部家の通りに面した塗り込めの壁や軒は歩道から眺められます。"
      }
    },
    "en": {
      "history": "The former Hattori shop was built after the great fire. Its museum shows objects from daily life and commerce in Kawagoe.",
      "features": "Compare the plastered front with the side wall to see how the design concentrated fire protection along the street.",
      "route": "Walk along Ichibangai to Saiwaicho, look for the Hattori building and check the entrance notice. Go inside when the museum is open.",
      "faq": {
        "question": "What is visible on a closed day?",
        "answer": "You can look at the plastered street façade and eaves of the Hattori house from the sidewalk."
      }
    }
  },
  "former-yamakichi": {
    "ja": {
      "history": "川越初期の百貨店の建物で、現存する洋風店舗は保岡勝也の設計で1936年に建てられました。",
      "features": "角を回り込む窓の列を見て、別の歩道からは建物の上部と通りとの関係を観察します。",
      "route": "仲町で外観を見て、列柱のある商工会議所から大正浪漫夢通りへ。歩道を使って建物を見比べます。",
      "faq": {
        "question": "外観全体を見やすい場所は？",
        "answer": "交差点の反対側の歩道から見ると、建物の角と両側の窓が一度に見えます。"
      }
    },
    "en": {
      "history": "An early Kawagoe department store stood here. The surviving Western-style shop building was designed by Katsuya Yasuoka and completed in 1936.",
      "features": "Follow the row of windows around the corner, then view the upper façade in relation to the street from the other sidewalk.",
      "route": "View the exterior at Nakacho, then pass the columned Chamber of Commerce on the way to Taisho Roman Yume Dori. Compare the buildings from the sidewalks.",
      "faq": {
        "question": "Where can I see the full façade?",
        "answer": "Use the opposite sidewalk at the corner to see the windows on both sides at once."
      }
    }
  },
  "tennenji": {
    "ja": {
      "history": "小江戸川越七福神の寿老人をまつる寺です。寺院を結ぶ巡礼の一地点として川越駅東側の散策に組み込めます。",
      "features": "門から入ったら参拝の動線と堂の位置を確かめ、案内表示に沿って寿老人の場所へ進みます。",
      "route": "仙波町の門から参拝し、時間があれば近くの仙波河岸史跡公園へ向かいます。",
      "faq": {
        "question": "七福神のどの神様をまつっていますか？",
        "answer": "寿老人をまつっています。境内の案内を見て、参拝する場所を確認できます。"
      }
    },
    "en": {
      "history": "Tennenji enshrines Jurōjin on the Little Edo Seven Lucky Gods pilgrimage. It makes a stop on a walk east of Kawagoe Station.",
      "features": "From the gate, note the layout of the approach and hall, then follow the signs for Jurōjin.",
      "route": "Visit from the Senbamachi gate, then continue to the nearby Senba River Landing Historic Park if time allows.",
      "faq": {
        "question": "Which of the Seven Lucky Gods is enshrined here?",
        "answer": "Tennenji enshrines Jurōjin. Use the signs in the precinct to find the worship area."
      }
    }
  },
  "tomyoji": {
    "ja": {
      "history": "河越夜戦にゆかりのある場所として、境内に戦いを伝える石碑があります。",
      "features": "堂だけでなく石碑の位置と記述を確認し、寺の外に広がる住宅地とあわせて見てみましょう。",
      "route": "菓子屋横丁から志多町へ北上し、門から石碑へ。城跡も訪れるなら郭町方面へ続けます。",
      "faq": {
        "question": "河越夜戦について現地で何を読めますか？",
        "answer": "境内の戦いを伝える石碑を見てから郭町の城跡へ進むと、二つの場所の関係がつかみやすくなります。"
      }
    },
    "en": {
      "history": "A stone marker here records the night battle of Kawagoe and the temple’s association with it.",
      "features": "Read the marker as well as looking at the hall, then notice how the precinct meets the surrounding residential lanes.",
      "route": "Walk north from the candy lane to Shitamachi and find the marker from the gate. Continue toward Kuruwamachi if visiting the castle sites.",
      "faq": {
        "question": "What can I read about the night battle on site?",
        "answer": "Look for the stone marker in the precinct, then visit the castle sites in Kuruwamachi to put it in context."
      }
    }
  },
  "kosaiji-kitamachi": {
    "ja": {
      "history": "1548年創建とされ、境内の金毘羅堂は川越市指定の文化財です。",
      "features": "金毘羅堂では本殿と後から加わった礼拝の空間の違いを、見学できる位置から観察します。",
      "route": "喜多町5-1の門を目指し、参拝後は志多町の東明寺へ向かいます。",
      "faq": {
        "question": "金毘羅堂はどのような建物ですか？",
        "answer": "本殿に礼拝の空間などを加えた複合建築です。公開範囲で建物のつながりを見てください。"
      }
    },
    "en": {
      "history": "The temple dates to 1548, and its Konpira Hall is designated as a cultural property by the city.",
      "features": "From the public areas, look for the contrast between the sanctuary and the worship spaces that were added later.",
      "route": "Use the gate at 5-1 Kitamachi as your destination, then continue to Tomyoji in Shitamachi.",
      "faq": {
        "question": "What kind of building is Konpira Hall?",
        "answer": "It combines a sanctuary with later additions for worship. Look at how the parts join from public viewing areas."
      }
    }
  },
  "yojuin": {
    "ja": {
      "history": "川越の歴史ある曹洞宗寺院で、市の景観資料にも門前と一体で紹介されています。",
      "features": "石柱、山門の屋根、そこから見える境内を順に見て、隣接する横丁との距離の近さを感じてみましょう。",
      "route": "元町の横丁から山門へ寄り、門前の通りを経て見立寺へ回れます。",
      "faq": {
        "question": "横丁から遠回りになりますか？",
        "answer": "山門は横丁に近い元町2丁目です。買い物の前後に門前へ寄れます。"
      }
    },
    "en": {
      "history": "This historic Soto temple appears in the city’s landscape inventory together with the streets around its gate.",
      "features": "Look at the stone pillars, gate roof and glimpse of the precinct beyond, then notice how close the temple is to the busy candy lane.",
      "route": "Detour from the candy lane to the temple gate and follow the streets around it to Kenryuji.",
      "faq": {
        "question": "Is it a long detour from the candy lane?",
        "answer": "The main gate is close by in Motomachi 2-chome. Stop at the gate before or after shopping."
      }
    }
  },
  "gyodenji": {
    "ja": {
      "history": "川越の城下町に根付いた日蓮宗の寺院で、市の景観資料では門前の町並みとともに取り上げられます。",
      "features": "門と外塀が通りからどのように境内を区切るかを見ます。周囲の住宅や店舗の間口との対比も見どころです。",
      "route": "元町から末広町へ歩いて門前を見学し、本川越駅まで抜ける一方通行の散策にできます。",
      "faq": {
        "question": "本川越駅へ歩きながら寄れますか？",
        "answer": "元町から末広町の門前を経て駅へ向かう順にすると、同じ道を戻らずに歩けます。"
      }
    },
    "en": {
      "history": "This Nichiren temple grew up alongside the castle town and is included in the city’s landscape inventory with the streets around it.",
      "features": "Observe how the gate and wall separate the precinct from the road and how they compare with the surrounding houses and shops.",
      "route": "Walk from Motomachi to the gate in Suehirocho and continue to Hon-Kawagoe Station for a one-way route.",
      "faq": {
        "question": "Can I stop here on the way to Hon-Kawagoe Station?",
        "answer": "Yes. Walk from Motomachi via the gate in Suehirocho and continue toward the station."
      }
    }
  },
  "kenryuji": {
    "ja": {
      "history": "旧市街の寺町に残る浄土宗の寺院です。川越の旧地誌にも見立寺の名が記されています。",
      "features": "寺号の掲げられた門と通り沿いの塀に注目。買い物客の多い一番街とは道の使われ方が変わります。",
      "route": "元町の横丁から養寿院の門前を経て元町2-9-11へ。周辺は静かな住宅地なので道の端を歩きます。",
      "faq": {
        "question": "寺町の散策では何を目印にしますか？",
        "answer": "元町2-9-11の寺号がある門を目指してください。周辺の住宅の出入口は空けて見学します。"
      }
    },
    "en": {
      "history": "This Jodo school temple survives in the old town’s temple district and appears in historical descriptions of Kawagoe.",
      "features": "Look for the named temple gate and the walls along the road. The street feels different from the busy shopping stretch on Ichibangai.",
      "route": "From the candy lane, pass the Yojuin gate and continue to 2-9-11 Motomachi. Keep to the side of the road on the residential stretch.",
      "faq": {
        "question": "What landmark should I look for in the temple district?",
        "answer": "Find the named gate at 2-9-11 Motomachi and keep nearby residential entrances clear."
      }
    }
  }
};
