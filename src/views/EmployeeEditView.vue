<template>
  <div class="app-container">
    <h2>社員情報修正</h2>
    <!-- 社員情報編集フォーム -->
    <form @submit.prevent="save">
      <div class="employee-detail-grid">
        <!-- ログイン情報セクション -->
        <div class="section-header">ログイン情報</div>
        <div class="field">
          <label>社員番号</label>
          <span>{{ employee.empNumber }}</span>
        </div>
        <div class="field">
          <label>メールアドレス</label>
          <input v-model="employee.mailAddress" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>権限レベル</label>
          <select v-model="employee.authorityLevel" :disabled="!isAdmin">
            <option value="1">一般社員</option>
            <option value="9">管理者</option>
          </select>
        </div>

        <!-- 基本情報セクション -->
        <div class="section-header">基本情報</div>
        <div class="field">
          <label>名前（漢字）</label>
          <input v-model="employee.name" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>名前（カナ）</label>
          <input v-model="employee.nameKana" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>名前（英字）</label>
          <input v-model="employee.nameEng" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>生年月日</label>
          <input type="date" v-model="employee.birthday" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>性別</label>
          <select v-model="employee.gender" :disabled="!isAdmin">
            <option value="0">男性</option>
            <option value="1">女性</option>
            <option value="2">その他</option>
          </select>
        </div>
        <div class="field">
          <label>国籍</label>
          <input v-model="employee.countryId" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>入職日</label>
          <input type="date" v-model="employee.hireDate" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>退職日</label>
          <input type="date" v-model="employee.resignDate" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>雇用形態</label>
          <select v-model="employee.employmentStatus" :disabled="!isAdmin">
            <option value="0">正社員</option>
            <option value="1">契約社員</option>
            <option value="2">パート従業員</option>
            <option value="3">個人事業主</option>
            <option value="4">協力会社（BP）</option>
          </select>
        </div>

        <!-- 個人情報セクション -->
        <div class="section-header">個人情報</div>
        <div class="field">
          <label>郵便番号</label>
          <input v-model="employee.zipCode" />
        </div>
        <div class="field">
          <label>住所</label>
          <input v-model="employee.address" />
        </div>
        <div class="field">
          <label>電話番号</label>
          <input v-model="employee.phone" />
        </div>
        <div class="field">
          <label>緊急連絡者</label>
          <input v-model="employee.ecnName" />
        </div>
        <div class="field">
          <label>緊急連絡先</label>
          <input v-model="employee.ecnPhone" />
        </div>
        <div class="field">
          <label>緊急連絡者（続柄）</label>
          <input v-model="employee.relationShip" />
        </div>

        <!-- 証明書関連セクション -->
        <div class="section-header">証明書情報</div>
        <div class="field">
          <label>扶養親族証明書提出</label>
          <select v-model="employee.dependentsStatus" :disabled="!isAdmin">
            <option value="0">未提出</option>
            <option value="1">提出済み</option>
          </select>
        </div>
        <div class="field">
          <label>在留期間</label>
          <input v-model="employee.residencePeriod" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>在留カード取得日</label>
          <input type="date" v-model="employee.residenceCardStart" :disabled="!isAdmin" />
        </div>
        <div class="field">
          <label>在留カード満了日</label>
          <input type="date" v-model="employee.residenceCardEnd" :disabled="!isAdmin" />
        </div>

        <!-- ボタンエリア -->
        <div class="button-group">
          <button type="submit" class="button">保存</button>
          <button type="button" class="button" @click="goBack">戻る</button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
// Vueルーターとaxiosのインポート
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

// ルートとルーターの取得
const route = useRoute()
const router = useRouter()

// 社員情報と管理者判定
const employee = ref({})
const isAdmin = ref(false)

// 初期処理：社員情報取得
onMounted(async () => {
  const empNumber = route.params.empNumber
  const authority = localStorage.getItem('authorityLevel')
  isAdmin.value = authority === '9' // 管理者チェック

  try {
    const response = await axios.get(`/api/employees/${empNumber}`)
    employee.value = response.data
  } catch (error) {
    console.error('社員情報の取得に失敗しました。', error)
  }
})

// 保存ボタン押下時の処理
const save = async () => {
  try {
    await axios.put(`/api/employees/${employee.value.empNumber}`, employee.value)
    alert('社員情報を更新しました。')
    router.push('/employees') // 保存後の遷移先を設定
  } catch (error) {
    console.error('保存に失敗しました。', error)
    alert('保存に失敗しました。')
  }
}

// 戻るボタン押下時の処理
const goBack = () => {
  router.back()
}
</script>

<style scoped>
.app-container {
  padding: 20px;
}
.employee-detail-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.section-header {
  font-weight: bold;
  margin-top: 20px;
}
.field {
  display: flex;
  flex-direction: column;
}
.button-group {
  margin-top: 20px;
}
.button {
  margin-right: 10px;
}
</style>
