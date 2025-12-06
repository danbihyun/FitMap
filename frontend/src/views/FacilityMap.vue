<template>
  <div class="facility-map-page">
    <!-- 지도 컨테이너 -->
    <div class="map-area">
      <div class="map-container" ref="mapContainer"></div>

      <!-- 현위치 마커 -->
      <div v-if="userLocation" class="user-location-marker" :style="userLocationStyle">
        <div class="user-location-dot"></div>
      </div>

      <!-- 상단 검색바 (고정) -->
      <div class="top-bar">
        <!-- 뒤로가기 버튼 -->
        <button class="back-btn" @click="goBack" title="뒤로가기">
          <img src="@/assets/icons/arrow-left.svg" alt="뒤로가기" width="20" height="20" />
        </button>

        <div class="search-box">
          <input
            v-model="searchKeyword"
            placeholder="시설명 또는 주소 검색"
            @keyup="handleSearchInput"
            @keyup.enter="triggerSearch"
            @blur="closeSearchSuggestions"
          />
          
          <!-- 검색 자동완성 드롭다운 -->
          <div v-if="showSearchSuggestions && searchSuggestions.length > 0" class="search-suggestions">
            <div
              v-for="(suggestion, idx) in searchSuggestions"
              :key="idx"
              class="suggestion-item"
              @click="selectSuggestion(suggestion)"
            >
              <span class="suggestion-text">{{ suggestion.name }}</span>
              <span v-if="suggestion.address && suggestion.address !== suggestion.name" class="suggestion-address">{{ suggestion.address }}</span>
            </div>
          </div>
        </div>

        <!-- 메뉴 버튼 (토글: 목록보기/지도보기) -->
        <button class="top-menu-btn" @click="toggleViewMode" title="목록보기">
          <div class="menu-dot"></div>
          <div class="menu-dot"></div>
          <div class="menu-dot"></div>
        </button>
      </div>

      <!-- 내 위치 버튼 -->
      <button class="loc-btn" @click="goToMyLocation" title="내 위치" :style="locBtnStyle">
        <img src="@/assets/icons/navigation.svg" alt="내 위치" width="30" height="30" />
      </button>
    </div>

    <!-- 하단 상세정보 시트 (지도 모드) -->
    <div v-if="viewMode === 'map'" class="bottom-sheet" :data-closed="!isSheetOpen" @touchstart="handleSheetTouchStart" @touchmove="handleSheetTouchMove" @touchend="handleSheetTouchEnd">
      <div class="sheet-header" @click="toggleSheet">
        <div class="handle"></div>
      </div>

      <div class="sheet-content"> 
        <!-- 즐겨찾기 리스트 (기본 표시) -->
        <div v-if="!selectedFacility" class="favorites-section">
          <div class="sheet-title">상세보기</div>
          <div class="sheet-sub">별(★) 누르면 즐겨찾기 등록됩니다</div>

          <div v-if="favoriteList.length === 0" class="empty">
            마커를 눌러 시설의 상세 정보를 확인하고, 별(★)을 눌러 즐겨찾기에 추가하세요.
          </div>

          <div v-else class="favorites-list">
            <div
              v-for="fac in favoriteList"
              :key="fac.id"
              class="favorite-item"
              @click="selectFacility(fac)"
            >
              <div class="favorite-name">{{ fac.name }}</div>
              <div class="favorite-addr">{{ fac.addr }}</div>
            </div>
          </div>
        </div>

        <!-- 시설 상세정보 -->
        <div v-else class="facility-detail">
          <div class="facility-main">
            await loadAllFacilities()

            // GPS 위치 먼저 가져오기
            let initialLat = 37.5665
            let initialLng = 126.978

            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  initialLat = pos.coords.latitude
                  initialLng = pos.coords.longitude
                  userLocation.value = { lat: initialLat, lng: initialLng }
                  console.log(`✅ GPS 위치 획득: ${initialLat}, ${initialLng}`)
                },
                (err) => {
                  console.warn('❌ GPS 조회 실패, 기본값(서울)으로 설정:', err.message)
                },
                { enableHighAccuracy: true, timeout: 5000 }
              )
            }

            // Kakao Maps API가 완전히 로드될 때까지 대기
            const waitForKakao = setInterval(() => {
              if (window.kakao && window.kakao.maps) {
                clearInterval(waitForKakao)
                // 지도 초기화
                map.value = new window.kakao.maps.Map(mapContainer.value, {
                  center: new window.kakao.maps.LatLng(initialLat, initialLng),
                  level: 5,
                  draggable: true,
                  scrollwheel: true,
                })

                window.kakao.maps.event.addListener(map.value, 'idle', () => {
                  updateVisibleFacilities()
                  searchGymsAroundCenter()
                })

                window.kakao.maps.event.addListener(map.value, 'click', onMapClick)

                window.kakao.maps.event.addListener(map.value, 'dragend', () => {
                  updateVisibleFacilities()
                })

                updateVisibleFacilities()
                setTimeout(updateLocBtnForSheet, 200)
                window.addEventListener('resize', updateLocBtnForSheet)
                // also listen to bottom-sheet transition end to re-calc position
                const sheet = document.querySelector('.bottom-sheet')
                if (sheet) sheet.addEventListener('transitionend', updateLocBtnForSheet)
              }
            }, 100)
              :class="{ active: isFavorite(fac.id) }"
              @click.stop="toggleFavorite(fac.id, fac)"
            >
              ★
            </button>
          </div>
          <div class="card-addr">{{ fac.addr }}</div>
          <div class="card-gu">{{ fac.gu }}</div>
        </div>
      </div>
    </div>

    <!-- 하단 네비게이션 제거 (지도 전용 화면) -->
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ==================== 상태 ====================
const mapContainer = ref(null)
const map = ref(null)
const viewMode = ref('map') // 'map' | 'list'

