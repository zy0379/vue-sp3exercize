import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import elementPlus from 'unplugin-element-plus/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver({importStyle: 'scss'})],
    }),
    Components({
      resolvers: [ElementPlusResolver({importStyle: 'scss'})],
    }),
    elementPlus({
      useSource: true,
    }),	
  ],
  css:{
    preprocessorOptions:{
      scss: {
        // 自动导入定制化样式文件进行样式覆盖
        additionalData: `@use "@/assets/index.scss" as *;`
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
