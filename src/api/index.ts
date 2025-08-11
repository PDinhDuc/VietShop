import axios from 'axios'

const firebase = axios.create({
  baseURL: 'https://vietshop-5dfbd-default-rtdb.asia-southeast1.firebasedatabase.app/',
})

export default firebase
