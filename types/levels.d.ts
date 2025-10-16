// 关卡定义
export interface Level {
  uuid?: string;          // 关卡唯一标识
  level_number?: number;      // 关卡编号
  title?: string;        // 关卡名称
  description?: string; // 关卡描述
  cover_url?: string;       // 关卡配图路径
  video_url?: string;       // 关卡视频路径
  locale?: string;       // 关卡语言
  time_limit?: number;       // 关卡时间限制
  difficulty?: string;       // 关卡难度
  rewards?: number;       // 关卡奖励
  content?: string;       // 关卡内容
  created_at?: string;       // 关卡创建时间
  updated_at?: string;       // 关卡更新时间
  status?: string;       // 关卡状态

}

