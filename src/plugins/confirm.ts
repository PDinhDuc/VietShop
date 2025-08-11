import { createApp, reactive, h, App as VueApp } from 'vue'
import ModalConfirm from '@/components/common/ModalConfirm.vue'

interface ConfirmOptions {
  title?: string
  message: string
}

export default {
  install(app: VueApp) {
    const state = reactive({
      visible: false,
      message: '',
      resolve: (value: boolean) => {}
    })

    const container = document.createElement('div')
    document.body.appendChild(container)

    const modalApp = createApp({
      render() {
        return h(ModalConfirm, {
          visible: state.visible,
          message: state.message,
          onConfirm: () => {
            state.visible = false
            state.resolve(true)
          },
          onCancel: () => {
            state.visible = false
            state.resolve(false)
          }
        })
      }
    })

    modalApp.mount(container)

    app.config.globalProperties.$confirm = {
      show(message: string): Promise<boolean> {
        state.message = message
        state.visible = true
        return new Promise((resolve) => {
          state.resolve = resolve
        })
      }
    }
  }
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $confirm: {
      show(message: string): Promise<boolean>
    }
  }
}
