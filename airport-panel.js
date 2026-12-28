const url = $argument;
$httpClient.get({url: url, headers: {"User-Agent": "clash-verge/2.0"}}, function(err, resp, data) {
  if (err || !resp || !resp.headers) { $done({title: "机场流量", content: "获取失败", icon: "airplane", "icon-color": "#FF3B30"}); return; }
  let info = "";
  for (let k in resp.headers) { if (k.toLowerCase() === "subscription-userinfo") info = resp.headers[k]; }
  if (!info) { $done({title: "机场流量", content: "无流量信息", icon: "airplane", "icon-color": "#FF9500"}); return; }
  let m = {}; info.split(";").forEach(s => { let p = s.trim().split("="); m[p[0]] = parseInt(p[1]); });
  let used = (m.upload + m.download) / 1073741824, total = m.total / 1073741824, left = total - used;
  let exp = new Date(m.expire * 1000), days = Math.ceil((m.expire * 1000 - Date.now()) / 86400000);
  let expStr = exp.getFullYear() + "-" + (exp.getMonth()+1) + "-" + exp.getDate();
  $done({title: "吹雪机场", content: "剩余 " + left.toFixed(2) + " GB / 共 " + total.toFixed(0) + " GB\n已用 " + used.toFixed(2) + " GB\n到期 " + expStr + "（还有 " + days + " 天）", icon: "airplane", "icon-color": left < 2 ? "#FF3B30" : "#34C759"});
});
