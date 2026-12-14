import { h, onMounted, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, type Theme } from 'vitepress'
import PostHeader from './components/PostHeader.vue'
import './style.css'

function syncColorSchemeMeta(isDark: boolean) {
  if (typeof document === 'undefined') return
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'color-scheme'
    document.head.appendChild(meta)
  }
  meta.content = isDark ? 'dark' : 'light'
}

export default {
  extends: DefaultTheme,
  Layout() {
    const { isDark } = useData()

    onMounted(() => {
      syncColorSchemeMeta(isDark.value)
    })

    watch(isDark, (val) => {
      syncColorSchemeMeta(val)
    })

    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(PostHeader),
    })
  },
} satisfies Theme