// 시설 데이터
const allFacilities = ref([])
const visibleFacilities = ref([])
const selectedFacility = ref(null)

// UI 상태
const searchKeyword = ref()
// start with sheet closed on first run; open only when a marker is selected
const isSheetOpen = ref(false)
// normalize favorite IDs as strings to avoid number/string mismatches
const favoriteIds = ref((JSON.parse(localStorage.getItem('favoriteFacilityIds') || '[]')).map(id => String(id)))

// 마커 관리
const kakaoPlaceMarkers = ref([])
const publicDataMarkers = ref([])

// GPS 및 드래그
const userLocation = ref(null)
const userLocationStyle = computed(() => {
  if (!userLocation.value || !map.value) return { display: 'none' }
  try {
    const point = map.value.project(new window.kakao.maps.LatLng(userLocation.value.lat, userLocation.value.lng))
    return {
      left: point.x + 'px',
      top: point.y + 'px',
      display: 'flex'
    }
  } catch (err) {
    return { display: 'none' }
  }
})

// Bottom Sheet 드래그
const sheetTouchStart = ref(0)
const sheetTouchStartY = ref(0)

// 내 위치 버튼 동적 스타일 (bottom 위치를 바텀시트에 맞춰 조정)
const DEFAULT_LOC_BOTTOM = 80
const LOC_GAP = 16
const locBtnStyle = ref({ bottom: `${DEFAULT_LOC_BOTTOM}px` })
let locUpdaterId = null

function startLocUpdater() {
  if (locUpdaterId) return
  const tick = () => {
    updateLocBtnForSheet()
    locUpdaterId = requestAnimationFrame(tick)
  }
  locUpdaterId = requestAnimationFrame(tick)
}

function stopLocUpdater() {
  if (!locUpdaterId) return
  cancelAnimationFrame(locUpdaterId)
  locUpdaterId = null
}

