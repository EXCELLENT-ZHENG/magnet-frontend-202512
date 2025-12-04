<template>
  <div class="login-container">
    <div class="logo">
        <img src="@/assets/Magnet.jpg" alt="Magnet Logo" class="logo-image" />
    </div>
    <form @submit.prevent="handleLogin">
      <input v-model="username" placeholder="メールアドレス" />
      <input v-model="password" type="password" placeholder="パスワード" />
      <div class="button-group">
        <button type="submit">ログイン</button>
        <button type="button" @click="clearForm">クリア</button>
      </div>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { login } from '@/api/auth'

const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()
const authStore = useAuthStore()

const isPasswordValid = (pw) => {
  return pw.length >= 9 && /[a-zA-Z]/.test(pw) && /[0-9]/.test(pw)
}

const handleLogin = async () => {
  if (!isPasswordValid(password.value)) {
    error.value = 'パスワードは9文字以上で、英字と数字を含めてください'
    return
  }

  try {
    const res = await login(username.value, password.value)
    authStore.setAuth(res.data.token, res.data.user)

    localStorage.setItem('empNumber', res.data.user.empNumber)
    localStorage.setItem('authorityLevel', res.data.user.authorityLevel)

    if (Number(res.data.user.loginflg) === 0) {
      router.push({ name: 'ChangePassword' })
    } else {
      router.push({ name: 'EmployeeList' })
    }
  } catch (e) {
    error.value = 'ログインに失敗しました'
  }
}

const clearForm = () => {
  username.value = ''
  password.value = ''
  error.value = ''
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 80px auto;
  padding: 30px;
  border: 1px solid #ccc;
  border-radius: 12px;
  text-align: center;
}
input {
  display: block;
  width: 80%;
  margin: 12px auto;
  padding: 10px;
}
.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 16px;
}
button {
  width: 100px;
  padding: 8px 0;
  font-size: 14px;
  cursor: pointer;
}
.error {
  color: red;
}

.logo-image { 
  height: 90px; 
}
</style>
