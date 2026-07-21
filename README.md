# Restuahmadarridho_Apptest

Aplikasi manajemen user (CRUD) berbasis React Native (Expo). Aplikasi terhubung
ke microservice backend dan punya fitur login, daftar user dengan filter,
halaman detail, serta tambah, ubah, dan hapus user.

## Teknologi

- Expo (React Native) dan TypeScript
- Redux Toolkit, redux-saga, dan redux-thunk (createAsyncThunk)
- redux-persist dan AsyncStorage untuk penyimpanan lokal / offline
- React Navigation (native stack)
- Axios untuk pemanggilan API
- Jest dan React Native Testing Library untuk unit test

## Struktur folder

```
src/
  api/         lapisan HTTP: axios client, interceptor, service per resource
  config/      konstanta (base URL API, storage key)
  components/  komponen UI yang dipakai ulang
  features/
    auth/      authSlice, authSaga, selector
    users/     usersSlice (dengan thunk), usersSaga, selector
  hooks/       useNetworkStatus, useDebouncedValue
  navigation/  RootNavigator, AuthStack, AppStack
  screens/     Login, UserList, UserDetail, UserForm
  store/       konfigurasi store (saga dan persist), typed hooks
  theme/       tema gelap (warna, spacing, tipografi, gradient)
  types/       tipe domain dan API
  utils/       decode jwt, validasi form
```

Tiap lapisan punya satu tanggung jawab. Lapisan API tidak tahu soal Redux,
Redux tidak tahu soal UI, dan tiap layar menyusun komponen yang dipakai ulang.

## Autentikasi

Login mengembalikan accessToken (JWT) di body dan menyetel refresh_token
sebagai cookie httpOnly. Access token disimpan di AsyncStorage dan dikirim lewat
header Authorization pada tiap request. Kalau server membalas 401, aplikasi
otomatis memanggil /auth/refresh lalu mengulang request semula.

Saat membuat user baru, aplikasi sekaligus membuat akun login (username dan
password) lewat endpoint /accounts, jadi user tersebut bisa langsung masuk.

## Hak akses

Admin bisa menambah, mengubah, dan menghapus semua user. User biasa hanya bisa
melihat data dan mengubah profilnya sendiri. Field role hanya bisa diubah oleh
admin supaya user biasa tidak bisa menaikkan hak aksesnya.

## Menjalankan

```
npm install
npx expo start
```

Scan QR dengan Expo Go (Android, SDK 54). Akun demo: admin / admin123.

## Test

```
npm test
npm run typecheck
```

## Build

```
npm install -g eas-cli
eas login
eas build -p android --profile preview
eas build -p ios --profile preview
```

## Backend

API live: https://restuahmadarridho-betest.onrender.com/api

Backend memakai free tier Render, jadi request pertama setelah idle bisa lambat
sekitar 30 sampai 60 detik.
