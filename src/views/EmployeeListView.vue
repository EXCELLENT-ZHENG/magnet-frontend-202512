<template>
  <div class="app-container">
    <!-- 共通ヘッダー -->
    <header class="header">
      <div class="logo">
        <img src="@/assets/Magnet.jpg" alt="Magnet Logo" class="logo-image" />
      </div>
      <div class="header-buttons">
        <div class="notification-wrapper" ref="notificationRef">
          <button @click="toggleNotificationList">お知らせ</button>
          <span v-if="hasUnreadNotifications" class="notification-dot"></span>
        </div>
        <button @click="changePassword">パスワード変更</button>
        <button @click="logout">ログアウト</button>

        <div v-if="showNotificationList" class="notification-list">
          <ul>
            <li v-for="(notice, index) in notifications" :key="index" :class="{ unread: !notice.read }">
              {{ notice.message }}
            </li>
          </ul>
        </div>
      </div>
    </header>
    <!-- 主体区域 -->
    <div class="main">
        <!-- ナビゲーション -->
        <nav class="sidebar">
          <!-- 社員情報 -->
          <div>
            <button @click="toggleSubMenu('employee')">社員情報管理 》</button>
            <div class="sub-menu" v-if="activeMenu === 'employee'">
              <button v-if="isAdmin" @click="goToShinkiTouroku">新入社員情報登録</button>
              <button v-if="isAdmin" @click="goToShainKensaku">社員情報検索・一覧</button>
              <button @click="goToShainJouhou">社員情報詳細・修正</button>
            </div>
          </div>
          <!-- 勤怠管理 -->
          <div>
            <button @click="toggleSubMenu('kintai')">勤怠管理 》</button>
            <div v-if="activeMenu === 'kintai'" class="sub-menu">
              <button @click="goToNewKintai">勤務表新規</button>
              <button @click="goToKintaiSearch">勤務表検索</button>
              <button @click="goToKintaiEdit">勤務表改修</button>
            </div>
          </div>
          <!-- 経費申請 -->
          <div>
            <button @click="toggleSubMenu('keihi')">経費管理 》</button>
            <div v-if="activeMenu === 'keihi'" class="sub-menu">
              <button @click="goToNewKoutsuuhi">新規交通費申請</button>
              <button @click="goToKoutsuuhiSearch">交通費検索</button>
              <button @click="goToNewReikin">新規立替金申請</button>
              <button @click="goToReikinSearch">立替金検索</button>
            </div>
          </div>
        </nav>
      <!-- コンテンツ -->
      <div class="content">
        <!-- 社員情報照会内容 -->
        <div v-if="showEmployeeDetail">
          <h2>社員情報
            <!-- <button @click="toggleEditMode">
              {{ isEditMode ? '保存' : '修正' }}
            </button> -->
            <button @click="goToEditPage(employee.empNumber)">
              修正
            </button>
          </h2>
          <div class="employee-detail-grid">
            <div class="section-header">ログイン情報</div>
            <div class="field"><label>社員番号</label><span>{{ employee.empNumber }}</span></div>
            <div class="field"><label>メールアドレス</label><span>{{ employee.mailAddress }}</span></div>
            <div class="field"><label>権限レベル</label><span>{{ getAuthorityLabel(employee.authorityLevel)}}</span></div>
            
            <div class="section-header">基本情報</div>
            <div class="field">
              <label>名前（漢字）</label>
              <span v-if="!isEditMode || !editableFields.name">{{ employee.name }}</span>
              <input
                v-else
                v-model="employee.name"
                type="text"
              />
            </div>
            <div class="field"><label>名前（カナ）</label><span>{{ employee.nameKana }}</span></div>
            <div class="field"><label>名前（英字）</label><span>{{ employee.nameEng }}</span></div>
            <div class="field"><label>生年月日</label><span>{{ employee.birthday }}</span></div>
            <div class="field"><label>性別</label><span>{{ getGender(employee.gender) }}</span></div>
            <div class="field"><label>国籍</label><span>{{ employee.countryId }}</span></div>
            <div class="field"><label>入職日</label><span>{{ employee.hireDate }}</span></div>
            <div class="field"><label>退職日</label><span>{{ employee.resignDate }}</span></div>
            <div class="field"><label>雇用形態</label><span>{{ getEmploymentStatus(employee.employmentStatus) }}</span></div>

            <div class="section-header">個人情報</div>
            <div class="field"><label>郵便番号</label><span>{{ employee.zipCode }}</span></div>
            <div class="field"><label>住所</label><span>{{ employee.address }}</span></div>
            <div class="field"><label>電話番号</label><span>{{ employee.phone }}</span></div>
            <div class="field"><label>緊急連絡者</label><span>{{ employee.ecnName }}</span></div>
            <div class="field"><label>緊急連絡先</label><span>{{ employee.ecnPhone }}</span></div>
            <div class="field"><label>緊急連絡者（続柄）</label><span>{{ employee.relationShip }}</span></div>
          
            <div class="section-header">証明書情報</div>
            <div class="field"><label>扶養親族証明書提出</label>
              <span>{{ getDependentsStatus(employee.dependentsStatus) }}</span>
            </div>
            <div class="field"><label>在留期間</label><span>{{ employee.residencePeriod }}</span></div>
            <div class="field"><label>在留カード取得日</label><span>{{ employee.residenceCardStart }}</span></div>
            <div class="field"><label>在留カード満了日</label><span>{{ employee.residenceCardEnd }}</span></div>
            <div class="field"> 
              <label>健康保険アップロード</label>
              <span>{{ employee.insuranceFile ? 'アップロード済み' : '未アップロード' }}</span>
              <button v-if="employee.insuranceFile" @click="downloadFile('insurance')">ダウンロード</button>
            </div>

            <div class="field"> 
              <label>厚生年金アップロード</label>
              <span>{{ employee.pensionFile ? 'アップロード済み' : '未アップロード' }}</span>
              <button v-if="employee.pensionFile" @click="downloadFile('pension')">ダウンロード</button>
            </div>

            <div class="field"> 
              <label>雇用保険アップロード</label>
              <span>{{ employee.empInsFile ? 'アップロード済み' : '未アップロード' }}</span>
              <button v-if="employee.empInsFile" @click="downloadFile('empIns')">ダウンロード</button>
            </div>

            <div class="field"> 
              <label>在留カードアップロード</label>
              <span>{{ employee.residenceFile ? 'アップロード済み' : '未アップロード' }}</span>
              <button v-if="employee.residenceFile" @click="downloadFile('residence')">ダウンロード</button>
            </div> 
            <div class="button-group">
              <button type="button" @click="goBack" class="button">戻る</button>
            </div>         
          </div>
        </div>
      </div>

      <!-- 検索バー -->
      <div v-if="showEmployeeSearch">
        <div class="employee-search-container">
          <div class="search-bar">
            <input v-model="searchEmpNo" placeholder="社員番号" />
            <input v-model="searchEmpName" placeholder="社員名前" />
            <select v-model="searchGender">
              <option value="">性別</option>
              <option value="0">男性</option>
              <option value="1">女性</option>
              <option value="2">その他</option>
            </select>
            <!-- <input v-model="searchDepartment" placeholder="部署" /> -->
            <select v-model="searchEmploymentStatus">
              <option value="">雇用形態</option>
              <option value="0">正社員</option>
              <option value="1">契約社員</option>
              <option value="2">パート従業員</option>
              <option value="3">個人事業主</option>
              <option value="4">協力会社（BP）</option>
            </select>
            <button @click="search">検索</button>
          </div>

          <!-- 社員情報一覧 -->
          <div v-if="employeeList.length > 0" class="employee-table">
            <table>
              <thead>
                <tr>
                  <th>社員番号</th>
                  <th>名前</th>
                  <th>性別</th>
                  <!-- <th>部署</th> -->
                  <th>雇用形態</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="employee in employeeList" :key="employee.empNumber">
                  <td>{{ employee.empNumber }}</td>
                  <td>{{ employee.name }}</td>
                  <td>{{ getGender(employee.gender) }}</td>
                  <!-- <td>{{ employee.department }}</td> -->
                  <td>{{ getEmploymentStatus(employee.employmentStatus) }}</td>
                  <td>
                    <button @click="viewDetails(employee.empNumber, 'list')">詳細</button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div v-if="employeeList.length === 0 && searchExecuted" class="text-red-500 mt-4">
              検索結果0件です。
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
  import axios from 'axios'
  import { useRouter } from 'vue-router'


  const employee = ref({})
  const router = useRouter()
  const activeMenu = ref('')
  const isAdmin = ref(true) // 実際はログインユーザーの権限から取得
  //const isAdmin = ref(false)

  // onMounted(() => {
  //   const authorityLevel = localStorage.getItem('authorityLevel')
  //   if (authorityLevel === 9) {
  //     isAdmin.value = true
  //   }
  // })
  const showEmployeeSearch = ref(false)
  const showEmployeeDetail = ref(false)
  const searchEmpNo = ref('')
  const searchEmpName = ref('')
  const searchGender = ref('')
  //const searchDepartment = ref('')
  const searchEmploymentStatus = ref('')
  const employeeList = ref([])
  const detailFrom = ref('');

  const goToEditPage = (empNumber) => {
    router.push({ path: `/employees/${empNumber}/edit` });
  }

  onMounted(async () => {
    const empNumber = router.params.empNumber;

    try {
      const response = await axios.get(`/api/employees/${empNumber}`);
      employee.value = response.data;
    } catch (error) {
      console.error('社員情報の取得に失敗しました。', error);
    }
  });

  const toggleSubMenu = (menu) => {
    activeMenu.value = activeMenu.value === menu ? '' : menu
    if (menu !== 'employee') {
      showEmployeeSearch.value = false
      showEmployeeDetail.value = false
    }
  }

  const goBack = () => {
    showEmployeeDetail.value = false;
   if (detailFrom.value === 'list') {
      showEmployeeSearch.value = true;
    } else {
      showEmployeeSearch.value = false;
    }
  };

