export type ScreenId = 'start' | 'mission1' | 'mission2' | 'mission3' | 'summary';

export type MascotMood =
  | 'worried'
  | 'happy'
  | 'curious'
  | 'encouraging'
  | 'celebrating'
  | 'thinking';

export interface RiverHotspot {
  id: string;
  label: string;
  isPollution: boolean;
  shortTitle: string;
  explanation: string;
  mascotReply: string;
  // Coordinates inside 1000x560 SVG viewBox for ring highlight
  cx: number;
  cy: number;
  r: number;
}

export const MISSION1_HOTSPOTS: RiverHotspot[] = [
  {
    id: 'plastic_floating',
    label: 'Túi nilon và chai nhựa trôi trên mặt nước',
    isPollution: true,
    shortTitle: 'Rác thải nhựa trôi nổi',
    explanation:
      'Chai nhựa và túi nilon rất khó phân hủy, làm mặt nước bẩn và cản trở ánh sáng chiếu xuống lòng sông.',
    mascotReply:
      'Chính xác rồi cậu ơi! Chai nhựa và túi nilon trôi đầy mặt nước là dấu hiệu rõ rệt của ô nhiễm đấy!',
    cx: 505,
    cy: 392,
    r: 58,
  },
  {
    id: 'bank_trash',
    label: 'Rác thải mắc ở bờ sông',
    isPollution: true,
    shortTitle: 'Rác thải mắc kẹt ở bờ sông',
    explanation:
      'Vỏ hộp, lon nước và rác sinh hoạt mắc kẹt bên bờ lâu ngày sẽ phân hủy, gây mùi hôi và làm bẩn đất, nước ven sông.',
    mascotReply:
      'Mắt cậu tinh thật đấy! Đống rác mắc kẹt bên bờ làm dòng sông mất đi vẻ sạch đẹp vốn có.',
    cx: 215,
    cy: 430,
    r: 54,
  },
  {
    id: 'murky_water',
    label: 'Nước có màu bất thường ở khu vực ống xả',
    isPollution: true,
    shortTitle: 'Nước đổi màu đục, có bọt lạ',
    explanation:
      'Nước sạch thường trong và không có màu lạ. Khi nước chuyển màu nâu đục, sủi bọt hoặc có váng, nghĩa là nước đang bị ô nhiễm.',
    mascotReply:
      'Đúng rồi cậu ơi! Dòng nước đục ngầu chảy ra từ ống cống làm cả khúc sông đổi màu bất thường!',
    cx: 815,
    cy: 300,
    r: 68,
  },
  {
    id: 'affected_fish',
    label: 'Cá có dấu hiệu bị ảnh hưởng',
    isPollution: true,
    shortTitle: 'Cá bơi yếu ớt, nổi gần mặt nước',
    explanation:
      'Nước ô nhiễm thiếu ô-xi và chứa chất bẩn khiến cá khó thở, bơi chậm chạp và không còn khỏe mạnh.',
    mascotReply:
      'Tội nghiệp những chú cá quá cậu nhỉ! Cá bơi yếu ớt là dấu hiệu cho thấy môi trường nước đang không an toàn.',
    cx: 655,
    cy: 435,
    r: 52,
  },
  {
    id: 'clean_zone',
    label: 'Khu vực nước trong xanh để đối chiếu',
    isPollution: false,
    shortTitle: 'Vùng nước trong xanh',
    explanation:
      'Khu vực này nước vẫn trong, ánh sáng xuyên qua được và cây thủy sinh cùng cá nhỏ sống rất khỏe mạnh!',
    mascotReply:
      'Khu vực này nước vẫn trong xanh lắm cậu ạ! Cậu hãy quan sát kỹ những chỗ nước đục hoặc có rác khác nhé!',
    cx: 170,
    cy: 295,
    r: 56,
  },
  {
    id: 'healthy_nature',
    label: 'Cây xanh và cầu đá ven sông',
    isPollution: false,
    shortTitle: 'Cây xanh và cây cầu đá',
    explanation:
      'Cây xanh ven bờ giúp giữ đất và lọc bụi tự nhiên, không phải là dấu hiệu ô nhiễm nước.',
    mascotReply:
      'Hì hì, hàng cây xanh bên cầu vẫn rất tươi tốt cậu ơi! Cậu thử nhìn xuống mặt nước và bờ sông xem nhé!',
    cx: 410,
    cy: 168,
    r: 50,
  },
];

