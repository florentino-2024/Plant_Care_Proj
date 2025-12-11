# Plant_Care_Proj

# Felhasználói Dokumentáció - PlantCare 

##  Áttekintés
A PlantCare egy digitális növénygondozó asszisztens, amely segít hatékonyan kezelni és monitorozni növényeidet. Felhasználói hitelesítéssel, több nyelvvel (angol és magyar) és reszponzív felülettel, az alkalmazás minden szükséges eszközt kínál a növények egészséges tartásához.

##  Kezdés

### 1. Első hozzáférés
- Amikor első alkalommal látogatod meg az oldalt, a **hitelesítési képernyőt** fogod látni
- Ha már van fiókod, kattints a "Bejelentkezés" gombra
- Új fiók létrehozásához kattints a "Regisztráció" gombra

### 2. Új fiók regisztrálása
1. Kattints a "Regisztráció" gombra
2. Töltsd ki a mezőket:
   - Válassz felhasználónevet (Válassz egy felhasználónevet)
   - Válassz jelszót (Válassz egy jelszót)
   - Jelszó megerősítése (Erősítsd meg a jelszót)
3. Kattints a "Fiók létrehozása" gombra

### 3. Bejelentkezés
1. Add meg a felhasználóneved és jelszavad
2. Kattints a "Bejelentkezés" gombra

## Főbb Funkciók

### Irányítópult
- Áttekintés a növényeidről
- Gyors statisztikák:
  - Összes növény
  - Öntözést igénylő növények
  - Tápoldatozást igénylő növények
- Közelgő feladatok (következő 7 nap)

### Növényeim
- Vizuális lista az összes növényedről
- Szűrők:
  - Összes növény
  - Öntözést igénylő
  - Egészséges
- Keresés név vagy típus szerint
- Kattints bármelyik növényre a részletek megtekintéséhez
### Új Növény Hozzáadása
Töltsd ki az űrlapot:
- **Növény neve**
- **Típus**: Beltéri, Kültéri, Pozsgás, vagy Virágos növény
- **Kép URL** (opcionális)
- **Öntözési gyakoriság** (napokban)
- **Tápoldatozási gyakoriság** (napokban, opcionális)
- **Utolsó öntözés** (dátum)

### Emlékeztetők
- **Értesítések beállítása**:
  - Push értesítések
  - Email
  - Lista jelzés
- **Napi emlékeztető időpontjának** beállítása
- **Beállítások mentése**

### Beállítások
- **Adatkezelés**:
  - Adatok exportálása (JSON biztonsági mentés)
  - Adatok importálása
  - Összes adat törlése
- **Megjelenés**:
  - Sötét/világos mód
  - Dátum formátum (MM/NN/ÉÉÉÉ vagy ÉÉÉÉ.MM.NN)
- **Nyelv**: Angol (EN) vagy Magyar (HU)

## Használati Útmutató

### Növény Hozzáadása
1. Navigálj a **"Add Plant"** (Növény hozzáadása) menüpontra
2. Töltsd ki az összes információt
3. Kattints a **"Add Plant"** (Növény hozzáadása) gombra

### Növény Öntözése
1. Kattints a **növényre** a listában
2. A részletek ablakában kattints a **"Water Plant"** (Növény öntözése) gombra
3. Az utolsó öntözés dátuma automatikusan frissül

### Növény Szerkesztése
1. Nyisd meg a **növény részleteit**
2. Kattints az **"Edit"** (Szerkesztés) gombra
3. A növény eltávolításra kerül, és újra létrehozhatod új információkkal

### Növény Törlése
1. Nyisd meg a **növény részleteit**
2. Kattints a **"Delete"** (Törlés) gombra
3. Erősítsd meg a törlést

### Beállítások Módosítása
1. Navigálj a **"Settings"** (Beállítások) menüpontra
2. Állítsd be a preferenciákat
3. A módosítások **automatikusan mentésre kerülnek**

## Nyelv és Téma

### Nyelv Váltása
- A fejlécben kattints az **EN** (Angol) vagy **HU** (Magyar) gombra
- A teljes felület azonnal lefordul

### Téma Váltása
- Kattints a **hold/nap ikonra** a fejlécben
- Válaszd ki a **világos** vagy **sötét** módot

## Adatmentés

### Adatok Exportálása
1. Menj a **Beállítások → Adatkezelés** menüpontra
2. Kattints az **"Export Data"** (Adatok exportálása) gombra
3. Egy JSON fájl lesz letöltve az összes adatoddal

### Adatok Importálása
1. Menj a **Beállítások → Adatkezelés** menüpontra
2. Kattints az **"Import Data"** (Adatok importálása) gombra
3. Válaszd ki a biztonsági másolat JSON fájlját
4. Az összes adat visszaállításra kerül

## Biztonság

### Kijelentkezés
- Kattints a **kijelentkezés ikonra** (→) a fejlécben
- A bejelentkezési képernyőre kerülsz vissza

### Helyi Adatok
- Az összes adat **helyileg** tárolódik a böngésződben
- **Nincs információ** külső szerverekre küldve
- Használd az **export/import** funkciót adatok átviteléhez eszközök között

## Hibaelhárítás

### Gyakori Problémák

1. **Nem tudok bejelentkezni**
   - Ellenőrizd, hogy a helyes felhasználónevet/jelszót használod-e
   - Győződj meg róla, hogy először létrehoztál egy fiókot

2. **A növények nem jelennek meg**
   - Frissítsd az oldalt (F5)
   - Ellenőrizd, hogy a megfelelő fiókba vagy-e bejelentkezve

3. **Az értesítések nem működnek**
   - Ellenőrizd az értesítési beállításokat
   - Győződj meg róla, hogy a böngésződ engedélyezi az értesítéseket

4. **Adatok elvesztek**
   - Használd a biztonsági mentés fájlt (ha korábban exportáltál)
   - Az adatok felhasználónként különülnek el

### Hasznos Tippek
- **Használj képeket** a növények könnyű azonosításához
- **Állíts be emlékeztetőket**, hogy ne felejts el gondozást
- **Exportálj rendszeresen** biztonsági mentés céljából
- **Használd a szűrőket** gyorsan megtalálni a figyelmet igénylő növényeket

## Kompatibilitás
- **Modern böngészők**: Chrome, Firefox, Safari, Edge
- **Eszközök**: Asztali, tablet és mobil
- **Offline működés**: Internetkapcsolat nélkül is működik betöltés után

## Támogatás
Ez egy statikus webalkalmazás. Támogatás esetén:
- Frissítsd az oldalt, ha problémákat tapasztalsz
- Töröld a böngésző gyorsítótárát, ha szükséges
- Használd az export funkciót rendszeres biztonsági mentéshez

**Tartsd boldoggá és egészségesen a növényeidet a PlantCare segítségével!**
