export const albumSections = [
  { id: 'map', label: '地图相册' },
  { id: 'location', label: '位置相册' },
  { id: 'time', label: '时间相册' },
  { id: 'type', label: '类型相册' },
];

export const provinceNameToId = {
  北京市: 'beijing',
  重庆市: 'chongqing',
  四川省: 'sichuan',
  陕西省: 'shaanxi',
  山东省: 'shandong',
  辽宁省: 'liaoning',
  吉林省: 'jilin',
  内蒙古自治区: 'innerMongolia',
  河南省: 'henan',
  江苏省: 'jiangsu',
  广西壮族自治区: 'guangxi',
  贵州省: 'guizhou',
  云南省: 'yunnan',
  湖北省: 'hubei',
};

export const provinceIdToName = Object.fromEntries(Object.entries(provinceNameToId).map(([name, id]) => [id, name]));

export const provinceMapFiles = {
  beijing: '/maps/provinces/beijing.json',
  chongqing: '/maps/provinces/chongqing.json',
  sichuan: '/maps/provinces/sichuan.json',
  shaanxi: '/maps/provinces/shaanxi.json',
  shandong: '/maps/provinces/shandong.json',
  liaoning: '/maps/provinces/liaoning.json',
  jilin: '/maps/provinces/jilin.json',
  innerMongolia: '/maps/provinces/innerMongolia.json',
  henan: '/maps/provinces/henan.json',
  jiangsu: '/maps/provinces/jiangsu.json',
  guangxi: '/maps/provinces/guangxi.json',
  guizhou: '/maps/provinces/guizhou.json',
  yunnan: '/maps/provinces/yunnan.json',
  hubei: '/maps/provinces/hubei.json',
};

const photoTitles = ['精选瞬间', '街角光影', '旅途片段', '城市记忆'];

function makePhotos(folder, prefix, cityName) {
  return photoTitles.map((title, index) => ({
    id: `${prefix}-${index + 1}`,
    title: index === 0 ? `${cityName}${title}` : title,
    src: `/images/albums/${folder}/${folder}-${index + 1}.jpg`,
  }));
}

