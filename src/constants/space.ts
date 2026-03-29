// 空间级别枚举
export const SPACE_LEVEL_ENUM = {
  COMMON: 0,
  PROFESSIONAL: 1,
  FLAGSHIP: 2,
} as const

// 空间级别文本映射
export const SPACE_LEVEL_MAP: Record<number, string> = {
  0: '普通版',
  1: '专业版',
  2: '旗舰版',
}

// 空间级别选项映射
export const SPACE_LEVEL_OPTIONS = Object.keys(SPACE_LEVEL_MAP).map((key) => {
  const value = Number(key) // Convert string key to number
  return {
    label: SPACE_LEVEL_MAP[value],
    value,
  }
})

// 空间级别默认值映射
export const SPACE_LEVEL_DEFAULTS: Record<number, { maxSize: number; maxCount: number }> = {
  0: { maxSize: 100 * 1024 * 1024, maxCount: 100 }, // 普通版：100MB, 100个
  1: { maxSize: 1000 * 1024 * 1024, maxCount: 1000 }, // 专业版：1000MB, 1000个
  2: { maxSize: 10000 * 1024 * 1024, maxCount: 10000 }, // 旗舰版：10000MB, 10000个
}
