import type { App } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faUser,
  faCoffee,
  faBars,
  faShoppingCart,
  faPlus,
  faPenToSquare,
  faTrash,
  faEye,
} from '@fortawesome/free-solid-svg-icons'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'

library.add(
  faUser,
  faCoffee,
  faFacebook,
  faBars,
  faShoppingCart,
  faPlus,
  faPenToSquare,
  faTrash,
  faEye,
)

export default function setupFontAwesome(app: App) {
  app.component('font-awesome-icon', FontAwesomeIcon)
}
