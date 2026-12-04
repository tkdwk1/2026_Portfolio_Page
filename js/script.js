/* =========================================================
   프로젝트 기록 포트폴리오 (원색 블록 디자인) - js/script.js
   이 파일은 모두 학생이 작성합니다.
   "따라 하기" 문서의 2장과 5장을 보며 아래 8개 영역을 위에서부터 차례대로 만드세요.
   영역 7(숫자 올라가기)은 도전 과제이며 5장에서 입력합니다.
   ========================================================= */

/* ===== 영역 1. 요소 찾기 =====
   HTML에서 JavaScript가 다룰 요소(분류 버튼 상자, 카드 상자, 숫자 자리)를 찾아 변수에 담아 둡니다.
*/
const cardsBox = document.querySelector('#cards'); 
const filtersBox = document.querySelector('#filters'); 
const projectCount = document.querySelector('#projectCount'); 
const counters = document.querySelectorAll('.count'); 
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== 영역 2. 프로젝트 데이터 =====
   내가 만든 프로젝트 정보를 배열에 모아 둡니다. 프로젝트 하나는 객체 하나입니다. 
   날짜, 사용 기술, 제목, 분류, 설명, 배운 점, 주소를 담습니다. 화면에 보이는 모든 카드는 이 데이터에서 만들어집니다.
*/
const projects = [ 
    { date: '2026.09', tech: 'HTML, CSS', 
      title: '자기 소개서', type: '웹사이트', 
      summary: '시맨틱 태그로 구조를 잡고 CSS 로 꾸민 첫 번째 페이지입니다.', 
      learn: 'HTML 구조와 CSS 선택자', 
      url: 'https://tkdwk1.github.io/2026_Profile/' },
      { date: '2026.09', tech: 'HTML, CSS, JavaScript', 
      title: '스터디 모집', type: '웹사이트', 
      summary: 'JavaScript로 기능을 구현한 첫 번째 페이지입니다.', 
      learn: 'JavaScript로 요소를 선택하고 이벤트를 연결하는 방법', 
      url: 'https://tkdwk1.github.io/2026_Study_Page/' },
    { date: '2026.10', tech: 'HTML, CSS, JavaScript', 
      title: '카페 랜딩 페이지', type: '웹사이트', 
      summary: '가상 카페의 오픈 안내 페이지입니다. 메뉴 가격표와 신청 폼이 있습니다.', 
      learn: '섹션 구성, 앵커 메뉴', 
      url: 'https://tkdwk1.github.io/2026_Cafe_Page/' }, 
    { date: '2026.10', tech: 'HTML, CSS, JavaScript', 
      title: '숫자 맞추기 게임', type: '게임', 
      summary: '1부터 100 사이의 숫자를 5번의 기회 안에 맞히는 게임입니다.', 
      learn: 'Math.random, 입력값 읽기, 남은 기회 관리', 
      url: 'https://tkdwk1.github.io/2026_RandomNum_Page/' }, 
    { date: '2026.10', tech: 'HTML, CSS, JavaScript', 
      title: 'Todo-List', type: '앱', 
      summary: '할 일을 입력해 추가하고, 남은 개수를 보며 완료 항목을 지웁니다.', 
      learn: '배열로 목록 관리, 항목 삭제', 
      url: 'https://tkdwk1.github.io/2026_To_do_List/' }, 
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '퀴즈 게임', type: '게임', 
      summary: '객체 배열로 만든 문제판으로 4지선다 문제를 풀고 정답을 확인합니다.', 
      learn: '객체 배열, 반복문, 정답 비교', 
      url: 'https://tkdwk1.github.io/quiz-game/' }, 
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '카페 키오스크', type: '앱', 
      summary: '메뉴를 눌러 주문을 담고 총 수량과 결제금액을 확인합니다.', 
      learn: '장바구니 배열, 합계 계산, localStorage 저장', 
      url: 'https://tkdwk1.github.io/Cafe-Kiosk_Page/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '오늘의 운세 뽑기', type: '앱', 
      summary: '랜덤으로 오늘의 운세를 뽑아 운세를 확인합니다.', 
      learn: 'Math.random, 배열에서 무작위 선택', 
      url: 'https://tkdwk1.github.io/Fortune_Draw_Page/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '명함 제작 앱', type: '앱', 
      summary: '원하는 내용을 입력해 실시간으로 명함을 만듭니다.', 
      learn: '입력값 읽기', 
      url: 'https://tkdwk1.github.io/Bussiness_Card_Page/' },
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '행맨 게임', type: '게임', 
      summary: '6번의 기회로 특정 단어를 맞히는 행맨 퀴즈 게임입니다.', 
      learn: '단어 배열, 입력값 비교,',
      url: 'https://tkdwk1.github.io/HangMan_Page/' }, 
    { date: '2026.11', tech: 'HTML, CSS, JavaScript', 
      title: '포트폴리오', type: '웹사이트', 
      summary: '자기 소개와 프로젝트 기록을 담은 포트폴리오 페이지입니다.', 
      learn: '웹사이트 구조, CSS 꾸미기, JavaScript로 카드 만들기', 
      url: 'https://tkdwk1.github.io/2026_Portfolio_Page/' }
];
/* ===== 영역 3. 카드 하나 만들기 =====
   프로젝트 정보 하나를 받아서, 카드 요소 하나를 만들어 돌려주는 함수입니다.
*/
function makeCard(p) { 
    const a = document.createElement('a'); 
    a.className = 'card'; 
    a.href = p.url; 
    a.target = '_blank'; 
    a.rel = 'noopener'; 
  
    // 맨 위 줄: 날짜와 사용 기술 
    const top = document.createElement('div'); 
    top.className = 'card-top'; 
    const date = document.createElement('span'); 
    date.className = 'date'; 
    date.textContent = p.date; 
    const tech = document.createElement('span'); 
    tech.textContent = p.tech; 
    top.append(date, tech); 
  
    // 제목 
    const h3 = document.createElement('h3'); 
    h3.textContent = p.title; 
  
    // 설명 
    const sum = document.createElement('p'); 
    sum.className = 'sum'; 
    sum.textContent = p.summary; 
  
    // 배운 것 
    const learn = document.createElement('p'); 
    learn.className = 'learn'; 
    const b = document.createElement('b'); 
    b.textContent = '배운 것'; 
    learn.append(b, p.learn); 
  
    // 페이지 보기 
    const go = document.createElement('span'); 
    go.className = 'go'; 
    go.textContent = '페이지 보기'; 
  
    a.append(top, h3, sum, learn, go); 
    return a;
}
/* ===== 영역 4. 카드 보여 주기 =====
   선택한 분류에 맞는 프로젝트만 골라 카드를 만들어 카드 상자에 붙이는 함수입니다. 
   현재 선택된 분류 버튼이 무엇인지도 표시합니다.
*/
function showCards(type) { 
    cardsBox.innerHTML = ''; 
    for (let i = 0; i < projects.length; i++) { 
        if (type === '전체' || projects[i].type === type) { 
            cardsBox.appendChild(makeCard(projects[i])); 
        } 
    } 
    const buttons = filtersBox.querySelectorAll('button'); 
    for (let i = 0; i < buttons.length; i++) { 
        const isSelected = buttons[i].dataset.type === type; 
        buttons[i].setAttribute('aria-pressed', isSelected ? 'true' : 'false'); 
    } 
}