// 검색 자동완성
const searchSuggestions = ref([])
const showSearchSuggestions = ref(false)
let searchSuggestionsTimeout = null

// ==================== 계산된 속성 ====================
const favoriteList = computed(() =>
  allFacilities.value.filter(f => favoriteIds.value.includes(String(f.id)))
)

// ==================== 유틸리티 함수 ====================
function isFavorite(facilityId) {
  return favoriteIds.value.includes(String(facilityId))
}

function toggleFavorite(facilityId, facilityObj = null) {
  const idStr = String(facilityId)
  const idx = favoriteIds.value.indexOf(idStr)
  if (idx === -1) {
    // add
    favoriteIds.value.push(idStr)

    // if this facility is not part of allFacilities (e.g. kakao search result),
    // add the full object so it appears in favoriteList
    const exists = allFacilities.value.some(f => String(f.id) === idStr)
    if (!exists && facilityObj) {
      allFacilities.value.push(facilityObj)
    }
  } else {
    // remove
    favoriteIds.value.splice(idx, 1)
  }
  saveFavorites()
}

function saveFavorites() {
  localStorage.setItem('favoriteFacilityIds', JSON.stringify(favoriteIds.value))
}

function getDistanceMeter(lat1, lng1, lat2, lng2) {
  const R = 6371000
  const toRad = (deg) => deg * (Math.PI / 180)
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function updateVisibleFacilities() {
  if (!map.value) return

  const center = map.value.getCenter()
  const lat = center.getLat()
  const lng = center.getLng()
  const RADIUS = 2000 // 2km

  visibleFacilities.value = allFacilities.value.filter(f => {
    if (!f.lat || !f.lng) return false
    return getDistanceMeter(lat, lng, f.lat, f.lng) <= RADIUS
  })

  drawFacilityMarkers()
}

function clearMarkers(markerArray) {
  markerArray.forEach(m => m.setMap(null))
  markerArray.length = 0
}

function drawFacilityMarkers() {
  clearMarkers(publicDataMarkers.value)

  visibleFacilities.value.forEach(facility => {
    const marker = new window.kakao.maps.Marker({
      position: new window.kakao.maps.LatLng(facility.lat, facility.lng),
      title: facility.name,
      map: map.value,
      image: getFacilityMarkerImage(facility),
    })

    window.kakao.maps.event.addListener(marker, 'click', () => {
      selectFacility(facility)
    })

    publicDataMarkers.value.push(marker)
  })
}

function getFacilityMarkerImage(facility) {
  const isFav = isFavorite(facility.id)
  const imageSrc = isFav
    ? 'https://t1.daumcdn.net/localimg/localimages/07/2018/pc/img/marker_spot_red.png'
    : 'https://t1.daumcdn.net/localimg/localimages/07/2018/pc/img/marker_spot_blue.png'

  const imageSize = new window.kakao.maps.Size(24, 35)
  const imageOption = { offset: new window.kakao.maps.Point(12, 35) }

  return new window.kakao.maps.MarkerImage(imageSrc, imageSize, imageOption)
}

async function searchGymsAroundCenter() {
  if (!map.value) return

  const REST_KEY = 'e0e699d451a1354fe49775ae1bd795f8'
  const center = map.value.getCenter()
  const url = `https://dapi.kakao.com/v2/local/search/keyword.json?query=${encodeURIComponent(
    searchKeyword.value || '헬스장'
  )}&x=${center.getLng()}&y=${center.getLat()}&radius=1000&size=15`

  try {
    const res = await fetch(url, {
      headers: { Authorization: `KakaoAK ${REST_KEY}` },
    })
    const data = await res.json()

    clearMarkers(kakaoPlaceMarkers.value)

    data.documents?.forEach(place => {
      const marker = new window.kakao.maps.Marker({
        position: new window.kakao.maps.LatLng(place.y, place.x),
        title: place.place_name,
        map: map.value,
        image: getKakaoMarkerImage(),
      })

      window.kakao.maps.event.addListener(marker, 'click', () => {
        selectFacility({
          id: `kakao_${place.id}`,
          name: place.place_name,
          addr: place.road_address_name || place.address_name,
          gu: '',
          category: place.category_name,
          lat: Number(place.y),
          lng: Number(place.x),
          tel: place.phone || '',
          rawData: place,
        })
      })

      kakaoPlaceMarkers.value.push(marker)
    })
  } catch (err) {
    console.error('❌ 카카오 로컬 검색 오류:', err)
  }
}

function getKakaoMarkerImage() {
  const imageSrc = 'https://t1.daumcdn.net/localimg/localimages/07/2018/pc/img/marker_spot.png'
  const imageSize = new window.kakao.maps.Size(24, 35)
  const imageOption = { offset: new window.kakao.maps.Point(12, 35) }
  return new window.kakao.maps.MarkerImage(imageSrc, imageSize, imageOption)
}

async function loadAllFacilities() {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const res = await fetch(`${apiUrl}/api/facilities/all`);
    const data = await res.json();
    allFacilities.value = data.facilities || [];
    console.log(`✅ ${allFacilities.value.length}개 시설 로드됨`);
  } catch (err) {
    console.error('❌ 시설 데이터 로드 오류:', err);
  }
}

