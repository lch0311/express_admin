import type { Customer, DashboardSummary, ExceptionShipment, Outlet, Shipment } from '@/types';

export const shipments: Shipment[] = [
  {
    id: '1',
    trackingNo: 'SF10024588931',
    company: '顺丰速运',
    status: 'transporting',
    sender: { name: '王敏', phone: '13800001111', address: '上海市浦东新区张江路 88 号' },
    receiver: { name: '李然', phone: '13900002222', address: '北京市朝阳区望京街 19 号' },
    sentAt: '2026-06-05 09:20',
    updatedAt: '2026-06-07 10:35',
    currentOutlet: '北京转运中心',
    events: [
      { time: '2026-06-07 10:35', location: '北京转运中心', status: '运输中', description: '快件已到达北京转运中心' },
      { time: '2026-06-06 21:10', location: '华东分拨中心', status: '已发出', description: '快件离开华东分拨中心' },
      { time: '2026-06-05 09:20', location: '上海张江网点', status: '已揽收', description: '快递员已揽收' }
    ]
  },
  {
    id: '2',
    trackingNo: 'YT73210058264',
    company: '圆通速递',
    status: 'delivering',
    sender: { name: '杭州云仓', phone: '05710008888', address: '杭州市余杭区仓前街道' },
    receiver: { name: '赵青', phone: '13700003333', address: '南京市鼓楼区中山北路 28 号' },
    sentAt: '2026-06-06 14:02',
    updatedAt: '2026-06-07 08:42',
    currentOutlet: '南京鼓楼网点',
    events: [
      { time: '2026-06-07 08:42', location: '南京鼓楼网点', status: '派送中', description: '快递员正在派送' },
      { time: '2026-06-07 05:18', location: '南京分拨中心', status: '已到达', description: '快件已到达南京分拨中心' }
    ]
  },
  {
    id: '3',
    trackingNo: 'JD90015623877',
    company: '京东物流',
    status: 'signed',
    sender: { name: '京东华南仓', phone: '02088889999', address: '广州市黄埔区科学大道 66 号' },
    receiver: { name: '陈宇', phone: '13600004444', address: '深圳市南山区科技园 10 栋' },
    sentAt: '2026-06-04 18:30',
    updatedAt: '2026-06-06 16:08',
    currentOutlet: '深圳南山站',
    events: [
      { time: '2026-06-06 16:08', location: '深圳南山站', status: '已签收', description: '本人签收' },
      { time: '2026-06-06 09:01', location: '深圳南山站', status: '派送中', description: '快递员正在派送' }
    ]
  },
  {
    id: '4',
    trackingNo: 'ZTO55810073912',
    company: '中通快递',
    status: 'exception',
    sender: { name: '成都商贸', phone: '02866660000', address: '成都市锦江区东大街 12 号' },
    receiver: { name: '周晓', phone: '13500005555', address: '重庆市渝中区解放碑 7 号' },
    sentAt: '2026-06-03 11:45',
    updatedAt: '2026-06-07 12:14',
    currentOutlet: '重庆渝中网点',
    events: [
      { time: '2026-06-07 12:14', location: '重庆渝中网点', status: '异常', description: '收件人电话暂时无法接通' },
      { time: '2026-06-07 08:26', location: '重庆渝中网点', status: '派送中', description: '快递员正在派送' }
    ]
  },
  {
    id: '5',
    trackingNo: 'YD31009266451',
    company: '韵达快递',
    status: 'created',
    sender: { name: '苏州工厂', phone: '051266661111', address: '苏州市工业园区金鸡湖大道' },
    receiver: { name: '孙一', phone: '13400006666', address: '无锡市梁溪区人民中路 9 号' },
    sentAt: '2026-06-07 13:05',
    updatedAt: '2026-06-07 13:05',
    currentOutlet: '苏州园区网点',
    events: [
      { time: '2026-06-07 13:05', location: '苏州园区网点', status: '已揽收', description: '快递员已揽收' }
    ]
  }
];

export const exceptions: ExceptionShipment[] = [
  { id: 'e1', trackingNo: 'ZTO55810073912', type: '派送失败', level: 'medium', reason: '收件人电话无法接通', owner: '重庆渝中网点', createdAt: '2026-06-07 12:14', status: 'processing' },
  { id: 'e2', trackingNo: 'SF10024577002', type: '运输延误', level: 'high', reason: '干线车辆晚点', owner: '北京转运中心', createdAt: '2026-06-07 09:28', status: 'pending' },
  { id: 'e3', trackingNo: 'YT73210011119', type: '地址异常', level: 'low', reason: '门牌号缺失', owner: '南京鼓楼网点', createdAt: '2026-06-06 18:22', status: 'closed' }
];

export const customers: Customer[] = [
  { id: 'c1', name: '杭州云仓科技有限公司', phone: '05710008888', address: '杭州市余杭区仓前街道', shipmentCount: 4821, lastShipmentAt: '2026-06-07 14:10' },
  { id: 'c2', name: '成都商贸有限公司', phone: '02866660000', address: '成都市锦江区东大街 12 号', shipmentCount: 1286, lastShipmentAt: '2026-06-07 11:45' },
  { id: 'c3', name: '苏州工厂直营店', phone: '051266661111', address: '苏州市工业园区金鸡湖大道', shipmentCount: 3050, lastShipmentAt: '2026-06-07 13:05' }
];

export const outlets: Outlet[] = [
  { id: 'o1', name: '上海张江网点', area: '华东一区', contact: '刘晨', phone: '02188990001', status: 'active', todayInbound: 328, todayOutbound: 452 },
  { id: 'o2', name: '北京转运中心', area: '华北中心', contact: '马林', phone: '01088990002', status: 'active', todayInbound: 1920, todayOutbound: 2106 },
  { id: 'o3', name: '南京鼓楼网点', area: '华东二区', contact: '许宁', phone: '02588990003', status: 'active', todayInbound: 274, todayOutbound: 319 },
  { id: 'o4', name: '重庆渝中网点', area: '西南一区', contact: '唐川', phone: '02388990004', status: 'paused', todayInbound: 96, todayOutbound: 88 }
];

export const dashboardSummary: DashboardSummary = {
  totalShipments: 28460,
  transporting: 7312,
  signed: 19804,
  exceptions: 126,
  todayQueries: 3498,
  trend: [
    { label: '06-01', value: 2400 },
    { label: '06-02', value: 2820 },
    { label: '06-03', value: 2610 },
    { label: '06-04', value: 3180 },
    { label: '06-05', value: 3360 },
    { label: '06-06', value: 3010 },
    { label: '06-07', value: 3498 }
  ]
};
