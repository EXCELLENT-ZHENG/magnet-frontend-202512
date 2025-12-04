<template>
  <div class="password-container">
    <h2 class="title">パスワード変更</h2>
    <form @submit.prevent="submit">
      <div class="form-row">
        <label for="currentPassword">元パスワード：</label>
        <input type="password" id="currentPassword" v-model="form.currentPassword" required />
      </div>
      <div class="form-row">
        <label for="newPassword">新パスワード：</label>
        <input type="password" id="newPassword" v-model="form.newPassword" required />
      </div>
      <div class="form-row">
        <label for="confirmPassword">新パスワード（確認）</label>
        <input type="password" id="confirmPassword" v-model="form.confirmPassword" required />
      </div>
      <div class="button-group">
        <button type="submit">確認</button>
        <button type="button" @click="cancel">キャンセル</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const submit = async () => {
  if (form.value.newPassword !== form.value.confirmPassword) {
    alert('新パスワードが一致しません')
    return
  }
  try {
    const token = localStorage.getItem('token')
    await axios.post('/api/auth/change-password', form.value, {
      headers: {
         // Authorization: `Bearer ${token}`
         Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
        }
      })
    alert('パスワードが変更されました')
    router.push({ name: 'EmployeeList' })
  } catch (error) {
    console.error(error)
    alert('パスワード変更に失敗しました')
  }
}

const cancel = () => {
  router.push({ name: 'EmployeeList' })
}
</script>

<style scoped>
.password-container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
}
.title {
  text-align: center;
  margin-bottom: 12px;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.form-row label {
  width: 140px;
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
  line-height: 34px;
}
input {
  flex: 1;
  padding: 6px;
  height: 25px;
  font-size: 14px;
}
.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}
button {
  padding: 8px 16px;
  font-size: 14px;
  height: 38px;
  width: 150px; 
}
</style>