function goToMyLocation() {
  if (!navigator.geolocation) {
    alert('위치 서비스를 지원하지 않습니다')
    return
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords
      map.value.setCenter(new window.kakao.maps.LatLng(latitude, longitude))
    },
    (err) => {
      console.error('위치 조회 오류:', err)
      alert('위치를 가져올 수 없습니다')
    }
  )
}

function selectFacility(facility) {
  console.log('selectFacility called:', facility)
  selectedFacility.value = facility
  isSheetOpen.value = true
  // adjust loc button when sheet opens
  setTimeout(updateLocBtnForSheet, 50)
}

function selectFacilityFromList(facility) {
  selectedFacility.value = facility
  viewMode.value = 'map'
  isSheetOpen.value = true

  if (map.value) {
    map.value.setCenter(new window.kakao.maps.LatLng(facility.lat, facility.lng))
  }
  setTimeout(updateLocBtnForSheet, 50)
}

function triggerSearch() {
  if (!map.value) return
  
  const keyword = searchKeyword.value.trim()
  if (!keyword) {
    alert('검색어를 입력해주세요')
    return
  }

  showSearchSuggestions.value = false

  try {
    // 카카오 지오코더 API를 사용하여 주소 검색
    if (typeof window.kakao === 'undefined' || !window.kakao.maps.services) {
      console.error('❌ Kakao Maps API가 로드되지 않았습니다')
      alert('지도 API가 준비되지 않았습니다. 잠시 후 다시 시도해주세요.')
      return
    }

    const geocoder = new window.kakao.maps.services.Geocoder()
    
    geocoder.addressSearch(keyword, (result, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        const coords = new window.kakao.maps.LatLng(result[0].y, result[0].x)
        // 지도 중심 이동 + 확대
        map.value.setCenter(coords)
        map.value.setLevel(3)
        console.log(`✅ "${keyword}" 검색 완료: ${result[0].address_name}`)
        // 검색 후 주변 시설 자동 조회
        setTimeout(() => {
          updateVisibleFacilities()
          searchGymsAroundCenter()
        }, 300)
      } else if (status === window.kakao.maps.services.Status.ZERO_RESULT) {
        console.warn('검색 결과 없음, 로컬 검색 실행')
        searchGymsAroundCenter()
      } else {
        console.error('검색 오류:', status)
        alert('검색에 실패했습니다')
      }
    })
  } catch (err) {
    console.error('검색 중 오류:', err)
    alert('검색 중 오류가 발생했습니다')
  }
}

