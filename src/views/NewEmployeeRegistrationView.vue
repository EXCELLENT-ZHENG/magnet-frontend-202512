<template>
  <div class="form-container">
    <h2 class="title">新入社員情報登録</h2>
    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-row">
        <label>メールアドレス ＊：</label>
        <input v-model="form.email" type="email" class="input" required />
      </div>
      <div class="form-row">
        <label>パスワード ＊：</label>
        <input v-model="form.password" type="password" class="input" required />
      </div>
      <div class="form-row">
      <label>権限レベル ＊：</label>
        <div class="radio-group">
          <label><input type="radio" value="9" v-model="form.role" /> 管理者</label>
          <label><input type="radio" value="1" v-model="form.role" /> 一般社員</label>
        </div>
      </div>
      <div class="form-row">
        <label>名前（漢字）＊：</label>
        <input v-model="form.nameKanji" class="input" required />
      </div>
      <div class="form-row">
        <label>名前（カナ）：</label>
        <input v-model="form.nameKana" class="input" />
      </div>
      <div class="form-row">
        <label>名前（英字）＊：</label>
        <input v-model="form.nameEnglish" class="input" required />
      </div>
      <div class="form-row">
        <label>生年月日 ＊：</label>
        <input v-model="form.birthDate" type="date" class="input" required />
      </div>
      <div class="form-row">
        <label>性別：</label>
        <div class="radio-group">
          <label><input type="radio" value="0" v-model="form.gender" /> 女性</label>
          <label><input type="radio" value="1" v-model="form.gender" /> 男性</label>
          <label><input type="radio" value="2" v-model="form.gender" /> その他</label>
        </div>
      </div>
      <div class="form-row">
        <label>国籍：</label>
        <input v-model="form.nationality" class="input" required />
      </div>
      <div class="form-row">
        <label>入職日：</label>
        <input v-model="form.joinDate" type="date" class="input" required />
      </div>
      <div class="form-row">
        <label>雇用形態：</label>
        <select v-model="form.employmentType" class="input" required> 
          <option value="0">正社員</option>
          <option value="1">契約社員</option>
          <option value="2">パート従業員</option>
          <option value="3">個人事業主</option>
          <option value="4">協力会社（BP）</option>
        </select>
      </div>
      <div class="form-row">
        <label>扶養親族証明書：</label>
        <div class="radio-group">
          <label><input type="radio" value="0" v-model="form.hasDependentDoc" /> 未提出</label>
          <label><input type="radio" value="1" v-model="form.hasDependentDoc" /> 提出済</label>
        </div>
      </div>
      <!-- 在留期間 -->
      <div class="form-row">
        <label>在留期間：</label>
        <div class="input-with-unit">
          <input v-model="form.residencePeriod" class="input input-with-year" />
        </div>
      </div>
      <div class="form-row">
        <label>在留カード取得日：</label>
        <input v-model="form.residenceCardStart" type="date" class="input" />
      </div>
      <div class="form-row">
        <label>在留カード満了日：</label>
        <input v-model="form.residenceCardEnd" type="date" class="input" />
      </div>
      <!-- 健康保険証アップロード -->
      <div class="form-row">
        <label>健康保険証：</label>      
          <div class="input file-upload">
            <input type="file" @change="handleFileUpload($event, 'insuranceFile')" />
          </div>  
          <span v-if="form.healthInsuranceUploaded === '1'" style="color: green; margin-left: 10px;">✔ ファイル指定済</span>   
      </div>
      <!-- 厚生年金証アップロード -->
      <div class="form-row">
        <label>厚生年金証：</label>
        <div class="input file-upload">
          <input type="file" @change="handleFileUpload($event, 'pensionFile')" />
        </div>
        <span v-if="form.pensionUploaded === '1'" style="color: green; margin-left: 10px;">✔ ファイル指定済</span>
      </div>
      <!-- 雇用保険証アップロード -->
      <div class="form-row">
        <label>雇用保険証：</label>
        <div class="input file-upload">
          <input type="file" @change="handleFileUpload($event, 'empInsFile')" />
        </div>
        <span v-if="form.employmentInsuranceUploaded === '1'" style="color: green; margin-left: 10px;">✔ ファイル指定済</span>
      </div>
      <!-- 在留カードアップロード -->
      <div class="form-row">
        <label>在留カード：</label>
        <div class="input file-upload">
          <input type="file" @change="handleFileUpload($event, 'residenceFile')" />
        </div>
        <span v-if="form.residenceCardUploaded === '1'" style="color: green; margin-left: 10px;">✔ ファイル指定済</span>
      </div>
      <div class="button-group">
        <button type="button" @click="goBack" class="button">戻る</button>
        <button type="submit" class="button">登録</button>
      </div>
    </form>
  </div>
