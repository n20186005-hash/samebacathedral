import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/locale-routing';
import { samebaMapPath, type MapLocale } from '@/lib/sameba-map-routing';

type Guide = {
  title: string;
  meta: string;
  description: string;
  intro: string;
  labels: [routes: string, tips: string, faq: string, sources: string, sketch: string, city: string, lake: string, hills: string];
  topics: string[];
  photoAlt: string;
  routes: [title: string, time: string, advice: string, stops: [name: string, description: string][]][];
  tips: string[];
  faq: [question: string, answer: string][];
};

export const mapGuides = {
  "en": {
    "title": "Sameba Cathedral map: Five routes from Tbilisi’s church on the hill",
    "meta": "Sameba Cathedral Map & 5 Tbilisi Routes",
    "description": "Plan five routes from Sameba in Tbilisi. Choose church walks, garden paths, reservoir views, a family outing or a drive to Saguramo.",
    "intro": "Start at Sameba to decide how much hill walking you want. Take the church route to read Tbilisi’s religious architecture in sequence. Save the garden for a dry morning, the reservoir for clear skies, the puppet clock for children and Saguramo for a day with a driver. The routes are separate outings; allow the estimated travel time in addition to each stop.",
    "labels": [
      "Five routes from Sameba",
      "Before you leave",
      "Frequently asked questions",
      "Official visitor information",
      "Route sketch · not to scale",
      "Central Tbilisi",
      "Tbilisi Sea",
      "Saguramo hills"
    ],
    "routes": [
      [
        "Churches from Elia Hill to the old town",
        "2½–3½ hours · Sameba to Anchiskhati on foot",
        "For architecture and active places of worship. Start on a weekday morning for a quieter courtyard. Visit independently and follow any service notices at each door.",
        [
          [
            "Sameba Cathedral",
            "From Avlabari metro allow 12–20 min uphill. Spend 35–55 min in the courtyard and cathedral when open. Free, with no ordinary sightseeing reservation."
          ],
          [
            "Metekhi Church",
            "Walk 18–25 min downhill toward Metekhi Street. Allow 20–30 min at the cliff and church. No ordinary ticket; keep clear of services."
          ],
          [
            "Sioni Cathedral",
            "Cross Metekhi Bridge and walk through the old town, about 12–18 min. Allow 15–25 min. Church entry is free when visitors are admitted."
          ],
          [
            "Anchiskhati Basilica",
            "Walk 7–12 min toward Shavteli Street. Allow 15–25 min for the basilica and the lane. Ordinary visits are free. Pause outdoors if worship is underway."
          ]
        ]
      ],
      [
        "The botanical garden along the Tsavkisistskali",
        "2½–3½ hours · Sameba to Botanikuri Street and back to the gate",
        "For shade and river plants. Take a morning taxi to the lower gate. After rain ask at the ticket office which paths are open. Buy admission at the gate and confirm the day’s fees there.",
        [
          [
            "National Botanical Garden, lower gate",
            "Allow 15–25 min by taxi from Sameba, then 10–15 min to buy admission and photograph the entrance map."
          ],
          [
            "Tsavkisistskali footbridge",
            "Follow the signed lower valley path for about 15–25 min. Allow 15–20 min by the stream and check the onward path. Covered by garden admission."
          ],
          [
            "Botanical Garden waterfall",
            "Allow another 10–20 min on the signed path and 20–30 min at the permitted viewpoint. Return to the same gate in about 25–40 min. The cascade is inside the ticketed garden."
          ]
        ]
      ],
      [
        "From Sameba’s terrace to Tbilisi Sea",
        "2–3 hours for the viewpoints · 3½–5½ hours with the water park",
        "For skyline and inland water views. Go in clear weather and arrange the next ride before leaving your first driver. The monument terrace gives a free reservoir view. For pools, check the operator’s admission and facility schedule.",
        [
          [
            "Sameba courtyard",
            "Spend 20–30 min outside to read the city skyline before leaving Elia Hill. The courtyard is free when open."
          ],
          [
            "Chronicles of Georgia",
            "Allow 25–40 min by car to the monument above the reservoir. Spend 30–50 min on the free grounds and steps; take the view from the level approach if stairs are difficult."
          ],
          [
            "Gino Paradise, Tbilisi Sea",
            "Allow 15–25 min by car along the reservoir roads. Set aside 1½–2½ hours if buying a water park ticket, plus about 25–45 min back to central Tbilisi. Check which pools are open and age or height rules first."
          ]
        ]
      ],
      [
        "A short outing with children",
        "2–3 hours · Sameba to Rike Park, then west across the river",
        "For a short outdoor outing with an optional performance. Ride to the low riverside start if bringing a pushchair. The outdoor route is free; book theatre seats only if the performance suits your child’s age, language and schedule.",
        [
          [
            "Rike Park",
            "From Sameba allow 10–20 min by taxi. Spend 35–50 min on the park paths. Pick a meeting point before the children spread out."
          ],
          [
            "Bridge of Peace",
            "Walk 3–8 min from the park and allow 10–15 min to cross the free pedestrian bridge. Enter the old town on the river’s right bank."
          ],
          [
            "Gabriadze Clock Tower",
            "Walk 8–12 min to Shavteli Street. Allow 20–35 min for the tower and a snack stop. The tower is free from the street; check the theatre’s official schedule for a separately ticketed performance."
          ]
        ]
      ],
      [
        "From Jvari to the wooded ridge above Saguramo",
        "5–6½ hours · Sameba to Saguramo and back by car",
        "For a village museum and a forested monastery ridge. Arrange a return driver before setting out, including the uphill leg. Confirm the museum’s hours and the road condition with the driver; in snow or fog, finish in the village.",
        [
          [
            "Jvari Monastery",
            "Allow 40–60 min by car from Sameba. Spend 25–40 min at the hilltop church and the view over the Aragvi and Mtkvari confluence. Ordinary church visits are free when open."
          ],
          [
            "Ilia Chavchavadze State Museum",
            "Drive 25–40 min onward toward Saguramo. Plan 40–60 min at the estate and house museum. Confirm admission, opening and guided visits with the museum before the drive."
          ],
          [
            "Zedazeni Monastery",
            "Allow 25–45 min from Saguramo for the uphill drive, subject to road conditions. Spend 25–40 min at the monastery if open, then allow 60–90 min back to Sameba. No ordinary sightseeing reservation."
          ]
        ]
      ]
    ],
    "tips": [
      "Visit Sameba early on a weekday and choose an outdoor route around rain or heat. In spring the garden cascade can carry more water; in summer start before midday. Save the theatre schedule and any tickets offline.",
      "Check entry and travel insurance requirements for your passport with Georgian consular services. Carry a copy of the passport, insurance details and your driver’s return meeting point.",
      "Use the TTC planner for metro and city buses. Keep a little Georgian lari for small purchases and check card acceptance at each ticket window. Save the route offline and bring a Type C/F adapter if needed.",
      "Follow posted dress and photography rules at active churches. Keep shoulders and knees covered, silence phones and allow worshippers space. Tips are discretionary; check the bill for a service charge. Georgia’s emergency number is 112."
    ],
    "faq": [
      [
        "Which route fits a morning?",
        "Take the church walk. If you only have about 90 minutes, visit Sameba and Metekhi and finish at the river."
      ],
      [
        "Which route is easiest with a pushchair?",
        "Take a taxi to Rike Park and use the pedestrian bridge. Shavteli Street has uneven surfaces; the garden falls path and monument stairs are harder."
      ],
      [
        "Do I need to book Sameba?",
        "Ordinary visits are free and normally need no booking. If a service limits entry, enjoy the courtyard and continue to Metekhi."
      ],
      [
        "Can I reach Saguramo and Zedazeni without renting a car?",
        "Arrange a return taxi or driver and agree on the monastery road and waiting time. A ride to the village alone leaves you to arrange the uphill leg."
      ]
    ],
    "topics": [
      "Churches",
      "Botanical garden",
      "Reservoir views",
      "With children",
      "Saguramo"
    ],
    "photoAlt": "Sameba Cathedral on Elia Hill in Tbilisi"
  },
  "zh-Hant": {
    "title": "從薩梅巴主教座堂出發：第比利斯五條地圖路線",
    "meta": "薩梅巴主教座堂地圖｜第比利斯五條路線",
    "description": "從第比利斯薩梅巴主教座堂出發，選走老城教堂、植物園、水庫觀景、親子街區或薩古拉莫山村，查清交通、門票和時間。",
    "intro": "從薩梅巴出發，先決定今天想走多少坡路。想認識第比利斯的宗教建築，可順走老城教堂；乾爽的上午留給植物園，晴天看水庫，帶孩子去看木偶鐘。薩古拉莫適合有車接送的一天。五條線可分開走，除了停留時間，也要預留接駁。",
    "labels": [
      "從薩梅巴出發的五條路線",
      "出發前",
      "常見問題",
      "官方訪客資訊",
      "路線示意圖，非等比例",
      "第比利斯市中心",
      "第比利斯海",
      "薩古拉莫山區"
    ],
    "routes": [
      [
        "從埃利亞山走進老城教堂",
        "2.5–3.5 小時 · 薩梅巴步行至安奇斯哈蒂",
        "適合喜歡宗教建築和現役教堂的旅客。平日上午庭院通常較安靜。可自助走完全程，留意各教堂門口的禮拜告示。",
        [
          [
            "薩梅巴主教座堂",
            "從阿弗拉巴里地鐵站上坡約 12–20 分鐘。開放時留 35–55 分鐘看庭院和殿內。一般參觀免費、無須預約。"
          ],
          [
            "梅特希教堂",
            "往梅特希街下坡步行約 18–25 分鐘。留 20–30 分鐘看崖壁和教堂。一般無須門票，禮拜時留出通道。"
          ],
          [
            "錫安主教座堂",
            "過梅特希橋走入老城約 12–18 分鐘。留 15–25 分鐘，開放參觀時免費入內。"
          ],
          [
            "安奇斯哈蒂聖殿",
            "走向沙夫泰利街約 7–12 分鐘，留 15–25 分鐘看聖殿和巷弄。一般參觀免費，進行禮拜時可在戶外停留。"
          ]
        ]
      ],
      [
        "沿察夫基西斯茨卡利溪走植物園",
        "2.5–3.5 小時 · 薩梅巴至博塔尼庫里街，原門出園",
        "想看溪谷植被和林蔭，適合早上搭車到植物園下入口。雨後在售票口查開放步道，入園票價以現場為準。",
        [
          [
            "國家植物園下入口",
            "從薩梅巴乘車約 15–25 分鐘，另留 10–15 分鐘買票和拍下入口地圖。"
          ],
          [
            "察夫基西斯茨卡利溪步橋",
            "沿有標誌的谷底步道走約 15–25 分鐘，在溪畔留 15–20 分鐘，先看前路是否開放。含在入園票內。"
          ],
          [
            "植物園瀑布",
            "再沿指示走 10–20 分鐘，到開放觀景點留 20–30 分鐘。原路回入口約 25–40 分鐘。此瀑布在收費園區內。"
          ]
        ]
      ],
      [
        "從薩梅巴庭院到第比利斯海",
        "僅觀景 2–3 小時 · 加水上樂園 3.5–5.5 小時",
        "晴天走這條線看城市天際線和內陸水景。下車前先約好下一段交通。紀念碑平台可免費看水庫，泳池則查營運方票價與設施開放。",
        [
          [
            "薩梅巴庭院",
            "出發前留 20–30 分鐘看天際線。庭院開放時免費。"
          ],
          [
            "格魯吉亞編年史紀念碑",
            "搭車約 25–40 分鐘到水庫上方，留 30–50 分鐘看免費園地和石階。上下樓梯不便可留在平坦入口處觀景。"
          ],
          [
            "第比利斯海 Gino Paradise",
            "沿水庫道路乘車約 15–25 分鐘。若買水上樂園票，留 1.5–2.5 小時，回市中心乘車另留 25–45 分鐘。先查開放泳池及年齡或身高限制。"
          ]
        ]
      ],
      [
        "孩子也走得完的跨河路線",
        "2–3 小時 · 薩梅巴至里克公園，向西過河",
        "可加看一場演出的短程戶外行程。有推車可搭車下到河邊。戶外段免費；是否訂劇票，先看年齡建議、演出語言和時間。",
        [
          [
            "里克公園",
            "從薩梅巴搭車約 10–20 分鐘，在公園步道留 35–50 分鐘。先約好集合處。"
          ],
          [
            "和平橋",
            "從公園步行 3–8 分鐘，留 10–15 分鐘走過免費行人橋，抵達河右岸老城。"
          ],
          [
            "加布里亞澤鐘樓",
            "走 8–12 分鐘到沙夫泰利街，留 20–35 分鐘看鐘樓和吃點心。街上看鐘樓免費，劇場演出另購票，場次見官網。"
          ]
        ]
      ],
      [
        "從季瓦里到薩古拉莫林間山脊",
        "5–6.5 小時 · 自薩梅巴乘車往返",
        "適合看村莊博物館和山林修道院。出發前訂好回程司機及上山一段，先確認博物館時間與路況。碰到雪或濃霧，可在村裡結束行程。",
        [
          [
            "季瓦里修道院",
            "從薩梅巴乘車 40–60 分鐘，留 25–40 分鐘看山頂教堂與兩河交會。一般參觀開放時免費。"
          ],
          [
            "伊利亞·恰夫恰瓦澤國立博物館",
            "續往薩古拉莫乘車約 25–40 分鐘，留 40–60 分鐘看莊園和故居。出發前向館方查門票、開館與導覽。"
          ],
          [
            "澤達澤尼修道院",
            "從村裡上坡乘車約 25–45 分鐘，依路況調整。開放時留 25–40 分鐘，一般參觀無須預約。回薩梅巴另預留 60–90 分鐘。"
          ]
        ]
      ]
    ],
    "tips": [
      "平日早到教堂，依雨勢與氣溫挑選戶外路線。春天瀑布水量可能較多，夏天避開中午。離線儲存演出場次和票券。",
      "按護照向格魯吉亞領事機關確認入境及旅行保險要求。備妥護照副本、保險資料和司機回程集合點。",
      "以 TTC 查地鐵和市區公車，備一些拉里小鈔，買票時先問能否刷卡。下載離線地圖，需要時自備 C/F 型轉接頭。",
      "遵守現役教堂的服裝與攝影規定，遮住肩膀、膝蓋，手機靜音並留出禮拜動線。小費可自行決定，先查看帳單有無服務費。格魯吉亞緊急電話 112。"
    ],
    "faq": [
      [
        "只有一個上午怎麼選？",
        "走教堂線。約 90 分鐘的話，參觀薩梅巴和梅特希，再到河邊結束。"
      ],
      [
        "帶嬰兒推車哪一線較容易？",
        "搭車到里克公園，再走行人橋。沙夫泰利街有不平路面，植物園瀑布步道和紀念碑石階更難走。"
      ],
      [
        "薩梅巴需要預約嗎？",
        "一般參觀免費，通常不用預約。如遇禮拜限制入內，可看庭院，再往梅特希。"
      ],
      [
        "不租車可去薩古拉莫和澤達澤尼嗎？",
        "可約往返計程車或司機，先說定修道院山路與等候時間。只搭車到村裡，還要另找上山車。"
      ]
    ],
    "topics": [
      "人文教堂",
      "生態植物園",
      "水庫觀景",
      "親子跨河",
      "鄉野薩古拉莫"
    ],
    "photoAlt": "第比利斯埃利亞山上的薩梅巴主教座堂"
  },
  "zh-Hans": {
    "title": "从萨梅巴主教座堂出发：第比利斯五条地图路线",
    "meta": "萨梅巴主教座堂地图｜第比利斯五条路线",
    "description": "从第比利斯萨梅巴主教座堂出发，选走老城教堂、植物园、水库观景、亲子街区或萨古拉莫山村，查清交通、门票和时间。",
    "intro": "从萨梅巴出发，先决定今天想走多少坡路。想认识第比利斯的宗教建筑，可顺走老城教堂；干爽的上午留给植物园，晴天看水库，带孩子去看木偶钟。萨古拉莫适合有车接送的一天。五条线可分开走，除了停留时间，也要预留接驳。",
    "labels": [
      "从萨梅巴出发的五条路线",
      "出发前",
      "常见问题",
      "官方游客信息",
      "路线示意图，非等比例",
      "第比利斯市中心",
      "第比利斯海",
      "萨古拉莫山区"
    ],
    "routes": [
      [
        "从埃利亚山走进老城教堂",
        "2.5–3.5 小时 · 萨梅巴步行至安奇斯哈蒂",
        "适合喜欢宗教建筑和现役教堂的游客。工作日上午庭院通常较安静。可自助走完全程，留意各教堂门口的礼拜告示。",
        [
          [
            "萨梅巴主教座堂",
            "从阿弗拉巴里地铁站上坡约 12–20 分钟。开放时留 35–55 分钟看庭院和殿内。一般参观免费、无需预约。"
          ],
          [
            "梅特希教堂",
            "往梅特希街下坡步行约 18–25 分钟。留 20–30 分钟看崖壁和教堂。一般无需门票，礼拜时留出通道。"
          ],
          [
            "锡安主教座堂",
            "过梅特希桥走入老城约 12–18 分钟。留 15–25 分钟，开放参观时免费入内。"
          ],
          [
            "安奇斯哈蒂圣殿",
            "走向沙夫泰利街约 7–12 分钟，留 15–25 分钟看圣殿和巷弄。一般参观免费，进行礼拜时可在户外停留。"
          ]
        ]
      ],
      [
        "沿察夫基西斯茨卡利溪走植物园",
        "2.5–3.5 小时 · 萨梅巴至博塔尼库里街，原门出园",
        "想看溪谷植被和树荫，适合早上搭车到植物园下入口。雨后在售票口查开放步道，入园票价以现场为准。",
        [
          [
            "国家植物园下入口",
            "从萨梅巴乘车约 15–25 分钟，另留 10–15 分钟买票和拍下入口地图。"
          ],
          [
            "察夫基西斯茨卡利溪步桥",
            "沿有标志的谷底步道走约 15–25 分钟，在溪畔留 15–20 分钟，先看前路是否开放。含在入园票内。"
          ],
          [
            "植物园瀑布",
            "再沿指示走 10–20 分钟，到开放观景点留 20–30 分钟。原路回入口约 25–40 分钟。此瀑布在收费园区内。"
          ]
        ]
      ],
      [
        "从萨梅巴庭院到第比利斯海",
        "仅观景 2–3 小时 · 加水上乐园 3.5–5.5 小时",
        "晴天走这条线看城市天际线和内陆水景。下车前先约好下一段交通。纪念碑平台可免费看水库，泳池则查运营方票价与设施开放。",
        [
          [
            "萨梅巴庭院",
            "出发前留 20–30 分钟看天际线。庭院开放时免费。"
          ],
          [
            "格鲁吉亚编年史纪念碑",
            "搭车约 25–40 分钟到水库上方，留 30–50 分钟看免费园地和石阶。上下楼梯不便可留在平坦入口处观景。"
          ],
          [
            "第比利斯海 Gino Paradise",
            "沿水库道路乘车约 15–25 分钟。若买水上乐园票，留 1.5–2.5 小时，回市中心乘车另留 25–45 分钟。先查开放泳池及年龄或身高限制。"
          ]
        ]
      ],
      [
        "孩子也走得完的跨河路线",
        "2–3 小时 · 萨梅巴至里克公园，向西过河",
        "可加看一场演出的短程户外行程。有推车可搭车下到河边。户外段免费；是否订剧票，先看年龄建议、演出语言和时间。",
        [
          [
            "里克公园",
            "从萨梅巴搭车约 10–20 分钟，在公园步道留 35–50 分钟。先约好集合处。"
          ],
          [
            "和平桥",
            "从公园步行 3–8 分钟，留 10–15 分钟走过免费行人桥，抵达河右岸老城。"
          ],
          [
            "加布里亚泽钟楼",
            "走 8–12 分钟到沙夫泰利街，留 20–35 分钟看钟楼和吃点心。街上看钟楼免费，剧场演出另购票，场次见官网。"
          ]
        ]
      ],
      [
        "从季瓦里到萨古拉莫林间山脊",
        "5–6.5 小时 · 自萨梅巴乘车往返",
        "适合看村庄博物馆和山林修道院。出发前订好回程司机及上山一段，先确认博物馆时间与路况。碰到雪或浓雾，可在村里结束行程。",
        [
          [
            "季瓦里修道院",
            "从萨梅巴乘车 40–60 分钟，留 25–40 分钟看山顶教堂与两河交汇。一般参观开放时免费。"
          ],
          [
            "伊利亚·恰夫恰瓦泽国立博物馆",
            "续往萨古拉莫乘车约 25–40 分钟，留 40–60 分钟看庄园和故居。出发前向馆方查门票、开馆与导览。"
          ],
          [
            "泽达泽尼修道院",
            "从村里上坡乘车约 25–45 分钟，依路况调整。开放时留 25–40 分钟，一般参观无需预约。回萨梅巴另预留 60–90 分钟。"
          ]
        ]
      ]
    ],
    "tips": [
      "工作日早到教堂，按雨量与气温挑选户外路线。春天瀑布水量可能较多，夏天避开中午。离线保存演出场次和票券。",
      "按护照向格鲁吉亚领事机构确认入境及旅行保险要求。备妥护照副本、保险资料和司机回程集合点。",
      "用 TTC 查地铁和市区公交，备一些拉里零钱，买票时先问能否刷卡。下载离线地图，需要时自备 C/F 型转接头。",
      "遵守现役教堂的服装与摄影规定，遮住肩膀和膝盖，手机静音并留出礼拜通道。小费自愿，先查看账单有无服务费。格鲁吉亚紧急电话 112。"
    ],
    "faq": [
      [
        "只有一个上午怎么选？",
        "走教堂线。约 90 分钟的话，参观萨梅巴和梅特希，再到河边结束。"
      ],
      [
        "带婴儿推车哪一线较容易？",
        "搭车到里克公园，再走行人桥。沙夫泰利街有不平路面，植物园瀑布步道和纪念碑石阶更难走。"
      ],
      [
        "萨梅巴需要预约吗？",
        "一般参观免费，通常不用预约。如遇礼拜限制入内，可看庭院，再往梅特希。"
      ],
      [
        "不租车可去萨古拉莫和泽达泽尼吗？",
        "可约往返出租车或司机，先说定修道院山路与等候时间。只搭车到村里，还要另找上山车。"
      ]
    ],
    "topics": [
      "人文教堂",
      "生态植物园",
      "水库观景",
      "亲子跨河",
      "乡野萨古拉莫"
    ],
    "photoAlt": "第比利斯埃利亚山上的萨梅巴主教座堂"
  },
  "ru": {
    "title": "Самеба в Тбилиси на карте: пять маршрутов от собора",
    "meta": "Собор Самеба: карта и пять маршрутов по Тбилиси",
    "description": "Выберите маршрут от Самебы: храмы старого города, ботанический сад, Тбилисское море, прогулка с детьми или Сагурамо. Узнайте время и транспорт.",
    "intro": "Начните у Самебы и решите, сколько подъёмов вам сегодня по силам. Для знакомства с церковной архитектурой спуститесь в старый город. Для сада выберите сухое утро, для водохранилища — ясный день, с детьми посмотрите на кукольные часы. В Сагурамо удобнее ехать с водителем. Каждый маршрут рассчитан на отдельную поездку; учитывайте время в пути и на остановках.",
    "labels": [
      "Пять маршрутов от Самебы",
      "Перед выходом",
      "Частые вопросы",
      "Официальная информация для посетителей",
      "Схема маршрутов без масштаба",
      "Центр Тбилиси",
      "Тбилисское море",
      "Холмы Сагурамо"
    ],
    "routes": [
      [
        "Храмы от холма Элиа до старого города",
        "2,5–3,5 часа · пешком от Самебы до Анчисхати",
        "Для интересующихся архитектурой и действующими храмами. В буднее утро во дворе обычно спокойнее. Идите самостоятельно и читайте объявления о богослужении у входов.",
        [
          [
            "Собор Самеба",
            "От метро «Авлабари» идите в гору 12–20 минут. На двор и открытый для посещения храм отведите 35–55 минут. Обычный визит бесплатный, без записи."
          ],
          [
            "Храм Метехи",
            "Спускайтесь к улице Метехи 18–25 минут. На храм и вид со скалы отведите 20–30 минут. Билет для обычного визита не нужен; оставляйте проход во время службы."
          ],
          [
            "Сионский собор",
            "Перейдите мост Метехи и пройдите по старому городу, 12–18 минут в пути. На собор оставьте 15–25 минут. Если посетителей пускают, вход бесплатный."
          ],
          [
            "Базилика Анчисхати",
            "Идите к улице Шавтели 7–12 минут. На базилику и переулок оставьте 15–25 минут. Обычный визит бесплатный. Во время службы можно остаться снаружи."
          ]
        ]
      ],
      [
        "Ботанический сад вдоль Цавкисисцкали",
        "2,5–3,5 часа · от Самебы до улицы Ботаникури, выход через ту же кассу",
        "Для прогулки в тени и знакомства с растениями речной долины. Утром проще доехать на такси до нижних ворот. После дождя узнайте в кассе, какие тропы открыты. Цену билета уточняйте на месте.",
        [
          [
            "Нижние ворота Национального ботанического сада",
            "На такси от Самебы 15–25 минут. Оставьте ещё 10–15 минут на билет и фотографию схемы у входа."
          ],
          [
            "Пешеходный мостик через Цавкисисцкали",
            "Идите по указателям вдоль долины 15–25 минут. Проведите 15–20 минут у воды и проверьте, открыта ли следующая тропа. Вход по билету в сад."
          ],
          [
            "Водопад в ботаническом саду",
            "Ещё 10–20 минут по разрешённой тропе и 20–30 минут на открытой смотровой площадке. До тех же ворот обратно 25–40 минут. Водопад находится на платной территории сада."
          ]
        ]
      ],
      [
        "От двора Самебы к Тбилисскому морю",
        "2–3 часа на виды · 3,5–5,5 часа с аквапарком",
        "Для обзора города и водохранилища в ясный день. Договоритесь о следующей поездке до выхода из машины. Терраса мемориала бесплатная. Для бассейнов уточните цену и режим у оператора.",
        [
          [
            "Двор Самебы",
            "Уделите 20–30 минут видам с холма Элиа. Двор открыт бесплатно в часы посещения."
          ],
          [
            "Мемориал «Летопись Грузии»",
            "На машине 25–40 минут до мемориала над водохранилищем. Проведите 30–50 минут на бесплатной территории. Если трудно идти по лестнице, выберите вид у входа."
          ],
          [
            "Gino Paradise на Тбилисском море",
            "Ещё 15–25 минут на машине по дорогам вдоль водохранилища. С билетом в аквапарк отведите 1,5–2,5 часа, а на обратную дорогу до центра — 25–45 минут. Проверьте, какие бассейны работают, и ограничения по возрасту или росту."
          ]
        ]
      ],
      [
        "Короткая прогулка с детьми через реку",
        "2–3 часа · от Самебы до парка Рике и дальше на запад",
        "Для короткой прогулки и, по желанию, спектакля. С коляской спуститесь к набережной на такси. Уличный маршрут бесплатный. Перед покупкой театрального билета уточните возраст, язык и время спектакля.",
        [
          [
            "Парк Рике",
            "На такси от Самебы 10–20 минут. Оставьте 35–50 минут на прогулку по дорожкам и договоритесь о месте встречи."
          ],
          [
            "Мост Мира",
            "До моста 3–8 минут пешком из парка. Отведите 10–15 минут на бесплатную пешеходную переправу к старому городу на правом берегу."
          ],
          [
            "Башня с часами Габриадзе",
            "До улицы Шавтели 8–12 минут пешком. Оставьте 20–35 минут на осмотр башни и перекус. Башню видно бесплатно с улицы; расписание платных спектаклей опубликовано театром."
          ]
        ]
      ],
      [
        "От Джвари к лесному хребту над Сагурамо",
        "5–6,5 часа · поездка на машине от Самебы и обратно",
        "Для сельского музея и монастыря над лесом. Согласуйте обратную поездку с водителем, включая подъём. Уточните часы работы музея и состояние дороги. При снеге или тумане закончите маршрут в селе.",
        [
          [
            "Монастырь Джвари",
            "От Самебы 40–60 минут на машине. На храм и вид слияния Арагви и Куры отведите 25–40 минут. При открытом храме обычное посещение бесплатное."
          ],
          [
            "Государственный музей Ильи Чавчавадзе",
            "До Сагурамо ещё 25–40 минут на машине. На усадьбу и дом-музей отведите 40–60 минут. Заранее спросите о билетах, часах и экскурсиях."
          ],
          [
            "Монастырь Зедазени",
            "Подъём на машине из Сагурамо 25–45 минут в зависимости от дороги. В открытом монастыре проведите 25–40 минут, обычный визит без записи. На возврат к Самебе оставьте 60–90 минут."
          ]
        ]
      ]
    ],
    "tips": [
      "Приходите к Самебе пораньше в будний день. Весной водопад бывает полноводнее, а летом удобнее гулять до полудня. Сохраните билеты и расписание театра офлайн.",
      "Уточните у консульской службы Грузии правила въезда и страховки для вашего паспорта. Сохраните копию паспорта, страховые данные и место встречи с водителем.",
      "Расписание метро и городских автобусов есть у TTC. Возьмите немного наличных лари и проверяйте приём карт в кассах. Сохраните офлайн-карту и при необходимости переходник типа C/F.",
      "В действующих храмах прикрывайте плечи и колени, выключайте звук телефона и соблюдайте местные правила съёмки. Чаевые по желанию; проверьте, включено ли обслуживание в счёт. Экстренный номер Грузии — 112."
    ],
    "faq": [
      [
        "Какой маршрут выбрать на одно утро?",
        "Пройдите по храмам. Если есть около 90 минут, посетите Самебу и Метехи и завершите прогулку у реки."
      ],
      [
        "Куда проще пойти с коляской?",
        "Доезжайте до парка Рике и идите по пешеходному мосту. На улице Шавтели неровное покрытие, а тропа к водопаду и ступени у мемориала сложнее."
      ],
      [
        "Нужно ли записываться в Самебу?",
        "Обычный визит бесплатный, запись обычно не требуется. Если вход ограничен из-за службы, осмотрите двор и идите к Метехи."
      ],
      [
        "Можно ли доехать в Сагурамо и Зедазени без аренды машины?",
        "Договоритесь о такси туда и обратно. Сразу уточните про монастырскую дорогу и ожидание; поездку из села в гору придётся организовать отдельно, если водитель туда не поедет."
      ]
    ],
    "topics": [
      "Храмы",
      "Ботанический сад",
      "Виды водохранилища",
      "С детьми",
      "Сагурамо"
    ],
    "photoAlt": "Собор Самеба на холме Элиа в Тбилиси"
  },
  "tr": {
    "title": "Sameba Katedrali haritası: Tiflis’te katedralden başlayan beş rota",
    "meta": "Sameba Katedrali Haritası ve Tiflis’te 5 Rota",
    "description": "Sameba’dan beş rota seçin: eski kent kiliseleri, botanik bahçesi, baraj manzarası, çocuklarla kısa yürüyüş ya da Saguramo. Ulaşımı planlayın.",
    "intro": "Sameba’da başlayıp bugün ne kadar yokuş yürümek istediğinize karar verin. Tiflis’in dini mimarisi için eski kent kiliselerine inin. Botanik bahçesi için yağışsız bir sabahı, baraj için açık havayı seçin. Çocuklarla kuklalı saat kulesine uğrayın; Saguramo’ya şoförle gitmek daha kolaydır. Her rota ayrı bir gezi; durak sürelerine yolculuğu da ekleyin.",
    "labels": [
      "Sameba’dan başlayan beş rota",
      "Yola çıkmadan önce",
      "Sık sorulan sorular",
      "Resmî ziyaretçi bilgileri",
      "Ölçeksiz rota krokisi",
      "Tiflis merkezi",
      "Tiflis Denizi",
      "Saguramo tepeleri"
    ],
    "routes": [
      [
        "Elia Tepesi’nden eski kentin kiliselerine",
        "2,5–3,5 saat · Sameba’dan Ançishati’ye yürüyüş",
        "Mimariye ve ibadete açık kiliselere ilgi duyanlar için. Hafta içi sabahları avlu genellikle daha sakindir. Kendi başınıza gezebilir, kapılardaki ayin duyurularına bakabilirsiniz.",
        [
          [
            "Sameba Katedrali",
            "Avlabari metrosundan yukarı yürüyüş 12–20 dakika. Açıkken avlu ve katedral için 35–55 dakika ayırın. Gezi ücretsizdir, normalde rezervasyon gerekmez."
          ],
          [
            "Metekhi Kilisesi",
            "Metekhi Sokağı’na doğru 18–25 dakika yokuş aşağı yürüyün. Kilise ve kayalık için 20–30 dakika ayırın. Normal ziyaret biletsizdir. Ayin sırasında geçişi açık bırakın."
          ],
          [
            "Sioni Katedrali",
            "Metekhi Köprüsü’nden eski kente 12–18 dakika yürüyün. Ziyaret için 15–25 dakika ayırın. Ziyaretçi kabul edildiğinde giriş ücretsizdir."
          ],
          [
            "Ançishati Bazilikası",
            "Şavteli Sokağı’na doğru 7–12 dakika yürüyün. Bazilika ve çevresi için 15–25 dakika ayırın. Normal ziyaret ücretsizdir; ayin varsa avluda ya da sokakta bekleyin."
          ]
        ]
      ],
      [
        "Tsavkisistskali boyunca botanik bahçesi",
        "2,5–3,5 saat · Sameba’dan Botanikuri Sokağı’na, dönüş aynı kapıdan",
        "Dere bitkilerini ve gölgeli patikaları görmek isteyenler için. Sabah taksiyle alt girişe inin. Yağmurdan sonra gişede açık patikaları sorun. Bileti gişeden alıp güncel ücreti teyit edin.",
        [
          [
            "Ulusal Botanik Bahçesi alt girişi",
            "Sameba’dan taksiyle 15–25 dakika, bilet almak ve giriş haritasını fotoğraflamak için ayrıca 10–15 dakika."
          ],
          [
            "Tsavkisistskali yaya köprüsü",
            "Vadideki işaretli alt patikayı 15–25 dakika izleyin. Dere kenarında 15–20 dakika kalın ve devam yolunu kontrol edin. Bahçe giriş biletine dahildir."
          ],
          [
            "Botanik Bahçesi şelalesi",
            "İşaretli patikada 10–20 dakika daha yürüyün. Açık seyir noktasına 20–30 dakika ayırın, ardından aynı kapıya 25–40 dakikada dönün. Şelale ücretli bahçenin içindedir."
          ]
        ]
      ],
      [
        "Sameba avlusundan Tiflis Denizi’ne",
        "Manzara için 2–3 saat · su parkıyla 3,5–5,5 saat",
        "Açık havada şehir ve baraj manzarası için. Arabadan inmeden sonraki aracı ayarlayın. Anıt terasından barajı ücretsiz görebilirsiniz. Havuzlar için işletmenin ücretini ve açık tesisleri kontrol edin.",
        [
          [
            "Sameba avlusu",
            "Elia Tepesi’nden ayrılmadan önce manzara için 20–30 dakika ayırın. Avlu açıkken giriş ücretsizdir."
          ],
          [
            "Gürcistan Kroniği Anıtı",
            "Barajın üzerindeki anıta araçla 25–40 dakika. Ücretsiz alana ve merdivenlere 30–50 dakika ayırın. Merdivenler zorsa düz girişten manzaraya bakın."
          ],
          [
            "Tiflis Denizi’nde Gino Paradise",
            "Baraj çevresindeki yollardan arabayla 15–25 dakika. Su parkına bilet alırsanız 1,5–2,5 saat ayırın. Merkeze dönüşü 25–45 dakika hesaplayın. Havuzları ve yaş ya da boy sınırlarını önceden kontrol edin."
          ]
        ]
      ],
      [
        "Çocuklarla kısa bir nehir geçişi",
        "2–3 saat · Sameba’dan Rike Parkı’na, sonra nehrin batısına",
        "Kısa bir açık hava gezisi, isteyenler için tiyatro. Bebek arabasıyla nehir kenarına taksiyle inin. Açık hava rotası ücretsiz; tiyatro bileti almadan yaş önerisini, dili ve saati kontrol edin.",
        [
          [
            "Rike Parkı",
            "Sameba’dan taksiyle 10–20 dakika. Parkta 35–50 dakika ayırın ve çocuklarla buluşma noktası belirleyin."
          ],
          [
            "Barış Köprüsü",
            "Parktan 3–8 dakika yürüyün. Ücretsiz yaya köprüsünden sağ yakadaki eski kente geçmek için 10–15 dakika ayırın."
          ],
          [
            "Gabriadze Saat Kulesi",
            "Şavteli Sokağı’na 8–12 dakika yürüyün. Kule ve atıştırmalık molası için 20–35 dakika ayırın. Kuleyi sokaktan ücretsiz görebilirsiniz; ücretli gösteriler için tiyatronun programına bakın."
          ]
        ]
      ],
      [
        "Cvari’den Saguramo’nun ormanlık sırtına",
        "5–6,5 saat · Sameba’dan araçla gidiş dönüş",
        "Köy müzesi ve ormandaki manastır sırtı için. Yokuş yolu dahil dönüşü önceden şoförle konuşun. Müzenin açık olup olmadığını ve yol durumunu sorun. Kar veya sis varsa geziyi köyde bitirin.",
        [
          [
            "Cvari Manastırı",
            "Sameba’dan arabayla 40–60 dakika. Tepedeki kiliseye ve Aragvi ile Mtkvari’nin birleştiği manzaraya 25–40 dakika ayırın. Açıkken normal ziyaret ücretsizdir."
          ],
          [
            "İlia Çavçavadze Devlet Müzesi",
            "Saguramo yönünde araçla 25–40 dakika. Malikâne ve ev müzesine 40–60 dakika ayırın. Giriş, açık saatler ve rehberli geziler için yola çıkmadan müzeye danışın."
          ],
          [
            "Zedazeni Manastırı",
            "Köyden yokuş yukarı araçla 25–45 dakika, yol durumuna bağlı. Açıksa 25–40 dakika ayırın. Olağan ziyaret için rezervasyon gerekmez. Sameba’ya dönüşe 60–90 dakika bırakın."
          ]
        ]
      ]
    ],
    "tips": [
      "Hafta içi Sameba’ya erken gidin. İlkbaharda şelalenin suyu artabilir; yazın yürüyüşe öğleden önce başlayın. Tiyatro programını ve biletleri çevrimdışı saklayın.",
      "Pasaportunuza göre giriş ve seyahat sigortası koşullarını Gürcistan konsolosluk hizmetlerinden öğrenin. Pasaport kopyasını, sigorta bilgilerini ve şoförle buluşma yerini kaydedin.",
      "Metro ve otobüs için TTC planlayıcısına bakın. Küçük alışverişler için biraz Gürcistan larisi bulundurun, gişede kart geçip geçmediğini sorun. Çevrimdışı harita indirin ve gerekirse C/F priz adaptörü getirin.",
      "İbadete açık kiliselerde omuzları ve dizleri örtün, telefonun sesini kapatın ve fotoğraf kurallarına uyun. Bahşiş isteğe bağlıdır; hesaba servis ücreti eklenip eklenmediğine bakın. Gürcistan’da acil numara 112."
    ],
    "faq": [
      [
        "Yalnız bir sabahım varsa hangisini seçeyim?",
        "Kiliseler rotasını seçin. Yaklaşık 90 dakikada Sameba ve Metekhi’yi görüp nehirde bitirebilirsiniz."
      ],
      [
        "Bebek arabasıyla en kolay rota hangisi?",
        "Rike Parkı’na taksiyle inip yaya köprüsünü kullanın. Şavteli Sokağı yer yer engebeli. Şelale patikası ve anıt merdivenleri daha zordur."
      ],
      [
        "Sameba için rezervasyon gerekiyor mu?",
        "Normal ziyaret ücretsizdir ve genellikle rezervasyon gerekmez. Ayin nedeniyle giriş sınırlanırsa avluyu görüp Metekhi’ye devam edin."
      ],
      [
        "Araç kiralamadan Saguramo ve Zedazeni’ye gidilir mi?",
        "Gidiş dönüş taksi veya şoför ayarlayın. Manastır yolunu ve bekleme süresini önceden konuşun. Sadece köye gitmek yokuş için ikinci bir ulaşım gerektirir."
      ]
    ],
    "topics": [
      "Kiliseler",
      "Botanik bahçesi",
      "Baraj manzarası",
      "Çocuklarla",
      "Saguramo"
    ],
    "photoAlt": "Tiflis’te Elia Tepesi üzerindeki Sameba Katedrali"
  },
  "ka": {
    "title": "სამების ტაძარი რუკაზე: ხუთი მარშრუტი თბილისსა და მის გარშემო",
    "meta": "სამების ტაძრის რუკა და თბილისის 5 მარშრუტი",
    "description": "აირჩიეთ ხუთი მარშრუტიდან: ძველი თბილისის ტაძრები, ბოტანიკური ბაღი, თბილისის ზღვა, გასეირნება ბავშვებთან ერთად ან საგურამო.",
    "intro": "სამებიდან დაიწყეთ და გადაწყვიტეთ, რამდენ აღმართს გაივლით დღეს. საეკლესიო არქიტექტურის სანახავად ძველ ქალაქში ჩადით. ბაღს მშრალი დილა უხდება, წყალსაცავს — მოწმენდილი ცა. ბავშვებთან ერთად თოჯინების საათი ნახეთ, საგურამოსთვის კი მძღოლი შეათანხმეთ. ხუთივე დამოუკიდებელი გასვლაა. თითოეულ გაჩერებასა და მგზავრობას ცალ-ცალკე დაუთმეთ დრო.",
    "labels": [
      "ხუთი მარშრუტი სამებიდან",
      "გასვლამდე",
      "ხშირი კითხვები",
      "ოფიციალური ინფორმაცია ვიზიტორებისთვის",
      "მარშრუტების სქემა მასშტაბის გარეშე",
      "თბილისის ცენტრი",
      "თბილისის ზღვა",
      "საგურამოს მთები"
    ],
    "routes": [
      [
        "ტაძრები ელიას მთიდან ძველ ქალაქამდე",
        "2,5–3,5 საათი · სამებიდან ანჩისხატამდე ფეხით",
        "მოქმედი ტაძრებითა და არქიტექტურით დაინტერესებულთათვის. სამუშაო დღის დილას ეზო ხშირად უფრო მშვიდია. გაიარეთ დამოუკიდებლად და კართან წირვის განცხადებებს მიაქციეთ ყურადღება.",
        [
          [
            "სამების საკათედრო ტაძარი",
            "მეტრო ავლაბრიდან აღმართს 12–20 წუთი დაუთმეთ. ეზოსა და ღია ტაძრის სანახავად 35–55 წუთი იანგარიშეთ. ჩვეულებრივი ვიზიტი უფასოა და წინასწარ ჩაწერას არ საჭიროებს."
          ],
          [
            "მეტეხის ტაძარი",
            "მეტეხის ქუჩისკენ დაღმართს 18–25 წუთი სჭირდება. ტაძარსა და კლდის ხედს 20–30 წუთი დაუთმეთ. ჩვეულებრივი ვიზიტისთვის ბილეთი არ გჭირდებათ; წირვისას გასასვლელი თავისუფალი დატოვეთ."
          ],
          [
            "სიონის საკათედრო ტაძარი",
            "მეტეხის ხიდით ძველ ქალაქში 12–18 წუთში მიხვალთ. ტაძარს 15–25 წუთი დაუთმეთ. როცა ვიზიტორებს იღებენ, შესვლა უფასოა."
          ],
          [
            "ანჩისხატის ბაზილიკა",
            "შავთელის ქუჩისკენ 7–12 წუთი გაიარეთ. ბაზილიკასა და შესახვევს 15–25 წუთი დაუთმეთ. ჩვეულებრივი ვიზიტი უფასოა. ღვთისმსახურებისას შეგიძლიათ გარეთ დარჩეთ."
          ]
        ]
      ],
      [
        "ბოტანიკური ბაღი წავკისისწყლის გასწვრივ",
        "2,5–3,5 საათი · სამებიდან ბოტანიკურის ქუჩამდე და უკან იმავე ჭიშკართან",
        "მდინარის მცენარეებისა და ჩრდილიანი ბილიკებისთვის. დილით ტაქსით ქვედა შესასვლელამდე მიდით. წვიმის შემდეგ სალაროში ღია ბილიკები იკითხეთ. ბილეთი ადგილზე აიღეთ და მოქმედი ფასი იქვე დააზუსტეთ.",
        [
          [
            "ეროვნული ბოტანიკური ბაღის ქვედა შესასვლელი",
            "სამებიდან ტაქსით 15–25 წუთი. ბილეთსა და შესასვლელთან რუკის გადაღებას კიდევ 10–15 წუთი დაუთმეთ."
          ],
          [
            "წავკისისწყლის საფეხმავლო ხიდი",
            "ხეობის ქვედა ნიშნულებიან ბილიკს 15–25 წუთი მიჰყევით. ნაკადულთან 15–20 წუთი გაჩერდით და გადაამოწმეთ, ღიაა თუ არა მომდევნო მონაკვეთი. ბაღის ბილეთი საკმარისია."
          ],
          [
            "ბოტანიკური ბაღის ჩანჩქერი",
            "ნიშნულებიან ბილიკზე კიდევ 10–20 წუთი გაიარეთ. ღია გადასახედს 20–30 წუთი დაუთმეთ. იმავე ჭიშკართან დაბრუნებას 25–40 წუთი სჭირდება. ჩანჩქერი ბაღის ფასიან ტერიტორიაზეა."
          ]
        ]
      ],
      [
        "სამების ეზოდან თბილისის ზღვამდე",
        "2–3 საათი ხედებისთვის · 3,5–5,5 საათი აკვაპარკით",
        "ქალაქისა და წყალსაცავის ხედებისთვის მოწმენდილ დღეს წადით. მანქანიდან ჩამოსვლამდე შემდეგი მგზავრობა შეათანხმეთ. მემორიალის ტერასიდან წყალსაცავის ნახვა უფასოა. აუზებისთვის ოპერატორთან გადაამოწმეთ ბილეთი და სამუშაო განრიგი.",
        [
          [
            "სამების ეზო",
            "ელიას მთიდან გასვლამდე ხედს 20–30 წუთი დაუთმეთ. ეზო სტუმრებისთვის ღია დროს უფასოა."
          ],
          [
            "საქართველოს მატიანე",
            "წყალსაცავის თავზე მდებარე მემორიალამდე მანქანით 25–40 წუთი. უფასო სივრცესა და კიბეებს 30–50 წუთი დაუთმეთ. თუ კიბეზე ასვლა გიჭირთ, შესასვლელთან სწორ მონაკვეთზე დარჩით."
          ],
          [
            "ჯინო პარადაისი თბილისის ზღვაზე",
            "წყალსაცავის გზით მანქანით კიდევ 15–25 წუთი. თუ აკვაპარკის ბილეთს აიღებთ, 1,5–2,5 საათი გამოყავით. ცენტრში დაბრუნებას მანქანით 25–45 წუთი დაუთმეთ. წინასწარ გადაამოწმეთ ღია აუზები და ასაკისა თუ სიმაღლის პირობები."
          ]
        ]
      ],
      [
        "მოკლე გასეირნება ბავშვებთან ერთად",
        "2–3 საათი · სამებიდან რიყემდე, შემდეგ მდინარის დასავლეთით",
        "მოკლე გასეირნება ღია ცის ქვეშ, სურვილისამებრ სპექტაკლით. საბავშვო ეტლით სანაპიროზე ტაქსით ჩადით. ქუჩაში გასეირნება უფასოა. სპექტაკლის არჩევისას ნახეთ ასაკობრივი რეკომენდაცია, ენა და დრო.",
        [
          [
            "რიყის პარკი",
            "სამებიდან ტაქსით 10–20 წუთი. ბილიკებს 35–50 წუთი დაუთმეთ და ბავშვებთან შეხვედრის ადგილი შეათანხმეთ."
          ],
          [
            "მშვიდობის ხიდი",
            "პარკიდან ხიდამდე ფეხით 3–8 წუთი. უფასო საფეხმავლო ხიდით მარჯვენა ნაპირზე, ძველ ქალაქში გადასვლას 10–15 წუთი დაუთმეთ."
          ],
          [
            "გაბრიაძის საათის კოშკი",
            "შავთელის ქუჩამდე ფეხით 8–12 წუთი. კოშკსა და წასახემსებლად 20–35 წუთი გამოყავით. ქუჩიდან კოშკის ნახვა უფასოა; ფასიანი სპექტაკლების განრიგი თეატრთან გადაამოწმეთ."
          ]
        ]
      ],
      [
        "ჯვრიდან საგურამოს ტყიან ქედამდე",
        "5–6,5 საათი · სამებიდან მანქანით გასვლა და დაბრუნება",
        "სოფლის მუზეუმისა და ტყიანი ქედის მონასტრის სანახავად. დაბრუნება და აღმართზე მგზავრობა მძღოლთან წინასწარ შეათანხმეთ. შეამოწმეთ მუზეუმის საათები და გზა. თოვლის ან ნისლისას გასვლა სოფელში დაასრულეთ.",
        [
          [
            "ჯვრის მონასტერი",
            "სამებიდან მანქანით 40–60 წუთი. ტაძარსა და არაგვისა და მტკვრის შესართავის ხედს 25–40 წუთი დაუთმეთ. ღია ტაძარში ჩვეულებრივი ვიზიტი უფასოა."
          ],
          [
            "ილია ჭავჭავაძის სახელმწიფო მუზეუმი",
            "საგურამოსკენ მანქანით კიდევ 25–40 წუთი. მამულსა და სახლ-მუზეუმს 40–60 წუთი დაუთმეთ. ბილეთის, სამუშაო საათებისა და ექსკურსიის შესახებ მუზეუმს გამგზავრებამდე ჰკითხეთ."
          ],
          [
            "ზედაზნის მონასტერი",
            "სოფლიდან აღმართზე მანქანით 25–45 წუთი იანგარიშეთ გზის მდგომარეობის მიხედვით. თუ ღიაა, 25–40 წუთი დაუთმეთ. ჩვეულებრივ წინასწარი ჩაწერა არ არის საჭირო. სამებამდე დაბრუნებას 60–90 წუთი გამოუყავით."
          ]
        ]
      ]
    ],
    "tips": [
      "სამებას სამუშაო დღის დილას ეწვიეთ. გაზაფხულზე ჩანჩქერი შეიძლება უფრო წყალუხვი იყოს; ზაფხულში შუადღემდე იარეთ. თეატრის განრიგი და ბილეთები ინტერნეტის გარეშეც ხელმისაწვდომად შეინახეთ.",
      "საქართველოს საკონსულო სამსახურში პასპორტის მიხედვით გაარკვიეთ შემოსვლისა და სამოგზაურო დაზღვევის პირობები. შეინახეთ პასპორტის ასლი, დაზღვევის მონაცემები და მძღოლთან შეხვედრის ადგილი.",
      "მეტროსა და ქალაქის ავტობუსებისთვის TTC-ის მარშრუტები შეამოწმეთ. მცირე ხარჯისთვის იქონიეთ ლარი და სალაროში ბარათით გადახდა დააზუსტეთ. ჩამოტვირთეთ რუკა და საჭიროებისას C/F ტიპის ადაპტერი იქონიეთ.",
      "ტაძარში მხრები და მუხლები დაიფარეთ, ტელეფონი გააჩუმეთ და დაიცავით გადაღების წესი. გასამრჯელო სურვილისამებრ დატოვეთ და ანგარიშში მომსახურების საფასური შეამოწმეთ. გადაუდებელი დახმარების ნომერია 112."
    ],
    "faq": [
      [
        "რომელი მარშრუტი ეტევა ერთ დილაში?",
        "ტაძრების გზას მიჰყევით. თუ დაახლოებით 90 წუთი გაქვთ, სამება და მეტეხი მოინახულეთ და გასეირნება მდინარესთან დაასრულეთ."
      ],
      [
        "რომელი გზაა უფრო მარტივი საბავშვო ეტლით?",
        "რიყეზე ტაქსით ჩადით და საფეხმავლო ხიდი გამოიყენეთ. შავთელის ქუჩაზე ზედაპირი უსწორმასწოროა. ჩანჩქერის ბილიკი და მემორიალის კიბეები უფრო რთულია."
      ],
      [
        "სამებაში შესასვლელად ჩაწერაა საჭირო?",
        "ჩვეულებრივი ვიზიტი უფასოა და უმეტესად ჩაწერა არ სჭირდება. თუ წირვის გამო შესვლა შეიზღუდა, ეზო ნახეთ და მეტეხისკენ გააგრძელეთ."
      ],
      [
        "მანქანის დაქირავების გარეშე მოვხვდები საგურამოსა და ზედაზენზე?",
        "ორმხრივი მგზავრობა ტაქსის მძღოლს წინასწარ შეუთანხმეთ, მათ შორის მონასტრის აღმართი და ლოდინის დრო. მხოლოდ სოფელში ჩასვლის შემდეგ აღმართზე ცალკე მანქანა დაგჭირდებათ."
      ]
    ],
    "topics": [
      "ტაძრები",
      "ბოტანიკური ბაღი",
      "წყალსაცავის ხედები",
      "მარშრუტი ბავშვებთან ერთად",
      "საგურამო"
    ],
    "photoAlt": "სამების საკათედრო ტაძარი თბილისის ელიას მთაზე"
  }
} satisfies Record<MapLocale, Guide>;

export const samebaPhoto = '/gallery/images%20(1).jpg';

export function samebaMapMetadata(lang: MapLocale): Metadata {
  const { title, meta, description, photoAlt } = mapGuides[lang];
  const languages = languageAlternates(samebaMapPath);
  const url = languages[lang];
  return {
    title: { absolute: meta },
    description,
    alternates: { canonical: url, languages },
    openGraph: { type: 'article', url, title, description, images: [{ url: samebaPhoto, alt: photoAlt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: samebaPhoto, alt: photoAlt }] },
  };
}
