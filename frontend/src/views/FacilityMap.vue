<!-- src/views/FacilityMap.vue -->
<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import BottomNav from '@/components/BottomNav.vue'

// --------------------- 상태 ---------------------
const mapContainer = ref(null)
const map = ref(null)

const allFacilities = ref([])
const visibleFacilities = ref([])
const selectedFacility = ref(null)

const searchKeyword = ref("헬스장")
const isSheetOpen = ref(true)
const mode = ref("detail")

const kakaoPlaceMarkers = []
const facilityMarkers = []

const favoriteIds = ref(JSON.parse(localStorage.getItem("favoriteFacilityIds") || "[]"))
const favoriteList = computed(() =>
    allFacilities.value.filter(f => favoriteIds.value.includes(f.id))
)

function saveFavorites() {
    localStorage.setItem("favoriteFacilityIds", JSON.stringify(favoriteIds.value))
}

// --------------------- 공공데이터 로드 ---------------------
async function loadAllFacilities() {
    const res = await axios.get('/api/facilities/all')
    allFacilities.value = res.data.facilities || []
}

// --------------------- 거리 계산 ---------------------
function getDistanceMeter(lat1, lng1, lat2, lng2) {
    const R = 6371000
    const dLat = (lat2 - lat1) * (Math.PI / 180)
    const dLng = (lng2 - lng1) * (Math.PI / 180)
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) ** 2
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// --------------------- 시설 필터링 ---------------------
function updateVisibleFacilities() {
    const center = map.value.getCenter()
    const lat = center.getLat()
    const lng = center.getLng()

    const NEAR = 2000
    visibleFacilities.value = allFacilities.value.filter(f => {
        if (!f.lat || !f.lng) return false
        return getDistanceMeter(lat, lng, f.lat, f.lng) <= NEAR
    })

    drawFacilityMarkers()
}

// --------------------- 마커 ---------------------
function clearMarkers(list) {
    list.forEach(m => m.setMap(null))
    list.length = 0
}

function drawFacilityMarkers() {
    clearMarkers(facilityMarkers)

    visibleFacilities.value.forEach(f => {
        const marker = new kakao.maps.Marker({
            position: new kakao.maps.LatLng(f.lat, f.lng),
            map: map.value
        })

        kakao.maps.event.addListener(marker, 'click', () => {
            selectedFacility.value = f
            isSheetOpen.value = true
        })

        facilityMarkers.push(marker)
    })
}

// --------------------- 카카오 장소 검색 ---------------------
async function searchGymsAroundCenter() {
    const REST_KEY = "e0e699d451a1354fe49775ae1bd795f8"

    const center = map.value.getCenter()
    const url = `https://dapi.kakao.com/v2/local/search/keyword.json?query=${encodeURIComponent(
        searchKeyword.value
    )}&x=${center.getLng()}&y=${center.getLat()}&radius=1000`

    const res = await fetch(url, { headers: { Authorization: `KakaoAK ${REST_KEY}` } })
    const data = await res.json()

    clearMarkers(kakaoPlaceMarkers)

    data.documents.forEach(place => {
        const marker = new kakao.maps.Marker({
            position: new kakao.maps.LatLng(place.y, place.x),
            map: map.value
        })

        kakao.maps.event.addListener(marker, 'click', () => {
            selectedFacility.value = {
                id: place.id,
                name: place.place_name,
                addr: place.road_address_name || place.address_name,
                lat: Number(place.y),
                lng: Number(place.x),
            }
            isSheetOpen.value = true
        })

        kakaoPlaceMarkers.push(marker)
    })
}

// --------------------- 내 위치 ---------------------
function goToMyLocation() {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(pos => {
        map.value.setCenter(
            new kakao.maps.LatLng(pos.coords.latitude, pos.coords.longitude)
        )
    })
}

// --------------------- 지도 초기화 ---------------------
onMounted(async () => {
    await loadAllFacilities()

    map.value = new kakao.maps.Map(mapContainer.value, {
        center: new kakao.maps.LatLng(37.5665, 126.9780),
        level: 5,
    })

    kakao.maps.event.addListener(map.value, 'idle', () => {
        updateVisibleFacilities()
        searchGymsAroundCenter()
    })
})

</script>


<template>
    <div class="mobile-container"></div>
    <div class="facility-map-page">

        <!-- 상단 검색바 -->
        <div class="top-bar">
            <div class="search-box">
                <input v-model="searchKeyword" placeholder="사용자 주소 또는 곳 검색 (ex 북구 복현동)"
                    @keyup.enter="searchGymsAroundCenter" />
            </div>

            <!-- 메뉴 버튼 -->
            <button class="top-menu-btn">
                <div class="menu-dot"></div>
                <div class="menu-dot"></div>
                <div class="menu-dot"></div>
            </button>
        </div>

        <!-- 지도 -->
        <div class="map-area">
            <div class="map-container" ref="mapContainer"></div>

            <!-- 내 위치 버튼 -->
            <button class="loc-btn" @click="goToMyLocation">
                📍
            </button>
        </div>

        <!-- 하단 시트 -->
        <div class="bottom-sheet" :style="{ bottom: isSheetOpen ? '100px' : '-200px' }">
            <div class="sheet-header" @click="isSheetOpen = !isSheetOpen">
                <div class="handle"></div>
            </div>

            <div v-if="!selectedFacility">
                <p class="sheet-title">내가 저장한 체육시설</p>
                <p class="sheet-sub">별(★) 누르면 즐겨찾기 등록됩니다.</p>

                <div v-if="favoriteList.length === 0" class="empty">아직 즐겨찾기한 시설이 없어요.</div>
            </div>

            <div v-else>
                <div class="facility-main">
                    <div>
                        <p class="facility-name">{{ selectedFacility.name }}</p>
                        <p class="facility-addr">{{ selectedFacility.addr }}</p>
                    </div>

                    <button class="star" :class="{ active: favoriteIds.includes(selectedFacility.id) }" @click="() => {
                        if (!favoriteIds.includes(selectedFacility.id))
                            favoriteIds.push(selectedFacility.id)
                        else
                            favoriteIds.splice(favoriteIds.indexOf(selectedFacility.id), 1)
                        saveFavorites()
                    }">★</button>
                </div>
            </div>
        </div>

        <BottomNav />
    </div>
</template>