function handleSearchInput() {
  clearTimeout(searchSuggestionsTimeout)
  
  const keyword = searchKeyword.value.trim()
  if (!keyword || keyword.length < 1) {
    showSearchSuggestions.value = false
    return
  }

  // 디바운스: 200ms 대기 후 검색
  searchSuggestionsTimeout = setTimeout(() => {
    if (typeof window.kakao === 'undefined' || !window.kakao.maps.services) {
      return
    }

    // 1. 키워드 검색 (장소명)
    const ps = new window.kakao.maps.services.Places()
    ps.keywordSearch(keyword, (data, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        // 장소 검색 결과 (역, 건물명 등)
        const placeResults = data.slice(0, 3).map(item => ({
          name: item.place_name,
          address: item.address_name || item.road_address_name,
          y: item.y,
          x: item.x,
          type: 'place'
        }))

        // 2. 주소 검색도 함께 실행
        const geocoder = new window.kakao.maps.services.Geocoder()
        geocoder.addressSearch(keyword, (addressData, addressStatus) => {
          if (addressStatus === window.kakao.maps.services.Status.OK) {
            const addressResults = addressData.slice(0, 2).map(item => ({
              name: item.address_name,
              address: item.address_name,
              y: item.y,
              x: item.x,
              type: 'address'
            }))
            
            // 장소 + 주소 합치기 (최대 5개)
            searchSuggestions.value = [...placeResults, ...addressResults].slice(0, 5)
          } else {
            searchSuggestions.value = placeResults
          }
          
          showSearchSuggestions.value = searchSuggestions.value.length > 0
        })
      } else {
        // 장소 검색 실패 시 주소 검색만
        const geocoder = new window.kakao.maps.services.Geocoder()
        geocoder.addressSearch(keyword, (addressData, addressStatus) => {
          if (addressStatus === window.kakao.maps.services.Status.OK) {
            searchSuggestions.value = addressData.slice(0, 5).map(item => ({
              name: item.address_name,
              address: item.address_name,
              y: item.y,
              x: item.x,
              type: 'address'
            }))
            showSearchSuggestions.value = true
          } else {
            searchSuggestions.value = []
            showSearchSuggestions.value = false
          }
        })
      }
    })
  }, 200)
}

function selectSuggestion(suggestion) {
  searchKeyword.value = suggestion.name
  showSearchSuggestions.value = false
  
  // 선택된 주소로 지도 이동
  const coords = new window.kakao.maps.LatLng(suggestion.y, suggestion.x)
  map.value.setCenter(coords)
  map.value.setLevel(3)
  
  // 주변 시설 자동 조회
  setTimeout(() => {
    updateVisibleFacilities()
    searchGymsAroundCenter()
  }, 300)
}

function closeSearchSuggestions() {
  setTimeout(() => {
    showSearchSuggestions.value = false
  }, 200)
}

function toggleSheet() {
  isSheetOpen.value = !isSheetOpen.value
  // recalc button position after sheet toggles
  setTimeout(updateLocBtnForSheet, 50)
}

function handleSheetTouchStart(e) {
  sheetTouchStart.value = Date.now()
  sheetTouchStartY.value = e.touches[0].clientY
  startLocUpdater()
}

function handleSheetTouchMove(e) {
  // 드래그 중 위치 버튼을 실시간으로 조정
  updateLocBtnForSheet()
}

function handleSheetTouchEnd(e) {
  const touchEndY = e.changedTouches[0].clientY
  const diffY = touchEndY - sheetTouchStartY.value
  const duration = Date.now() - sheetTouchStart.value

  // 빠른 스와이프 (300ms 이하) 또는 50px 이상 드래그
  if (duration < 300 && Math.abs(diffY) > 50) {
    if (diffY > 0) {
      // 아래로 드래그 → 닫기
      isSheetOpen.value = false
    } else {
      // 위로 드래그 → 펼치기
      isSheetOpen.value = true
    }
  } else if (Math.abs(diffY) > 100) {
    // 느린 드래그이지만 충분히 크면
    if (diffY > 0) {
      isSheetOpen.value = false
    } else {
      isSheetOpen.value = true
    }
  }
  setTimeout(updateLocBtnForSheet, 20)
  stopLocUpdater()
}

