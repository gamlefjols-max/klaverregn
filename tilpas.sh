#!/usr/bin/env bash
# tilpas.sh - lægger ikon, liggende skærm, fuld skærm og versionsnummer ind i Android-projektet
set -euo pipefail
APP=android/app; RES=$APP/src/main/res; V=${1:-1}
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do cp icons/$d/*.png $RES/mipmap-$d/; done
rm -rf $RES/mipmap-anydpi-v26
find $RES -name splash.png -exec cp icons/splash.png {} \;
cp android-filer/MainActivity.java $APP/src/main/java/dk/gamlefjols/klaverregn/MainActivity.java
sed -i 's/<activity/<activity android:screenOrientation="sensorLandscape"/' $APP/src/main/AndroidManifest.xml
sed -i "s/versionCode 1$/versionCode $V/; s/versionName \"1.0\"/versionName \"1.$V\"/" $APP/build.gradle
grep -q 'sensorLandscape' $APP/src/main/AndroidManifest.xml
grep -q "versionCode $V$" $APP/build.gradle
# samme nøgle hver gang, så nye versioner kan installeres oven i den gamle
mkdir -p ~/.android && cp android-filer/debug.keystore ~/.android/debug.keystore
