import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

// Vite 官方配置文档地址
export default defineConfig({
  // 配置需要使用的插件列表
  plugins: [
    // 提供 Vue 单文件组件（.vue）编译支持的官方插件
    vue(),
    // 支持在 <script setup> 中直接使用 name 属性定义组件名
    VueSetupExtend()
  ],
  // 配置模块解析相关选项
  resolve: {
    // 配置路径别名
    alias: {
      // 将 '@' 指向项目根目录下的 src 文件夹，方便使用绝对路径引入
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  // 开发服务器相关配置
  server: {
    // 监听所有地址（便于局域网/容器访问）
    host: true,
    // 指定开发服务器启动的端口号，默认是5173，这里设置为80，方便在局域网中访问即无需写端口号
    port: 80
  }
})
