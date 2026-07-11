-- 合并服务支持页横幅到服务页横幅
-- 保留原服务支持横幅数据，删除重复的服务页横幅后重命名 key
DELETE FROM banners WHERE `key` = 'service';
UPDATE banners SET `key` = 'service' WHERE `key` = 'support';