export const visitedPlaces = [
  {
    provinceId: 'shaanxi',
    provinceName: '陕西省',
    cityId: 'xian',
    cityName: '西安市',
    coordinate: [108.948024, 34.263161],
    coverColor: 'linear-gradient(135deg, #d9b36f 0%, #8f5d4f 52%, #25253b 100%)',
    photos: makePhotos('xian', 'xian', '西安'),
  },
  {
    provinceId: 'chongqing',
    provinceName: '重庆市',
    cityId: 'chongqing-city',
    cityName: '重庆市',
    coordinate: [106.504962, 29.533155],
    coverColor: 'linear-gradient(135deg, #d97961 0%, #7a426c 48%, #182033 100%)',
    photos: makePhotos('chongqing', 'cq', '重庆'),
  },
  {
    provinceId: 'sichuan',
    provinceName: '四川省',
    cityId: 'chengdu',
    cityName: '成都市',
    coordinate: [104.065735, 30.659462],
    coverColor: 'linear-gradient(135deg, #c4c98d 0%, #668e87 48%, #1a2531 100%)',
    photos: makePhotos('chengdu', 'cd', '成都'),
  },
  {
    provinceId: 'beijing',
    provinceName: '北京市',
    cityId: 'beijing-city',
    cityName: '北京市',
    coordinate: [116.405285, 39.904989],
    coverColor: 'linear-gradient(135deg, #c76b68 0%, #8d705d 46%, #1a2132 100%)',
    photos: makePhotos('beijing', 'bj', '北京'),
  },
  {
    provinceId: 'shandong',
    provinceName: '山东省',
    cityId: 'jinan',
    cityName: '济南市',
    coordinate: [117.000923, 36.675807],
    coverColor: 'linear-gradient(135deg, #9fc7bd 0%, #5d8190 48%, #1e2938 100%)',
    photos: makePhotos('jinan', 'jn', '济南'),
  },
  {
    provinceId: 'liaoning',
    provinceName: '辽宁省',
    cityId: 'shenyang',
    cityName: '沈阳市',
    coordinate: [123.429096, 41.796767],
    coverColor: 'linear-gradient(135deg, #9bb6cf 0%, #5f748f 48%, #20283a 100%)',
    photos: makePhotos('shenyang', 'sy', '沈阳'),
  },
  {
    provinceId: 'jilin',
    provinceName: '吉林省',
    cityId: 'changchun',
    cityName: '长春市',
    coordinate: [125.3245, 43.886841],
    coverColor: 'linear-gradient(135deg, #acc8bd 0%, #6b8490 48%, #1f2d39 100%)',
    photos: makePhotos('changchun', 'cc', '长春'),
  },
  {
    provinceId: 'innerMongolia',
    provinceName: '内蒙古自治区',
    cityId: 'hohhot',
    cityName: '呼和浩特市',
    coordinate: [111.670801, 40.818311],
    coverColor: 'linear-gradient(135deg, #c7c48e 0%, #7a9178 48%, #202d36 100%)',
    photos: makePhotos('hohhot', 'hh', '呼和浩特'),
  },
  {
    provinceId: 'henan',
    provinceName: '河南省',
    cityId: 'zhengzhou',
    cityName: '郑州市',
    coordinate: [113.665412, 34.757975],
    coverColor: 'linear-gradient(135deg, #c8aa83 0%, #7c746e 48%, #232b37 100%)',
    photos: makePhotos('zhengzhou', 'zz', '郑州'),
  },
  {
    provinceId: 'jiangsu',
    provinceName: '江苏省',
    cityId: 'nanjing',
    cityName: '南京市',
    coordinate: [118.767413, 32.041544],
    coverColor: 'linear-gradient(135deg, #9ec8c7 0%, #667c92 48%, #202838 100%)',
    photos: makePhotos('nanjing', 'nj', '南京'),
  },
  {
    provinceId: 'guangxi',
    provinceName: '广西壮族自治区',
    cityId: 'nanning',
    cityName: '南宁市',
    coordinate: [108.320004, 22.82402],
    coverColor: 'linear-gradient(135deg, #9bc99e 0%, #5e8a87 48%, #1f2d35 100%)',
    photos: makePhotos('nanning', 'nn', '南宁'),
  },
  {
    provinceId: 'guizhou',
    provinceName: '贵州省',
    cityId: 'guiyang',
    cityName: '贵阳市',
    coordinate: [106.713478, 26.578343],
    coverColor: 'linear-gradient(135deg, #a3c499 0%, #728d82 48%, #222d36 100%)',
    photos: makePhotos('guiyang', 'gy', '贵阳'),
  },
  {
    provinceId: 'yunnan',
    provinceName: '云南省',
    cityId: 'kunming',
    cityName: '昆明市',
    coordinate: [102.712251, 25.040609],
    coverColor: 'linear-gradient(135deg, #d0a48f 0%, #7d8578 48%, #222a37 100%)',
    photos: makePhotos('kunming', 'km', '昆明'),
  },
  {
    provinceId: 'hubei',
    provinceName: '湖北省',
    cityId: 'wuhan',
    cityName: '武汉市',
    coordinate: [114.298572, 30.584355],
    coverColor: 'linear-gradient(135deg, #98bdd0 0%, #657f91 48%, #202838 100%)',
    photos: makePhotos('wuhan', 'wh', '武汉'),
  },
];

export const cityMap = visitedPlaces.reduce((grouped, place) => {
  const cities = grouped[place.provinceId] ?? [];
  return {
    ...grouped,
    [place.provinceId]: [
      ...cities,
      {
        id: place.cityId,
        name: place.cityName,
        coordinate: place.coordinate,
      },
    ],
  };
}, {});

export function getPlaceByProvince(provinceId) {
  return visitedPlaces.find((place) => place.provinceId === provinceId);
}

export function getPlaceByCity(cityId) {
  return visitedPlaces.find((place) => place.cityId === cityId);
}