// const goBack = () => {
//   // 先判断是否有query参数中的检索条件（用一个关键字段判断即可，比如searchEmpNo）
//   if (router.currentRoute.value.query && Object.keys(router.currentRoute.value.query).length > 0) {
//     // 有检索条件，返回到検索・一覧，并带回query
//     router.push({
//       path: '/employee-search',  // 这里替换成实际检索页面路由路径
//       query: router.currentRoute.value.query
//     })
//   } else {
//     // 没有检索条件，直接返回默认页面（比如检索页面，但空白）
//     router.push('/employee-search')  // 也可以跳转到 /main 或其他页面
//   }
// }

  const notificationRef = ref(null)

  const handleClickOutside = (event) => {
    if (
      showNotificationList.value &&
      notificationRef.value &&
      !notificationRef.value.contains(event.target)
    ) {
      showNotificationList.value = false
    }
  }

  const getAuthorityLabel = (level) => {
    level = Number(level)
    switch (level) {
      case 1:
        return '一般ユーザー'
      case 9:
        return '管理者'
    }
  }

  const getEmploymentStatus = (status) => {
    status = Number(status)
    switch (status) {
      case 0:
        return '正社員'
      case 1:
        return '契約社員'
      case 2:
        return 'パート従業員'
      case 3:
        return '個人事業主'
      case 4: 
        return '協力会社（BP）'
    }
  }    

  const getGender = (gender) => {
    gender = Number(gender)
    switch (gender) {
      case 0:
        return '男性'
      case 1:
        return '女性'
      case 2:
        return 'その他'
    }
  }

  const getDependentsStatus = (dependentsStatus) => {
    dependentsStatus = Number(dependentsStatus)
    switch (dependentsStatus) {
      case 0:
        return '未提出'
      case 1:
        return '提出済み'
    }
  }

  const searchExecuted = ref(false)

  const search = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('ログイン情報がありません。再ログインしてください')
        router.push({ name: 'Login' })
        return
      }
      const res = await axios.get('/api/employees', {
        params: {
          empNumber: searchEmpNo.value,
          name: searchEmpName.value,
          gender: searchGender.value,
          // department: searchDepartment.value,
          employmentStatus: searchEmploymentStatus.value
          // page: 1,
          // size: 50
        },
        headers: {
          Authorization: `Bearer ${token}` 
        }
      })
      //employees.value = res.data.records
      //employeeList.value = res.data.records || []
      employeeList.value = res.data

      searchExecuted.value = true
      showEmployeeDetail.value = false
    } catch (e) {
      if (e.response && e.response.status === 403) {
        alert('アクセスが拒否されました。再ログインしてください')
        router.push({ name: 'Login' })
      } else {
        console.error('社員一覧の取得に失敗しました', e)
      }
    }
  }

  const viewDetails = async (empNumber, from) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/employees/${empNumber}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      employee.value = response.data;
      showEmployeeDetail.value = true;
      showEmployeeSearch.value = false;

      detailFrom.value = from;
    } catch (error) {
      console.error('社員詳細情報取得エラー:', error);
      alert('社員詳細情報の取得に失敗しました。');
    }
  };




  const showNotificationList = ref(false)
  const notifications = ref([
    { message: '新しい社員が登録されました', read: false },
    { message: '勤怠表の締切が近づいています', read: true },
    { message: '経費申請が承認されました', read: false },
  ])

  const toggleNotificationList = () => {
    showNotificationList.value = !showNotificationList.value
    // 通知一覧を開いたら全て既読にする（オプション）
    if (showNotificationList.value) {
      // 通知一覧を開いたら全て既読にする
      notifications.value.forEach(notice => notice.read = true)
    }
  }

  

  onMounted(() => {
    document.addEventListener('click', handleClickOutside)

  //   if (query && Object.keys(query).length > 0) {
  //   // 把query参数赋给搜索条件变量
  //   searchEmpNo.value = query.empNumber || ''
  //   searchEmpName.value = query.name || ''
  //   searchGender.value = query.gender || ''
  //   searchEmploymentStatus.value = query.employmentType || ''
    
  //   // 执行检索
  //   search()
  // }
  })

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
  })

  const hasUnreadNotifications = computed(() =>
    notifications.value.some(notice => !notice.read)
  )

  const changePassword = () => router.push({ name: 'ChangePassword' })
  const logout = () => {
    localStorage.removeItem('token')
    router.push({ name: 'Login' })
  }

  // 社員情報メニュー
  const goToShinkiTouroku = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'NewEmployeeRegistration' })
  }
  const goToShainKensaku = () => {
    searchEmpNo.value = ''
    searchEmpName.value = ''
    //employees.value = []
    employeeList.value = []
    showEmployeeSearch.value = true
    showEmployeeDetail.value = false
  }
  const goToShainJouhou  = async () =>  {
    showEmployeeSearch.value = false
    showEmployeeDetail.value = true

    const empNumber = localStorage.getItem('empNumber')
    if (!empNumber) {
      alert('ログイン情報が見つかりません。再ログインしてください。')
      router.push({ name: 'Login' })
      return
    }

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('ログイン情報がありません。再ログインしてください')
        router.push({ name: 'Login' })
        return
      }

      const res = await axios.get(`/api/employees/${empNumber}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })


      employee.value = res.data
    } catch (error) {
      console.error('社員情報読み込み失敗:', error)
      alert('社員情報の取得に失敗しました')
    }
  }
    
  // ファイルをダウンロード
  const downloadFile = async (fileType) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('ログイン情報がありません。再ログインしてください')
        router.push({ name: 'Login' })
        return
      }

      //const url = `/api/employees/${employee.value.empNumber}/download?type=${fileType.toUpperCase()}`

      // ファイルタイプに応じたAPIエンドポイントを決定
      let url = ''
      switch (fileType) {
        case 'insurance':
          url = `/api/employees/${employee.value.empNumber}/insurance`
          break
        case 'pension':
          url = `/api/employees/${employee.value.empNumber}/pension`
          break
        case 'empIns':
          url = `/api/employees/${employee.value.empNumber}/empins`
          break
        case 'residence':
          url = `/api/employees/${employee.value.empNumber}/residence`
          break
        default:
          alert('不明なファイルタイプです')
          return
      }


      // ファイルをバイナリとして取得
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        responseType: 'blob' // バイナリデータを受け取るために必要
      })

      // ダウンロード用のURLを生成
      const blob = new Blob([response.data])
      const downloadUrl = window.URL.createObjectURL(blob)

      // aタグを動的に作成し、ダウンロードを実行
      const link = document.createElement('a')
      link.href = downloadUrl
      // 適切なファイル名を設定
      link.download = `${fileType}_file_${employee.value.empNumber}.pdf`
      document.body.appendChild(link)
      link.click()

      // ダウンロード後、aタグを削除しURLを解放
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (error) {
      console.error('ファイルのダウンロードに失敗しました', error)
      alert('ファイルのダウンロードに失敗しました。再度お試しください。')
    }
  }



  // 勤怠管理メニュー
  const goToNewKintai = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'KintaiCreate' })
  }
  const goToKintaiSearch = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'KintaiSearch' })
  }
  const goToKintaiEdit = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'KintaiEdit' })
  }

  // 経費申請メニュー
  const goToNewKoutsuuhi = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'KoutsuuhiCreate' })
  }
  const goToKoutsuuhiSearch = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'KoutsuuhiSearch' })
  }
  const goToNewReikin = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'ReikinCreate' })
  }
  const goToReikinSearch = () => {
    showEmployeeSearch.value = false
    router.push({ name: 'ReikinSearch' })
  }
  </script>

  <style scoped>
  .app-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .header {
    height: 50px;
    background-color: #f8f8f8;
    padding: 5px 20px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .logo-image { 
    height: 60px; 
  }
  .header-buttons {
    display: flex;
    gap: 6px;
  }
  .header-buttons button {
    padding: 4px 6px;
    font-size: 11px;
  }
  .main {
    flex: 1;
    display: flex;
  }
  .sidebar {
    width: 200px;
    background-color: #eee;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .sidebar > div {
    display: flex;
    flex-direction: column;
  }
  .sidebar button {
    margin-bottom: 5px;
  }
  .sub-menu {
    padding-left: 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sub-menu button {
    font-size: 13px;
    padding: 6px 12px;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 4px;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  .sub-menu button:hover {
    background-color: #0056b3;
  }
  .content {
    flex: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
  }
  .search-bar {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
  }
  .search-bar input {
    padding: 6px;
    height: 25px;
  }
  .search-bar button {
    padding: 0 12px;
    height: 38px;
    font-size: 14px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th, td {
    border: 1px solid #ccc;
    padding: 8px;
    text-align: left;
  }

  .notification-wrapper {
    position: relative;
    display: inline-block;
  }

  .notification-dot {
    position: absolute;
    top: 0;
    right: 0;
    background: red;
    border-radius: 50%;
    width: 10px;
    height: 10px;
  }

  .notification-list {
    position: absolute;
    right: 20px;
    top: 60px;
    background: #fff;
    border: 1px solid #ccc;
    padding: 10px;
    width: 250px;
    z-index: 1000;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
  }

  .notification-list ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .notification-list li {
    padding: 8px;
    border-bottom: 1px solid #eee;
  }

  .notification-list li.unread {
    font-weight: bold;
    background-color: #f9f9f9;
  }

  .employee-detail-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px 24px; 
    padding: 16px;
  }

  .field {
    display: flex;
    flex-direction: column;
    font-size: 14px;
  }

  .field label {
    font-weight: bold;
    margin-bottom: 4px;
  }

  .field span {
    background-color: #f9f9f9;
    padding: 4px 8px;
    border-radius: 4px;
    word-break: break-word;
  }

  .employee-detail-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 800px;
    margin: auto;
  }

  .section-header {
    font-size: 1.1rem;
    font-weight: bold;
    background-color: #f0f0f0;
    padding: 6px 12px;
    border-left: 5px solid #007BFF;
    margin-top: 20px;
  }

  .field {
    display: flex;
    justify-content: space-between;
    padding: 4px 12px;
    border-bottom: 1px solid #ddd;
  }

  .field label {
    font-weight: bold;
    flex: 1;
  }

  .field span {
    flex: 2;
  }

  .section-header {
    grid-column: 1 / -1; 
    font-weight: bold;
    font-size: 16px;
    padding: 10px 0;
    margin-top: 20px;
    border-bottom: 2px solid #ccc;
    background-color: #f5f5f5;
  }

  .employee-detail-grid {
    display: grid;
    grid-template-columns: 1fr 1fr; 
    gap: 10px 20px;
  }

  .field {
    display: flex;
    flex-direction: column;
    padding: 5px 0;
  }
  .field label {
    font-weight: bold;
    margin-bottom: 2px;
  }

  .search-bar input, .search-bar select {
    margin-right: 10px;
    padding: 5px;
  }
  .search-bar button {
    padding: 5px 10px;
  }
  .employee-table table {
    width: 100%;
    border-collapse: collapse;
  }
  .employee-table th, .employee-table td {
    border: 1px solid #ccc;
    padding: 8px;
  }

.employee-search-container {  
  width: 900px;       /* 设置一个固定或最大宽度 */
  margin: 0 auto;  
}

.search-bar {
  width: 600px;
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.employee-table {
  width: 600px;
  overflow-x: auto;
}
</style>