</template>

<script>

  import axios from 'axios'

  export default {
    data() {
      return {
        form: {
          email: '',
          password: '',
          role: '',
          nameKanji: '',
          nameKana: '',
          nameEnglish: '',
          birthDate: '',
          gender: '',
          nationality: '',
          joinDate: '',
          employmentType: '',
          hasDependentDoc: '',
          residencePeriod: '',
          residenceCardStart: '',
          residenceCardEnd: '',
          // アップロード状況
          healthInsuranceUploaded: '0',
          pensionUploaded: '0',
          employmentInsuranceUploaded: '0',
          residenceCardUploaded: '0'
        },
        // 各ファイル保持用
        files: {
          insuranceFile: null,
          pensionFile: null,
          empInsFile: null,
          residenceFile: null
        }
      };
    },

    methods: {
      handleFileUpload(event, field) {
        const file = event.target.files[0];
        if (file) {
          this.files[field] = file;
          // 状態を「ファイル指定済」に自動更新
          const uploadStatusMap = {
            insuranceFile: 'healthInsuranceUploaded',
            pensionFile: 'pensionUploaded',
            empInsFile: 'employmentInsuranceUploaded',
            residenceFile: 'residenceCardUploaded'
          };
          const uploadedField = uploadStatusMap[field];
          if (uploadedField) {
            this.form[uploadedField] = '1';
          }
        };
      },
    
      async handleSubmit() {
        
        // メールアドレス検証
        const emailPattern = /^[\w.-]+@(excellent-tech\.jp|p-excellent-tech\.jp)$/;
        if (!emailPattern.test(this.form.email)) {
          alert('メールアドレスは @excellent-tech.jp または @p-excellent-tech.jp の形式で入力してください');
          return;
        }

        // パスワード検証（英字+数字、9文字以上）
        const password = this.form.password;
        if (password.length < 9 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
          alert('パスワードは英字と数字を含み、9文字以上である必要があります');
          return;
        }

        // 名前（漢字）検証：50文字以内、漢字のみ
        const kanjiPattern = /^[\u4e00-\u9faf]{1,50}$/;
        if (!kanjiPattern.test(this.form.nameKanji)) {
          alert('名前（漢字）は漢字のみ、50文字以内で入力してください');
          return;
        }

        // 名前（カナ）検証：カタカナのみ、50文字以内（任意）
        if (this.form.nameKana && !/^[\u30A0-\u30FF]{1,50}$/.test(this.form.nameKana)) {
          alert('名前（カナ）はカタカナのみ、50文字以内で入力してください');
          return;
        }

        // 名前（英字）検証：英字のみ、50文字以内
        if (!/^[A-Za-z\s]{1,50}$/.test(this.form.nameEnglish)) {
          alert('名前（英字）は英字のみ、50文字以内で入力してください');
          return;
        }

        // 国籍：50文字以内
        if (this.form.nationality.length > 50) {
          alert('国籍は50文字以内で入力してください');
          return;
        }

        // 在留期間：整数または小数
        if (this.form.residencePeriod && !/^\d+(\.\d+)?$/.test(this.form.residencePeriod)) {
          alert('在留期間は整数または小数で入力してください');
          return;
        }

        // 在留カード取得日 < 満了日
        if (this.form.residenceCardStart && this.form.residenceCardEnd) {
          const start = new Date(this.form.residenceCardStart);
          const end = new Date(this.form.residenceCardEnd);
          if (start >= end) {
            alert('在留カード取得日は満了日より前である必要があります');
            return;
          }
        }

        // アップロードファイル形式チェック（PDF, JPG, PNG, SVG）
        const validExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'svg'];
        const checkFileExtension = (file) => {
          if (!file) return true; // 未選択はOK
          const ext = file.name.split('.').pop().toLowerCase();
          return validExtensions.includes(ext);
        };

        const fileErrors = [
          { file: this.files.insuranceFile, label: '健康保険証' },
          { file: this.files.pensionFile, label: '厚生年金証' },
          { file: this.files.empInsFile, label: '雇用保険証' },
          { file: this.files.residenceFile, label: '在留カード' },
        ].filter(f => f.file && !checkFileExtension(f.file));

        if (fileErrors.length > 0) {
          alert(`${fileErrors.map(f => f.label).join('、')}のファイル形式が無効です。PDF, JPG, PNG, SVG形式のみ許可されています`);
          return;
        }

        try {
          const token = localStorage.getItem('token')
          const formData = new FormData();
          for (const key in this.form) {
            formData.append(key, this.form[key]);
          }

          // ファイルも追加
          for (const key in this.files) {
            if (this.files[key]) {
              formData.append(key, this.files[key]);
            }
          }

          await axios.post('/api/employees', formData, {
            headers: {
              'Authorization': `Bearer ${token}`,
            }
          });

          alert('保存しました');
        } catch (err) {
          console.error(err);
          alert('エラーが発生しました');
        }
      },

      goBack() {
        if (window.history.length > 1) {
          this.$router.back();
        } else {
          this.$router.push('/employees'); 
        }
      },
    }   
  }