/* ===== 영역 5. 분류 버튼 만들기 =====
   프로젝트 데이터에 있는 분류를 중복 없이 모아서 분류 버튼을 자동으로 만드는 함수입니다. 
   각 버튼에는 해당 분류의 프로젝트 개수도 보여 줍니다. 버튼을 누르면 카드가 바뀝니다.
*/
function makeFilters() { 
    const types = ['전체']; 
    for (let i = 0; i < projects.length; i++) { 
        if (!types.includes(projects[i].type)) types.push(projects[i].type); 
    } 
    types.forEach(function (type) { 
        let n = 0; 
        for (let i = 0; i < projects.length; i++) { 
            if (type === '전체' || projects[i].type === type) n++; 
        } 
        const btn = document.createElement('button'); 
        btn.type = 'button'; 
        btn.className = 'filter'; 
        btn.dataset.type = type; 
        btn.textContent = type + ' ' + n; 
        btn.addEventListener('click', function () { showCards(type); }); 
        filtersBox.appendChild(btn); 
    }); 
}

/* ===== 영역 6. 프로젝트 개수 표시 =====
   "완성한 프로젝트" 숫자가 프로젝트 데이터의 개수와 자동으로 같아지게 합니다.
*/
projectCount.dataset.to = projects.length; 
projectCount.textContent = projects.length; 
/* ===== 영역 7. 숫자 올라가기 (도전) =====
   숫자가 화면에 보이면 0부터 목표 숫자까지 빠르게 올라가는 효과를 만듭니다. 
   꾸밈이 끝난 뒤 5장에서 입력합니다.
*/
function countUp(el) { 
    const to = parseFloat(el.dataset.to); 
    const start = performance.now(); 
    const time = 1400; 
    function step(now) { 
        const t = Math.min((now - start) / time, 1); 
        const eased = 1 - Math.pow(1 - t, 3); 
        el.textContent = Math.round(to * eased); 
        if (t < 1) requestAnimationFrame(step); 
    } 
    requestAnimationFrame(step); 
} 
  
if (!reduce && 'IntersectionObserver' in window) { 
    counters.forEach(function (el) { el.textContent = 0; }); 
    const io = new IntersectionObserver(function (entries) { 
        entries.forEach(function (e) { 
            if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); } 
        }); 
    }, { threshold: 0.9 }); 
    counters.forEach(function (el) { io.observe(el); }); 
} 
/* ===== 영역 8. 실행 =====
   위에서 만든 함수들을 페이지가 열릴 때 처음으로 실행하는 곳입니다.
*/
makeFilters(); 
showCards('전체'); 