export type BehaviorCategory = 'polluting' | 'safe';

export interface BehaviorCardItem {
  id: string;
  contextTitle: string;
  sceneKey:
    | 'residential_trash'
    | 'factory_untreated'
    | 'farm_chemicals'
    | 'livestock_waste'
    | 'residential_bin'
    | 'factory_treated'
    | 'farm_compost';
  description: string;
  category: BehaviorCategory;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export const MISSION2_BEHAVIORS: BehaviorCardItem[] = [
  {
    id: 'b1',
    contextTitle: 'Khu dân cư',
    sceneKey: 'residential_trash',
    description: 'Vứt rác thải sinh hoạt trực tiếp xuống sông.',
    category: 'polluting',
    feedbackCorrect:
      'Chuẩn luôn cậu ơi! Rác sinh hoạt vứt xuống sông sẽ trôi nổi, phân hủy và làm nước bị ô nhiễm nặng.',
    feedbackWrong:
      'Ơ kìa cậu ơi, vứt rác xuống sông sẽ làm bẩn nguồn nước đấy! Cậu xếp vào nhóm Nguyên nhân gây ô nhiễm nhé.',
  },
  {
    id: 'b2',
    contextTitle: 'Nhà máy',
    sceneKey: 'factory_untreated',
    description: 'Xả nước thải chưa qua xử lý ra dòng sông.',
    category: 'polluting',
    feedbackCorrect:
      'Đúng rồi! Nước thải nhà máy chưa xử lý có chứa nhiều hóa chất và chất bẩn gây hại cho nguồn nước.',
    feedbackWrong:
      'Cậu nghĩ lại xem nhé: nước thải chưa xử lý từ nhà máy mang theo rất nhiều chất độc hại cho sông đấy!',
  },
  {
    id: 'b3',
    contextTitle: 'Đồng ruộng',
    sceneKey: 'farm_chemicals',
    description: 'Dùng thuốc bảo vệ thực vật, phân bón quá mức gần bờ sông.',
    category: 'polluting',
    feedbackCorrect:
      'Tuyệt vời! Khi trời mưa, hóa chất và phân bón dư thừa sẽ theo nước mưa rửa trôi xuống sông, ao hồ.',
    feedbackWrong:
      'Chưa chính xác rồi cậu ơi! Thuốc bảo vệ thực vật và phân bón dư thừa dễ bị nước mưa cuốn trôi xuống sông đấy.',
  },
  {
    id: 'b4',
    contextTitle: 'Khu chăn nuôi',
    sceneKey: 'livestock_waste',
    description: 'Xả chất thải vật nuôi trực tiếp ra mương nước, ao sông.',
    category: 'polluting',
    feedbackCorrect:
      'Chính xác cậu ạ! Chất thải chăn nuôi xả thẳng ra sông chứa nhiều vi khuẩn và chất hữu cơ làm nước đục, hôi.',
    feedbackWrong:
      'Cậu quan sát kỹ bức tranh nhé: xả thẳng chất thải vật nuôi ra nguồn nước sẽ gây ô nhiễm nghiêm trọng đấy!',
  },
  {
    id: 'b5',
    contextTitle: 'Khu dân cư',
    sceneKey: 'residential_bin',
    description: 'Phân loại và bỏ rác đúng nơi quy định.',
    category: 'safe',
    feedbackCorrect:
      'Đúng rồi cậu ơi! Bỏ rác đúng nơi quy định giúp rác không bị cuốn xuống sông, giữ nguồn nước luôn sạch sẽ.',
    feedbackWrong:
      'Khoan đã cậu ơi! Bỏ rác vào thùng đúng nơi quy định là việc làm tốt, không gây ô nhiễm nước đâu nhé!',
  },
  {
    id: 'b6',
    contextTitle: 'Nhà máy',
    sceneKey: 'factory_treated',
    description: 'Xử lý nước thải đạt chuẩn sạch trước khi thải ra môi trường.',
    category: 'safe',
    feedbackCorrect:
      'Giỏi quá! Khi nước thải được lọc và xử lý an toàn trước khi chảy ra sông, sinh vật dưới nước sẽ được bảo vệ.',
    feedbackWrong:
      'Cậu nhìn kỹ lại nhé: nhà máy này đã xử lý nước thải sạch đạt chuẩn trước khi xả ra ngoài, nên đây là hành vi an toàn đấy!',
  },
  {
    id: 'b7',
    contextTitle: 'Đồng ruộng & Chăn nuôi',
    sceneKey: 'farm_compost',
    description: 'Thu gom chất thải làm phân hữu cơ và trồng cây giữ bờ sông.',
    category: 'safe',
    feedbackCorrect:
      'Hoàn toàn chính xác! Thu gom chất thải làm phân bón hữu cơ vừa sạch chuồng trại vừa bảo vệ được dòng sông xanh.',
    feedbackWrong:
      'Ôi, đây là hành vi thân thiện với môi trường đấy cậu ơi! Thu gom chất thải đúng cách giúp nước không bị bẩn.',
  },
];

export interface CauseEffectPair {
  id: string;
  causeTitle: string;
  causeIcon: 'plastic' | 'domestic' | 'industrial' | 'agriculture';
  effectText: string;
  explanation: string;
}

export const MISSION3_PAIRS: CauseEffectPair[] = [
  {
    id: 'p1',
    causeTitle: 'Rác thải nhựa trong sông',
    causeIcon: 'plastic',
    effectText: 'Động vật thủy sinh có thể mắc vào hoặc nuốt phải rác.',
    explanation:
      'Túi nilon, dây nhựa trôi nổi dễ quấn vào vây cá, rùa hoặc khiến chúng tưởng nhầm là thức ăn và nuốt phải.',
  },
  {
    id: 'p2',
    causeTitle: 'Nước thải sinh hoạt chưa xử lý',
    causeIcon: 'domestic',
    effectText: 'Nguồn nước có thể chứa vi sinh vật gây bệnh.',
    explanation:
      'Nước thải từ sinh hoạt mang theo chất bẩn và vi khuẩn gây bệnh đường tiêu hóa, bệnh ngoài da cho con người.',
  },
  {
    id: 'p3',
    causeTitle: 'Chất thải sản xuất chưa xử lý',
    causeIcon: 'industrial',
    effectText: 'Các chất độc hại có thể ảnh hưởng đến sinh vật và môi trường.',
    explanation:
      'Nước thải công nghiệp chưa xử lý chứa kim loại nặng và hóa chất độc hại, gây nguy hiểm cho cá, cây cối và đất đai.',
  },
  {
    id: 'p4',
    causeTitle: 'Hóa chất nông nghiệp bị rửa trôi vào nguồn nước',
    causeIcon: 'agriculture',
    effectText: 'Nguồn nước bị suy giảm chất lượng, ảnh hưởng đến hệ sinh thái.',
    explanation:
      'Phân bón và thuốc trừ sâu trôi xuống sông làm thay đổi chất lượng nước, khiến rong tảo phát triển mất cân bằng và hại hệ sinh thái.',
  },
];

export interface ReflectionOption {
  id: string;
  label: string;
  feedback: string;
}

export const REFLECTION_OPTIONS: ReflectionOption[] = [
  {
    id: 'remind_politely',
    label: 'Nhẹ nhàng nhắc nhở người đó bỏ rác vào thùng để bảo vệ dòng sông',
    feedback:
      'Tuyệt vời quá cậu ơi! Lời nhắc lịch sự và chân thành giúp mọi người nhận ra lỗi sai và cùng chung tay giữ sạch nguồn nước.',
  },
  {
    id: 'pick_up_with_adult',
    label: 'Nhặt rác bỏ vào thùng đúng nơi (hoặc nhờ người lớn hỗ trợ nếu chỗ nguy hiểm)',
    feedback:
      'Tớ rất tự hào về cậu! Hành động giữ an toàn cho bản thân khi dọn rác và bảo vệ bờ sông thật đáng khen ngợi.',
  },
  {
    id: 'spread_awareness',
    label: 'Giải thích cho bạn bè, người thân biết tác hại của rác thải đối với cá và nguồn nước',
    feedback:
      'Ý tưởng hay lắm cậu ạ! Khi càng nhiều người hiểu về hậu quả của ô nhiễm nước, dòng sông quê mình sẽ mãi xanh trong!',
  },
];