function toggleViewMode() {
  viewMode.value = viewMode.value === 'map' ? 'list' : 'map'
  // Do not auto-open the sheet when switching to map; sheet opens only on selectFacility
}

function updateLocBtnForSheet() {
  // compute how much of the sheet is visible from bottom, and place loc button above it
  const sheet = document.querySelector('.bottom-sheet')
  if (!sheet) return
  const rect = sheet.getBoundingClientRect()
  const viewportH = window.innerHeight || document.documentElement.clientHeight
  const visibleFromBottom = Math.max(0, viewportH - rect.top)
  // place button above sheet by LOC_GAP, but never lower than DEFAULT_LOC_BOTTOM
  const desired = visibleFromBottom > 0 ? visibleFromBottom + LOC_GAP : DEFAULT_LOC_BOTTOM
  const bottomPx = Math.max(DEFAULT_LOC_BOTTOM, desired)
  locBtnStyle.value = { bottom: `${bottomPx}px` }
}

function goBack() {
  // 메인화면으로 이동 (나중에 구현)
  console.log('뒤로가기 버튼 클릭 - 메인화면으로 이동 예정')
  // router.push('/dashboard')
}

function onMapClick() {
  if (isSheetOpen.value) {
    isSheetOpen.value = false
  }
}

// ==================== 라이프사이클 ====================
onMounted(async () => {
  await loadAllFacilities()

  // GPS 위치 먼저 가져오기
  let initialLat = 37.5665
  let initialLng = 126.978

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        initialLat = pos.coords.latitude
        initialLng = pos.coords.longitude
        userLocation.value = { lat: initialLat, lng: initialLng }
        console.log(`✅ GPS 위치 획득: ${initialLat}, ${initialLng}`)
        
        // 지도 중심을 GPS 위치로 설정
        if (map.value) {
          map.value.setCenter(new window.kakao.maps.LatLng(initialLat, initialLng))
        }
      },
      (err) => {
        console.warn('❌ GPS 조회 실패, 기본값(서울)으로 설정:', err.message)
      },
      { enableHighAccuracy: true, timeout: 5000 }
    )
  }

  // 지도 초기화 (카카오맵 스크립트 로드 대기)
  const initMap = () => {
    if (typeof window.kakao === 'undefined' || !window.kakao.maps) {
      console.warn('카카오맵 스크립트 로딩 중... 재시도합니다.')
      setTimeout(initMap, 100)
      return
    }

    if (!mapContainer.value) {
      console.warn('지도 컨테이너가 아직 준비되지 않았습니다.')
      setTimeout(initMap, 100)
      return
    }

    try {
      map.value = new window.kakao.maps.Map(mapContainer.value, {
        center: new window.kakao.maps.LatLng(initialLat, initialLng),
        level: 5,
        draggable: true,
        scrollwheel: true,
      })

      window.kakao.maps.event.addListener(map.value, 'idle', () => {
        updateVisibleFacilities()
        searchGymsAroundCenter()
      })

      window.kakao.maps.event.addListener(map.value, 'click', onMapClick)

      window.kakao.maps.event.addListener(map.value, 'dragend', () => {
        updateVisibleFacilities()
      })

      updateVisibleFacilities()
      console.log('✅ 지도 초기화 완료')
    } catch (error) {
      console.error('지도 초기화 실패:', error)
      // 재시도
      setTimeout(initMap, 200)
    }
  }

  // 카카오맵 스크립트 로드 대기
  const waitForKakao = () => {
    if (window.kakaoMapsLoaded && typeof window.kakao !== 'undefined' && window.kakao.maps) {
      initMap()
    } else {
      setTimeout(waitForKakao, 50)
    }
  }

  // 컴포넌트 마운트 후 지도 초기화 시도
  waitForKakao()
  // keep loc button positioned relative to bottom-sheet
  setTimeout(updateLocBtnForSheet, 200)
  window.addEventListener('resize', updateLocBtnForSheet)
  // also listen to bottom-sheet transition end to re-calc position
  const sheet = document.querySelector('.bottom-sheet')
  if (sheet) sheet.addEventListener('transitionend', updateLocBtnForSheet)
})

