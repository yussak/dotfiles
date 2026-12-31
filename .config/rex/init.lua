-- 設定の反映
-- rex config reload
-- code ~/.config/rex/init.lua

rex.bind("cmd+k", "com.superlogical.terminal.clear")
rex.bind("shift+cmd+k", "session.switch")

-- ペイン均等にする
rex.bind("shift+cmd+e", "pane.balance")

-- サイドバー
rex.unbind("cmd+/")
rex.bind("cmd+b", "client.sidebar.toggle")
