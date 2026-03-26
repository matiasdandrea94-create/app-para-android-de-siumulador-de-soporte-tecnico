# 📱 TechDiag Android — Guía de Compilación APK

## Estructura del Proyecto

```
TechDiagApp/
├── index.js                    ← Entry point
├── app.json                    ← Nombre de la app
├── package.json                ← Dependencias
├── babel.config.js
├── metro.config.js
├── android/                    ← Proyecto Android nativo
│   ├── build.gradle
│   ├── settings.gradle
│   ├── gradle.properties
│   └── app/
│       ├── build.gradle
│       └── src/main/
│           ├── AndroidManifest.xml
│           ├── java/com/techdiagapp/
│           │   ├── MainActivity.kt
│           │   └── MainApplication.kt
│           └── res/values/
│               ├── strings.xml
│               └── styles.xml
└── src/
    ├── App.js                  ← Componente raíz
    ├── theme.js                ← Dark/Light mode
    ├── data/
    │   └── problems.js         ← Los 21 problemas técnicos
    ├── screens/
    │   ├── HomeScreen.js       ← Grid de problemas
    │   └── DiagScreen.js       ← Diagnóstico paso a paso
    └── components/
        └── ProblemCard.js      ← Tarjeta de problema
```

---

## ✅ Requisitos Previos

### 1. Java Development Kit (JDK 17)
```bash
# Ubuntu/Debian
sudo apt install openjdk-17-jdk

# Verificar
java -version  # debe decir openjdk 17.x.x
```

### 2. Android Studio + Android SDK
- Descargar desde: https://developer.android.com/studio
- Durante instalación, instalar:
  - Android SDK Platform 34
  - Android SDK Build-Tools 34.0.0
  - Android NDK (Side by side) 25.1.8937393

### 3. Variables de entorno
Agregar a `~/.bashrc` o `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Recargar
source ~/.bashrc
```

### 4. Node.js 18+
```bash
node --version  # debe ser >= 18
```

---

## 🚀 Compilar APK — Paso a Paso

### Paso 1: Instalar dependencias
```bash
cd TechDiagApp
npm install
```

### Paso 2: Instalar AsyncStorage nativo
```bash
npm install @react-native-async-storage/async-storage
```

### Paso 3: Link automático (React Native 0.73+ lo hace automático)
```bash
cd android
./gradlew clean
cd ..
```

### Paso 4: Generar APK de debug (el más fácil)
```bash
cd android
./gradlew assembleDebug
```

El APK se genera en:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Paso 5 (opcional): APK de Release
```bash
# Primero generar keystore
keytool -genkeypair -v -storetype PKCS12 \
  -keystore techdiag-release-key.keystore \
  -alias techdiag \
  -keyalg RSA -keysize 2048 \
  -validity 10000

# Mover a android/app/
mv techdiag-release-key.keystore android/app/

# Editar android/app/build.gradle — sección signingConfigs.release:
# storeFile file('techdiag-release-key.keystore')
# storePassword 'tu_contraseña'
# keyAlias 'techdiag'
# keyPassword 'tu_contraseña'

# Compilar release
cd android && ./gradlew assembleRelease
```

---

## 📲 Instalar APK en Android

### Opción A: Cable USB
```bash
# Habilitar "Opciones de desarrollador" en Android:
# Ajustes → Acerca del teléfono → toca "Número de compilación" 7 veces

# Habilitar "Depuración USB" en Opciones de desarrollador

# Instalar
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Opción B: Transferir archivo
1. Copiar `app-debug.apk` al teléfono (WhatsApp, Google Drive, cable)
2. Abrir el archivo desde el teléfono
3. Permitir "Instalar apps desconocidas" en Ajustes si se pide

---

## 🛠️ Solución de Problemas Comunes

### Error: SDK location not found
```bash
# Crear local.properties en android/
echo "sdk.dir=$HOME/Android/Sdk" > android/local.properties
```

### Error: Gradle Build Failed
```bash
cd android
./gradlew clean
cd ..
npm start --reset-cache
```

### Error: Could not find com.android.tools.build:gradle
```bash
# Verificar que Android Studio esté instalado y el SDK descargado
# En Android Studio: SDK Manager → instalar Build Tools 34.0.0
```

### Error: JAVA_HOME not set
```bash
export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which java))))
echo $JAVA_HOME  # debería mostrar /usr/lib/jvm/java-17-openjdk-...
```

---

## 📋 Características de la App

- **21 problemas técnicos** con diagnóstico paso a paso
- **Dark / Light mode** con persistencia
- **Progreso guardado** con AsyncStorage (equivalente a localStorage)
- **Búsqueda** por título, descripción y tags
- **Filtro por categorías**: Red, Hardware, Software, Seguridad, Rendimiento
- **Estadísticas**: Total, Críticos, Resueltos
- **Reset de progreso** con confirmación
- Compatible con Android 6.0+ (API 23+)

---

## 🔧 Personalización

### Agregar más problemas
Editá `src/data/problems.js` y agregá objetos con la estructura:
```js
{
  id: 'p22',
  cat: 'software',         // red | hardware | software | seguridad | rendimiento
  severity: 'medium',      // critical | medium | low
  icon: '🔧',
  title: 'Título del problema',
  desc: 'Descripción breve.',
  tags: ['Tag1', 'Tag2'],
  time: '~5 min',
  steps: [
    {
      title: 'Paso 1',
      desc: 'Descripción del paso.',
      terminal: 'comando opcional',   // opcional
      actions: ['Funcionó', 'No funcionó']
    }
  ],
  solution: 'Solución si se escala a Nivel 2.'
}
```

### Cambiar colores
Editá `src/theme.js` — modificá los valores en `themes.dark` o `themes.light`.

### Cambiar nombre de la app
- `app.json` → campo `displayName`
- `android/app/src/main/res/values/strings.xml` → `app_name`

---

## 📦 Tamaño estimado del APK
- Debug: ~60–80 MB (incluye herramientas de desarrollo)
- Release: ~15–25 MB (optimizado con Hermes y ProGuard)

---

**TechDiag v2.6 · React Native 0.73 · Android API 23+**