onBeforeUnmount(() => {
  clearMarkers(kakaoPlaceMarkers.value)
  clearMarkers(publicDataMarkers.value)
  window.removeEventListener('resize', updateLocBtnForSheet)
  const sheet = document.querySelector('.bottom-sheet')
  if (sheet) sheet.removeEventListener('transitionend', updateLocBtnForSheet)
})
</script>

<style scoped>
@import '@/assets/css/facilityMap.css';

.facility-map-page {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', 'Noto Sans CJK KR', sans-serif;
}

.map-area {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  z-index: 1;
}

.back-btn {
  background: none;
  border: none;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s ease;
  flex-shrink: 0;
  padding: 0;
  margin: 0;
}

.back-btn:hover {
  opacity: 0.7;
}

.back-btn:active {
  opacity: 0.5;
}

.back-btn svg {
  display: block;
}

.user-location-marker {
  position: absolute;
  width: 48px;
  height: 48px;
  background: rgba(66, 133, 244, 0.15);
  border: 2px solid rgba(66, 133, 244, 0.3);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  z-index: 999;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-location-dot {
  width: 14px;
  height: 14px;
  background: #4285f4;
  border: 3px solid white;
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(66, 133, 244, 0.5);
}

.list-view {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  overflow-y: auto;
  z-index: 20;
  display: flex;
  flex-direction: column;
}

.list-header {
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.list-title-section {
  padding: 16px 20px;
  background: #f9f9f9;
  border-bottom: 1px solid #f0f0f0;
}

.list-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a1a;
}

.list-sub {
  font-size: 12px;
  color: #6b7a89;
  margin-top: 4px;
}

.facilities-list {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}

.empty-list {
  text-align: center;
  padding: 40px 20px;
  color: #6b7a89;
  font-size: 13px;
}

.facility-card {
  padding: 16px;
  margin-bottom: 12px;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #f0f0f0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.facility-card:active {
  background: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.card-name {
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
  flex: 1;
}

.card-star {
  background: none;
  border: none;
  font-size: 20px;
  color: #d0d7dd;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 0 8px;
  margin: 0;
}

.card-star.active {
  color: #ffd700;
}

.card-addr {
  font-size: 12px;
  color: #6b7a89;
  line-height: 1.4;
  margin-bottom: 4px;
}

.card-gu {
  font-size: 11px;
  color: #999;
}

.facility-detail {
  padding: 16px 20px 20px;
}

.facility-extra {
  padding: 12px 0;
  border-top: 1px solid #f0f0f0;
  margin-top: 12px;
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.extra-label {
  font-size: 12px;
  flex-shrink: 0;
}

.extra-value {
  font-size: 12px;
  color: #1a1a1a;
}

.btn-close {
  width: 100%;
  padding: 12px;
  margin-top: 16px;
  background: #89d5c9;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-close:active {
  background: #7ac5b8;
  transform: scale(0.98);
}

.sheet-content {
  max-height: calc(60vh - 60px);
  overflow-y: auto;
}

.favorites-section {
  padding: 0;
}

:deep(.bottom-nav) {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

/* Bottom Sheet 드래그 애니메이션 */
.bottom-sheet {
  transition: transform 0.3s ease-out;
}

.bottom-sheet[data-closed='true'] {
  transform: translateY(calc(100% - 60px));
}

.bottom-sheet[data-closed='false'] {
  transform: translateY(0);
}
</style>
