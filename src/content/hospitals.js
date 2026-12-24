/**
 * SinoMedDesk — initial hospital network dataset.
 *
 * Single source of truth for the "Hospital network" page (`/hospital-network/`)
 * and for every hospital / city count shown across the site.
 *
 * Structure:
 *   cities[]        — one entry per city, in editorial order (not a ranking)
 *     id            — URL-safe slug used for anchors and the city filter
 *     zh / en / es  — city name per language
 *     guide         — optional route key of a dedicated city guide page
 *     hospitals[]   — { zh, en } official names. English is the international
 *                     form used on the EN and ES pages; Spanish pages show the
 *                     official English name (proper nouns are not translated).
 *
 * To add a hospital, append `{ zh: '…', en: '…' }` to that city's list.
 * To add a city, append a new object with at least one of zh/en/es + hospitals.
 * All counts (cities, hospitals, cities with listings) are derived below, so
 * copy, page headings, trust bar and schema stay in sync automatically.
 */

export const HOSPITAL_NETWORK = {
  cities: [
    {
      id: 'shanghai',
      zh: '上海',
      en: 'Shanghai',
      es: 'Shanghái',
      guide: 'city-shanghai',
      hospitals: [
        { zh: '上海交通大学医学院附属瑞金医院', en: 'Ruijin Hospital, Shanghai Jiao Tong University School of Medicine' },
        { zh: '复旦大学附属中山医院', en: 'Zhongshan Hospital, Fudan University' },
        { zh: '复旦大学附属华山医院', en: 'Huashan Hospital, Fudan University' },
        { zh: '上海交通大学医学院附属仁济医院', en: 'Renji Hospital, Shanghai Jiao Tong University School of Medicine' },
        { zh: '上海交通大学医学院附属第九人民医院', en: 'Shanghai Ninth People\'s Hospital, Shanghai Jiao Tong University School of Medicine' },
        { zh: '复旦大学附属肿瘤医院', en: 'Fudan University Shanghai Cancer Center' },
        { zh: '上海市第六人民医院', en: 'Shanghai Sixth People\'s Hospital' },
        { zh: '海军军医大学第一附属医院（长海医院）', en: 'First Affiliated Hospital of Naval Medical University (Changhai Hospital)' },
        { zh: '上海市肺科医院', en: 'Shanghai Pulmonary Hospital' },
        { zh: '复旦大学附属儿科医院', en: 'Children\'s Hospital of Fudan University' },
        { zh: '复旦大学附属眼耳鼻喉科医院', en: 'Eye & ENT Hospital of Fudan University' },
        { zh: '上海交通大学医学院附属新华医院', en: 'Xinhua Hospital, Shanghai Jiao Tong University School of Medicine' },
        { zh: '上海市第一人民医院', en: 'Shanghai General Hospital' },
        { zh: '上海市胸科医院', en: 'Shanghai Chest Hospital' },
        { zh: '复旦大学附属妇产科医院', en: 'Obstetrics & Gynecology Hospital of Fudan University' },
        { zh: '上海市精神卫生中心', en: 'Shanghai Mental Health Center' },
        { zh: '上海市（复旦大学附属）公共卫生临床中心', en: 'Shanghai Public Health Clinical Center (Affiliated to Fudan University)' },
        { zh: '海军军医大学第二附属医院（长征医院）', en: 'Second Affiliated Hospital of Naval Medical University (Changzheng Hospital)' },
        { zh: '上海交通大学医学院附属上海儿童医学中心', en: 'Shanghai Children\'s Medical Center, Shanghai Jiao Tong University School of Medicine' }
      ]
    },
    {
      id: 'beijing',
      zh: '北京',
      en: 'Beijing',
      es: 'Pekín',
      guide: 'city-beijing',
      hospitals: [
        { zh: '中国医学科学院北京协和医院', en: 'Peking Union Medical College Hospital, Chinese Academy of Medical Sciences' },
        { zh: '中国人民解放军总医院', en: 'Chinese PLA General Hospital' },
        { zh: '北京大学第一医院', en: 'Peking University First Hospital' },
        { zh: '北京大学第三医院', en: 'Peking University Third Hospital' },
        { zh: '北京大学人民医院', en: 'Peking University People\'s Hospital' },
        { zh: '中国医学科学院肿瘤医院', en: 'Cancer Hospital, Chinese Academy of Medical Sciences' },
        { zh: '首都医科大学附属北京天坛医院', en: 'Beijing Tiantan Hospital, Capital Medical University' },
        { zh: '中国医学科学院阜外医院', en: 'Fuwai Hospital, Chinese Academy of Medical Sciences' },
        { zh: '首都医科大学附属北京同仁医院', en: 'Beijing Tongren Hospital, Capital Medical University' },
        { zh: '首都医科大学宣武医院', en: 'Xuanwu Hospital, Capital Medical University' },
        { zh: '首都医科大学附属北京儿童医院', en: 'Beijing Children\'s Hospital, Capital Medical University' },
        { zh: '中日友好医院', en: 'China-Japan Friendship Hospital' },
        { zh: '首都医科大学附属北京安贞医院', en: 'Beijing Anzhen Hospital, Capital Medical University' },
        { zh: '北京医院', en: 'Beijing Hospital' },
        { zh: '北京大学肿瘤医院', en: 'Peking University Cancer Hospital' },
        { zh: '首都医科大学附属北京朝阳医院', en: 'Beijing Chaoyang Hospital, Capital Medical University' },
        { zh: '首都医科大学附属北京友谊医院', en: 'Beijing Friendship Hospital, Capital Medical University' },
        { zh: '北京积水潭医院', en: 'Beijing Jishuitan Hospital' },
        { zh: '北京大学口腔医院', en: 'Peking University School and Hospital of Stomatology' },
        { zh: '中国医学科学院整形外科医院', en: 'Plastic Surgery Hospital, Chinese Academy of Medical Sciences' },
        { zh: '北京大学第六医院', en: 'Peking University Sixth Hospital' },
        { zh: '首都医科大学附属北京胸科医院', en: 'Beijing Chest Hospital, Capital Medical University' }
      ]
    },
    {
      id: 'guangzhou',
      zh: '广州',
      en: 'Guangzhou',
      es: 'Cantón',
      guide: 'city-guangzhou',
      hospitals: [
        { zh: '中山大学附属第一医院', en: 'First Affiliated Hospital, Sun Yat-sen University' },
        { zh: '南方医科大学南方医院', en: 'Nanfang Hospital, Southern Medical University' },
        { zh: '中山大学肿瘤防治中心', en: 'Sun Yat-sen University Cancer Center' },
        { zh: '广州医科大学附属第一医院', en: 'First Affiliated Hospital of Guangzhou Medical University' },
        { zh: '广东省人民医院', en: 'Guangdong Provincial People\'s Hospital' },
        { zh: '中山大学附属第三医院', en: 'Third Affiliated Hospital, Sun Yat-sen University' },
        { zh: '中山大学孙逸仙纪念医院', en: 'Sun Yat-sen Memorial Hospital, Sun Yat-sen University' },
        { zh: '中山大学中山眼科中心', en: 'Zhongshan Ophthalmic Center, Sun Yat-sen University' },
        { zh: '广州市妇女儿童医疗中心', en: 'Guangzhou Women and Children\'s Medical Center' },
        { zh: '南方医科大学珠江医院', en: 'Zhujiang Hospital, Southern Medical University' }
      ]
    },
    {
      id: 'shenzhen',
      zh: '深圳',
      en: 'Shenzhen',
      es: 'Shenzhen',
      guide: 'city-shenzhen',
      hospitals: [
        { zh: '深圳市人民医院', en: 'Shenzhen People\'s Hospital' },
        { zh: '北京大学深圳医院', en: 'Peking University Shenzhen Hospital' },
        { zh: '深圳市第二人民医院', en: 'Shenzhen Second People\'s Hospital' },
        { zh: '中国医学科学院肿瘤医院深圳医院', en: 'Cancer Hospital, Chinese Academy of Medical Sciences — Shenzhen' }
      ]
    },
    {
      id: 'chengdu',
      zh: '成都',
      en: 'Chengdu',
      es: 'Chengdu',
      guide: 'city-chengdu',
      hospitals: [
        { zh: '四川大学华西医院', en: 'West China Hospital, Sichuan University' },
        { zh: '四川省人民医院', en: 'Sichuan Provincial People\'s Hospital' },
        { zh: '四川大学华西口腔医院', en: 'West China Hospital of Stomatology, Sichuan University' },
        { zh: '四川大学华西第二医院', en: 'West China Second University Hospital, Sichuan University' },
        { zh: '成都中医药大学附属医院', en: 'Hospital of Chengdu University of Traditional Chinese Medicine' }
      ]
    },
    {
      id: 'hangzhou',
      zh: '杭州',
      en: 'Hangzhou',
      es: 'Hangzhou',
      guide: 'city-hangzhou',
      hospitals: [
        { zh: '浙江大学医学院附属第一医院', en: 'First Affiliated Hospital, Zhejiang University School of Medicine' },
        { zh: '浙江大学医学院附属第二医院', en: 'Second Affiliated Hospital, Zhejiang University School of Medicine' },
        { zh: '浙江大学医学院附属邵逸夫医院', en: 'Sir Run Run Shaw Hospital, Zhejiang University School of Medicine' },
        { zh: '浙江大学医学院附属儿童医院', en: 'Children\'s Hospital, Zhejiang University School of Medicine' },
        { zh: '浙江大学医学院附属妇产科医院', en: 'Women\'s Hospital, Zhejiang University School of Medicine' }
      ]
    },
    {
      id: 'kunming',
      zh: '昆明',
      en: 'Kunming',
      es: 'Kunming',
      hospitals: []
    },
    {
      id: 'qingdao',
      zh: '青岛',
      en: 'Qingdao',
      es: 'Qingdao',
      hospitals: [
        { zh: '青岛大学附属医院', en: 'Affiliated Hospital of Qingdao University' }
      ]
    },
    {
      id: 'xiamen',
      zh: '厦门',
      en: 'Xiamen',
      es: 'Xiamen',
      hospitals: []
    },
    {
      id: 'nanjing',
      zh: '南京',
      en: 'Nanjing',
      es: 'Nankín',
      guide: 'city-nanjing',
      hospitals: [
        { zh: '江苏省人民医院', en: 'Jiangsu Province Hospital' },
        { zh: '南京大学医学院附属鼓楼医院', en: 'Nanjing Drum Tower Hospital, Affiliated Hospital of Nanjing University Medical School' },
        { zh: '东南大学附属中大医院', en: 'Zhongda Hospital, Southeast University' },
        { zh: '中国人民解放军东部战区总医院', en: 'General Hospital of Eastern Theater Command, People\'s Liberation Army' }
      ]
    },
    {
      id: 'chongqing',
      zh: '重庆',
      en: 'Chongqing',
      es: 'Chongqing',
      guide: 'city-chongqing',
      hospitals: [
        { zh: '陆军军医大学第一附属医院（西南医院）', en: 'First Affiliated Hospital of Army Medical University (Southwest Hospital)' },
        { zh: '重庆医科大学附属第一医院', en: 'First Affiliated Hospital of Chongqing Medical University' },
        { zh: '重庆医科大学附属儿童医院', en: 'Children\'s Hospital of Chongqing Medical University' },
        { zh: '陆军军医大学第二附属医院（新桥医院）', en: 'Second Affiliated Hospital of Army Medical University (Xinqiao Hospital)' }
      ]
    },
    {
      id: 'xian',
      zh: '西安',
      en: 'Xi\'an',
      es: 'Xi\'an',
      guide: 'city-xian',
      hospitals: [
        { zh: '空军军医大学西京医院', en: 'Xijing Hospital, Air Force Medical University' },
        { zh: '西安交通大学第一附属医院', en: 'First Affiliated Hospital of Xi\'an Jiaotong University' },
        { zh: '西安交通大学第二附属医院', en: 'Second Affiliated Hospital of Xi\'an Jiaotong University' },
        { zh: '空军军医大学唐都医院', en: 'Tangdu Hospital, Air Force Medical University' }
      ]
    },
    {
      id: 'wuhan',
      zh: '武汉',
      en: 'Wuhan',
      es: 'Wuhan',
      guide: 'city-wuhan',
      hospitals: [
        { zh: '华中科技大学同济医学院附属同济医院', en: 'Tongji Hospital, Tongji Medical College, Huazhong University of Science and Technology' },
        { zh: '华中科技大学同济医学院附属协和医院', en: 'Union Hospital, Tongji Medical College, Huazhong University of Science and Technology' },
        { zh: '武汉大学人民医院', en: 'Renmin Hospital of Wuhan University' },
        { zh: '武汉大学中南医院', en: 'Zhongnan Hospital of Wuhan University' },
        { zh: '武汉大学口腔医院', en: 'School and Hospital of Stomatology, Wuhan University' }
      ]
    },
    {
      id: 'urumqi',
      zh: '乌鲁木齐',
      en: 'Urumqi',
      es: 'Urumqi',
      hospitals: []
    },
    {
      id: 'dalian',
      zh: '大连',
      en: 'Dalian',
      es: 'Dalian',
      hospitals: []
    },
    {
      id: 'shenyang',
      zh: '沈阳',
      en: 'Shenyang',
      es: 'Shenyang',
      hospitals: [
        { zh: '中国医科大学附属第一医院', en: 'First Hospital of China Medical University' },
        { zh: '中国医科大学附属盛京医院', en: 'Shengjing Hospital of China Medical University' }
      ]
    },
    {
      id: 'zhengzhou',
      zh: '郑州',
      en: 'Zhengzhou',
      es: 'Zhengzhou',
      hospitals: [
        { zh: '郑州大学第一附属医院', en: 'First Affiliated Hospital of Zhengzhou University' },
        { zh: '河南省人民医院', en: 'Henan Provincial People\'s Hospital' }
      ]
    },
    {
      id: 'changsha',
      zh: '长沙',
      en: 'Changsha',
      es: 'Changsha',
      hospitals: [
        { zh: '中南大学湘雅医院', en: 'Xiangya Hospital, Central South University' },
        { zh: '中南大学湘雅二医院', en: 'Second Xiangya Hospital, Central South University' },
        { zh: '中南大学湘雅三医院', en: 'Third Xiangya Hospital, Central South University' }
      ]
    },
    {
      id: 'haikou',
      zh: '海口',
      en: 'Haikou',
      es: 'Haikou',
      hospitals: []
    },
    {
      id: 'harbin',
      zh: '哈尔滨',
      en: 'Harbin',
      es: 'Harbin',
      hospitals: [
        { zh: '哈尔滨医科大学附属第二医院', en: 'Second Affiliated Hospital of Harbin Medical University' },
        { zh: '哈尔滨医科大学附属第一医院', en: 'First Affiliated Hospital of Harbin Medical University' }
      ]
    },
    {
      id: 'tianjin',
      zh: '天津',
      en: 'Tianjin',
      es: 'Tianjin',
      hospitals: [
        { zh: '天津医科大学总医院', en: 'Tianjin Medical University General Hospital' },
        { zh: '天津医科大学肿瘤医院', en: 'Tianjin Medical University Cancer Institute and Hospital' },
        { zh: '中国医学科学院血液病医院', en: 'Institute of Hematology & Blood Diseases Hospital, Chinese Academy of Medical Sciences' }
      ]
    }
  ]
};

/** Derived counts — never hard-code these numbers in copy. */
export const NETWORK_STATS = {
  cities: HOSPITAL_NETWORK.cities.length,
  citiesWithHospitals: HOSPITAL_NETWORK.cities.filter((c) => c.hospitals.length > 0).length,
  hospitals: HOSPITAL_NETWORK.cities.reduce((sum, c) => sum + c.hospitals.length, 0)
};

/**
 * Replace {cities}, {hospitals} and {citiesWithHospitals} placeholders in copy
 * with the live counts from the dataset above.
 */
export function fillCounts(text) {
  return String(text ?? '')
    .replace(/\{citiesWithHospitals\}/g, String(NETWORK_STATS.citiesWithHospitals))
    .replace(/\{cities\}/g, String(NETWORK_STATS.cities))
    .replace(/\{hospitals\}/g, String(NETWORK_STATS.hospitals));
}

export default HOSPITAL_NETWORK;