</script>

<style scoped>
.form-container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
.title {
  text-align: center;
  margin-bottom: 16px;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}
.form-row label {
  width: 140px;
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
  line-height: 34px;
}
.input {
  flex: 1;
  padding: 6px;
  height: 30px;
  font-size: 14px;
}
.input-with-button {
  display: flex;
  width: 100%;
}
.input-with-button .input {
  flex: 1;
}
.history-button {
  margin-left: 8px;
  padding: 4px 6px; 
  font-size: 13px;
  height: 42px;
  background-color: #6b7280;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 80px;
}
.history-button:hover {
  background-color: #4b5563;
}
.year-label {
  margin-left: 8px;
  font-size: 14px;
  align-self: center;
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
  width: 130px;
}
.short-input {
  width: 200px;
  min-width: unset;
}

.input-group {
  display: flex;
  align-items: center;
}

.narrower-input {
  width: 260px;
  min-width: unset;
}

.small-button {
  width: 140px;
  padding: 6px 8px;
  font-size: 13px;
  height: 34px;
  margin-left: 6px;
}

.unit-label {
  margin-left: 6px;
  font-size: 14px;
  line-height: 34px;
  min-width: 20px;
}

.radio-group {
  display: flex;
  gap: 20px;
  align-items: center;
}
.radio-group label {
  font-size: 14px;
}

.form-container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
.title {
  text-align: center;
  margin-bottom: 16px;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}
.form-row label {
  width: 140px;
  font-weight: bold;
  margin-right: 10px;
  font-size: 14px;
  line-height: 34px;
  writing-mode: horizontal-tb;
}
.input {
  flex: 1;
  padding: 6px;
  height: 30px;
  font-size: 14px;
}
.radio-group {
  display: flex;
  gap: 20px;
  align-items: center;
  margin-left: 140px;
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
  width: 130px;
}

.input-with-unit {
  position: relative;
  flex: 1;
} 
 .input-with-year {
  padding-right: 265px;
} 
.input-with-unit::after {
  content: '年';
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  color: #101010;
  font-size: 14px;
}

.file-upload input[type="file"] {
  width: 100%;
}
</style>
