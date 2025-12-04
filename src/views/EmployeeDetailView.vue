<template>
  <div class="employee-detail">
    <h2>社員情報照会</h2>
    <div v-if="employee">
      <table>
        <tr>
          <th>社員番号</th>
          <td>{{ employee.empNumber }}</td>
        </tr>
        <tr>
          <th>名前（漢字）</th>
          <td>{{ employee.nameKanji }}</td>
        </tr>
        <tr>
          <th>名前（カナ）</th>
          <td>{{ employee.nameKana }}</td>
        </tr>
        <tr>
          <th>名前（英字）</th>
          <td>{{ employee.nameEng }}</td>
        </tr>
        <tr>
          <th>生年月日</th>
          <td>{{ employee.birthday }}</td>
        </tr>
        <tr>
          <th>性別</th>
          <td>{{ employee.gender }}</td>
        </tr>
        <tr>
          <th>国籍</th>
          <td>{{ employee.nationality }}</td>
        </tr>
        <tr>
          <th>メールアドレス</th>
          <td>{{ employee.email }}</td>
        </tr>
        <tr>
          <th>郵便番号</th>
          <td>{{ employee.zipCode }}</td>
        </tr>
        <tr>
          <th>住所</th>
          <td>{{ employee.address }}</td>
        </tr>
        <tr>
          <th>電話番号</th>
          <td>{{ employee.phone }}</td>
        </tr>
        <tr>
          <th>入職日</th>
          <td>{{ employee.joinDate }}</td>
        </tr>
        <tr>
          <th>退職日</th>
          <td>{{ employee.retirementDate }}</td>
        </tr>
        <tr>
          <th>雇用形態</th>
          <td>{{ employee.employmentType }}</td>
        </tr>
        <tr>
          <th>健康保険番号</th>
          <td>{{ employee.healthInsuranceNo }}</td>
        </tr>
        <tr>
          <th>健康保険取得日</th>
          <td>{{ employee.healthInsuranceStartDate }}</td>
        </tr>
        <tr>
          <th>厚生年金番号</th>
          <td>{{ employee.pensionNo }}</td>
        </tr>
        <tr>
          <th>厚生年金取得日</th>
          <td>{{ employee.pensionStartDate }}</td>
        </tr>
        <tr>
          <th>雇用保険番号</th>
          <td>{{ employee.employmentInsuranceNo }}</td>
        </tr>
        <tr>
          <th>雇用保険取得日</th>
          <td>{{ employee.employmentInsuranceStartDate }}</td>
        </tr>
        <tr>
          <th>扶養親族証明書提出</th>
          <td>{{ employee.dependentCertificate }}</td>
        </tr>
        <tr>
          <th>在留カード番号</th>
          <td>{{ employee.residenceCardNo }}</td>
        </tr>
        <tr>
          <th>マイナンバーカード番号</th>
          <td>{{ employee.myNumberCardNo }}</td>
        </tr>
        <tr>
          <th>緊急連絡者</th>
          <td>{{ employee.emergencyContactName }}</td>
        </tr>
        <tr>
          <th>緊急連絡先</th>
          <td>{{ employee.emergencyContactPhone }}</td>
        </tr>
        <tr>
          <th>緊急連絡者（続柄）</th>
          <td>{{ employee.emergencyContactRelation }}</td>
        </tr>
      </table>
    </div>
    <div v-else>
      <p>社員情報が見つかりませんでした。</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const employee = ref(null)

const fetchEmployeeDetail = async (empNumber) => {
  try {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('ログイン情報がありません。再ログインしてください')
      return
    }

    const res = await axios.get(`/api/employee/${empNumber}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    employee.value = res.data
  } catch (error) {
    console.error('社員情報の取得に失敗しました', error)
  }
}

onMounted(() => {
  const empNumber = route.query.id
  if (empNumber) {
    fetchEmployeeDetail(empNumber)
  }
})
</script>

<style scoped>
.employee-detail table {
  width: 100%;
  border-collapse: collapse;
}

.employee-detail th, .employee-detail td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

.employee-detail th {
  width: 200px;
  background-color: #f0f0f0;
}
</style>
