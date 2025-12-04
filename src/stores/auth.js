// import { defineStore } from 'pinia'

// export const useAuthStore = defineStore('auth', {
//   state: () => ({
//     token: localStorage.getItem('token') || null,
//     user: null,
//   }),
//   actions: {
//     setAuth(token, user) {
//       this.token = token
//       this.user = user
//       localStorage.setItem('token', token)
//     },
//     logout() {
//       this.token = null
//       this.user = null
//       localStorage.removeItem('token')
//     }
//   }
// })

import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
  }),
  actions: {
    setAuth(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('token', token)

      axios.defaults.headers['Authorization'] = `Bearer ${token}`
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')

      delete axios.defaults.headers['Authorization']
    }
  }
})
