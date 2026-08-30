// ============================================================
// 荧（Lumine）动态皮肤插件 · Host（独立版 · 可选）
// ------------------------------------------------------------
// 零配置模式请用 client-standalone.js（壁纸与语音已内嵌）。
// 想要原图画质（919×1300 立绘 / 1080×2099 / 545×1000 壁纸）时，
// 把本文件内容粘贴到 code.host、client.js 粘贴到 code.client
// 一起 define/run。客户端会自动检测到本 Host 并切换为
// /lumine-skin/ 路由素材。
// 唯一需要修改的：把 ASSET_DIR 改成素材文件夹在你机器上的
// 绝对路径（Windows 用正斜杠或双反斜杠）。
// ============================================================
const ASSET_DIR = 'D:/projects-py/原始系列皮肤插件/荧动态皮肤插件（独立版）/素材'
const MAX_BYTES = 8 * 1024 * 1024
const ROUTES = [
  { route: '/lumine-skin/wall1.png', file: '荧.png', type: 'image/png' },
  { route: '/lumine-skin/wall2.jpg', file: '荧-壁纸2.jpg', type: 'image/jpeg' },
  { route: '/lumine-skin/wall3.jpg', file: '荧-壁纸3.jpg', type: 'image/jpeg' },
  { route: '/lumine-skin/anemo.mp3', file: '语音-风.mp3', type: 'audio/mpeg' },
  { route: '/lumine-skin/geo.mp3', file: '语音-岩.mp3', type: 'audio/mpeg' },
  { route: '/lumine-skin/electro.mp3', file: '语音-雷.mp3', type: 'audio/mpeg' },
  { route: '/lumine-skin/dendro.mp3', file: '语音-草.mp3', type: 'audio/mpeg' },
  { route: '/lumine-skin/hydro.mp3', file: '语音-水.mp3', type: 'audio/mpeg' },
  { route: '/lumine-skin/pyro.mp3', file: '语音-火.mp3', type: 'audio/mpeg' },
]
const join = (dir, name) => dir.replace(/[\\/]+\s*$/, '') + '/' + name

return {
  apply(ctx) {
    const fs = ctx.get('fs')
    const webServer = ctx.get('webServer')
    if (fs === undefined || webServer === undefined) {
      console.error('lumine-skin: host services fs/webServer unavailable')
      return
    }
    const cleanup = []
    const cache = new Map()
    const load = (file) => {
      if (!cache.has(file)) {
        cache.set(file, (async () => {
          const target = await fs.resolve(join(ASSET_DIR, file))
          return await fs.readBytes(target, undefined, MAX_BYTES)
        })())
      }
      return cache.get(file)
    }
    for (const route of ROUTES) {
      try {
        cleanup.push(webServer.register({
          kind: 'exact',
          path: route.route,
          handler: async (req, res) => {
            try {
              const bytes = await load(route.file)
              res.writeHead(200, {
                'Content-Type': route.type,
                'Content-Length': String(bytes.length),
                'Cache-Control': 'no-cache',
              })
              res.end(bytes)
            } catch (error) {
              console.error('lumine-skin: serve failed', route.file, error)
              if (!res.headersSent) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
              }
              res.end('asset unavailable: ' + route.file)
            }
          },
        }))
      } catch (error) {
        console.error('lumine-skin: route register failed', route.route, error)
      }
    }
    cleanup.push(harness.handle('lumine-urls', () => ({
      walls: ['/lumine-skin/wall1.png', '/lumine-skin/wall2.jpg', '/lumine-skin/wall3.jpg'],
      bursts: ['/lumine-skin/anemo.mp3', '/lumine-skin/geo.mp3', '/lumine-skin/electro.mp3', '/lumine-skin/dendro.mp3', '/lumine-skin/hydro.mp3', '/lumine-skin/pyro.mp3'],
    })))
    cleanup.push(harness.handle('lumine-status', async () => {
      const status = {
        wall1Ok: false, wall2Ok: false, wall3Ok: false, anemoOk: false, geoOk: false, electroOk: false, dendroOk: false, hydroOk: false, pyroOk: false,
        detail: '', voiceText: '元素终临！！', skill: '随机元素爆发',
      }
      for (const route of ROUTES) {
        try {
          const bytes = await load(route.file)
          const ok = bytes !== undefined && bytes.length > 0
          if (route.route.indexOf('wall1') >= 0) status.wall1Ok = ok
          else if (route.route.indexOf('wall2') >= 0) status.wall2Ok = ok
          else if (route.route.indexOf('wall3') >= 0) status.wall3Ok = ok
          else status[route.route.split('/').pop().replace('.mp3', '') + 'Ok'] = ok
        } catch (error) {
          status.detail += String((error && error.message) || error).slice(0, 160) + ' '
        }
      }
      return status
    }))
    cleanup.push(harness.handle('lumine-uninstall', async () => {
      const removed = cleanup.splice(0).map((dispose) => { try { dispose() } catch (e) {} })
      console.log('lumine-skin: host 侧素材路由与 RPC 已全部移除（' + removed.length + ' 项）。插件记录仍存在，如需彻底删除请让 AI 执行 cordis_undefine <插件ID>')
      return { ok: true, removed: removed.length }
    }))
    ctx.effect(() => () => {
      for (const dispose of cleanup.splice(0)) { try { dispose() } catch (e) {} }
    })
  },
}
