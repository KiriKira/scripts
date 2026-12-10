// Google Drive / Photos 备份流量：单独的「google备份」组（节点选择 / gce-free-HY2 二选一）。
// 组只在这里出现一次，规则也只是域名清单，改名单只动这个文件。
export const requires = ['extraNodes'];
export default [
  { id: 'google-backup', kind: 'domain', values: [
    'drive.google.com', 'drive.usercontent.google.com', 'drive.googleapis.com',
    'www.googleapis.com', 'content.googleapis.com',
    'photos.google.com', 'photos.googleapis.com', 'photoslibrary.googleapis.com',
    'photosdata-pa.googleapis.com', 'backup.googleapis.com', 'datastorage.googleapis.com',
  ], policy: 'google备份' },
];
