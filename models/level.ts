import { Level } from "@/types/levels";
import { getSupabaseClient, getTableName } from "./db";

export enum LevelStatus {
  Created = "created",
  Deleted = "deleted",
  Online = "online",
  Offline = "offline",
}

export async function insertLevel(level: Level) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from(getTableName("levels")).insert(level);

  if (error) {
    throw error;
  }

  return data;
}

export async function updateLevel(uuid: string, level: Partial<Level>) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .update(level)
    .eq("uuid", uuid);

  if (error) {
    throw error;
  }

  return data;
}

export async function findLevelByUuid(uuid: string): Promise<Level | undefined> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select("*")
    .eq("uuid", uuid)
    .limit(1)
    .single();

  if (error) {
    return undefined;
  }

  return data;
}

// 根据编号查询关卡
export async function findLevelByNumber(
  level_number: number
): Promise<Level | undefined> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select(
      "uuid,level_number,title,description,cover_url,video_url,difficulty,time_limit,rewards,content,status"
    )
    .eq("level_number", level_number)
    .eq("status", LevelStatus.Online)
    .limit(1)
    .single();

  if (error) {
    return undefined;
  }

  return data;
}

export async function getAllLevels(
  page: number = 1,
  limit: number = 50
): Promise<Level[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select("uuid,level_number,title,description,cover_url,status")
    .order("level_number", { ascending: true })
    .range((page - 1) * limit, page * limit - 1);

  if (error) {
    return [];
  }

  return data;
}

export async function getLevelsByLocale(
  locale: string,
  page: number = 1,
  limit: number = 50
): Promise<Level[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select("uuid,level_number,title,description,cover_url,status")
    .eq("locale", locale)
    .eq("status", LevelStatus.Online)
    .order("level_number", { ascending: true })
    .range((page - 1) * limit, page * limit - 1);

  if (error) {
    return [];
  }

  return data;
}

export async function getMaxLevelNumber(): Promise<number> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select("level_number")
    .eq("status", LevelStatus.Online)
    .order("level_number", { ascending: false })
    .limit(1)
    .single();

  if (error || !data) {
    return 0;
  }

  return data.level_number || 0;
}

export async function getMinLevelNumber(): Promise<number> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select("level_number")
    .eq("status", LevelStatus.Online)
    .order("level_number", { ascending: true })
    .limit(1)
    .single();

  if (error || !data) {
    return 1;
  }

  return data.level_number || 1;
}

export async function getLevels(
  page: number = 1,
  limit: number =2000,
  fields: string = "level_number,title,description,cover_url" // 允许选择字段
): Promise<Level[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(getTableName("levels"))
    .select(fields)
    .eq("status", LevelStatus.Online)
    .order("level_number", { ascending: true })
    .range((page - 1) * limit, page * limit - 1);

  if (error) {
    return [];
  }
  return data as Level[];
} 