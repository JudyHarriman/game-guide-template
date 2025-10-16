// 用于抓取YouTube播放列表并保存为CSV
// 需要先安装依赖：npm install node-fetch@2 csv-writer

const fetch = require('node-fetch');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

// TODO: 替换为你的API Key和播放列表ID
const API_KEY = 'AIzaSyANuxhf6s6BYMZ2Tc2O1P70GiCXVCMRVP0'; // 在此处填写你的YouTube Data API v3密钥
const PLAYLIST_ID = 'PLEOnLO5L7cCd9GFggh1EZLr_gv8KtzYeO'; // 在此处填写目标播放列表ID

// CSV文件保存路径
const csvWriter = createCsvWriter({
  path: './playlist_videos.csv',
  header: [
    {id: 'uuid', title: 'uuid'},
    {id: 'level_number', title: 'level_number'},
    {id: 'title', title: 'title'},
    {id: 'description', title: 'description'},
    {id: 'cover_url', title: 'cover_url'},
    {id: 'video_url', title: 'video_url'},
    {id: 'locale', title: 'locale'},
    {id: 'time_limit', title: 'time_limit'},
    {id: 'difficulty', title: 'difficulty'},
    {id: 'rewards', title: 'rewards'},
    {id: 'content', title: 'content'},
    {id: 'created_at', title: 'created_at'},
    {id: 'updated_at', title: 'updated_at'},
    {id: 'status', title: 'status'}
  ]
});

// 关卡编号自增计数器
let levelCounter = 1;

// 递归抓取播放列表所有视频信息
async function fetchPlaylistItems(pageToken = '', videos = []) {
  // 构造API请求URL
  const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${PLAYLIST_ID}&key=${API_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.items) {
    console.error('API返回异常:', data);
    return videos;
  }

  // 解析每个视频的信息，增加健壮性判断
  const validItems = data.items.filter(item =>
    item.snippet &&
    item.snippet.title &&
    item.snippet.resourceId &&
    item.snippet.resourceId.videoId &&
    item.snippet.thumbnails &&
    item.snippet.thumbnails.medium &&
    item.snippet.thumbnails.medium.url
  );
  videos.push(...validItems.map(item => {
    const videoId = item.snippet.resourceId.videoId;
    const publishedAt = item.snippet.publishedAt || '';
    return {
      uuid: videoId,
      level_number: levelCounter++,
      title: item.snippet.title,
      description: item.snippet.title || '',
      cover_url: item.snippet.thumbnails.medium.url,
      video_url: `https://www.youtube.com/watch?v=${videoId}`,
      locale: 'en',
      time_limit: 300,
      difficulty: 'easy',
      rewards: 0,
      content: '',
      created_at: publishedAt,
      updated_at: publishedAt,
      status: 'online'
    };
  }));
  // 打印被过滤掉的异常项，便于排查
  data.items.filter(item => !validItems.includes(item)).forEach(item => {
    console.warn('跳过异常数据项:', item);
  });

  // 如果有下一页，递归抓取
  if (data.nextPageToken) {
    return fetchPlaylistItems(data.nextPageToken, videos);
  }
  return videos;
}

// 主函数，抓取并写入CSV
(async () => {
  try {
    const videos = await fetchPlaylistItems();
    await csvWriter.writeRecords(videos);
    console.log('已保存到 playlist_videos.csv');
  } catch (err) {
    console.error('出错:', err);
  }
})(); 