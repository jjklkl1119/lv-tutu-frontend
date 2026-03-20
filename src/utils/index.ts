import { saveAs } from 'file-saver'

/**
 * 格式化文件大小
 * @param size
 */
export const formatSize = (size?: number) => {
  if (!size) return '未知'
  if (size < 1024) return size + ' B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(2) + ' KB'
  return (size / (1024 * 1024)).toFixed(2) + ' MB'
}

/**
 * 下载图片
 * @param url 图片下载地址
 * @param fileName 要保存为的文件名
 */
export async function downloadImage(url?: string, fileName?: string){
  if (!url) {
    return
  }
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    // 此时调用 saveAs，fileName 参数一定会生效
    saveAs(blob, fileName);
  } catch (error) {
    console.error('下载失败:', error);
  }
}
