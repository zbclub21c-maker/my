/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Maker details catalog with gorgeous slow-living backstories
interface MakerDetail {
  title: string;
  badge: string;
  subtitle: string;
  imageUrl: string;
  quote: string;
  paragraphs: string[];
}

const MAKERS_DATABASE: Record<string, MakerDetail> = {
  jiwu: {
    title: "도예가 김지우",
    badge: "Ceramics",
    subtitle: "Jeju Earth & Unfinished Coasts",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDke_eHfiR7r45m8Vfi1D9_RhRck7Niaa9aYs0fZaQ_wMA_eMAOwBnSVJqZoWTyL7YXQxEYrq05gHOB6ZqCZZRRq64jWDxk7-2rFCr_-V2_vCU0_ensbBYU6DIasOjbBVzAp2XOrIT-y89XZ-UAAVr1E9dngmK0pWol16gsi0Xj3Wg1WhEC3Zzuu7ZjvWFK-qNJEQ695zjK0mxz3oU-oGveHk-NT0Kt8BAeR1LDFf77dqmgNy45E55RPXzQ0T1g8vz-oupbg_apdPsT",
    quote: "흙은 인간의 거짓말을 영리하게 간파합니다. 진심으로 누르고 달래지 않으면 가마 속에서 스스로의 욕망을 고스란히 털어내 부서지죠.",
    paragraphs: [
      "김지우 작가는 제주 성산읍의 한적한 바닷가 공방에서 제주의 바람과 거친 찰흙을 만집니다. 인위적으로 모래를 걸러 윤기를 내지 않고, 화산재가 섞인 오가닉한 토양 표면의 기포를 투박하게 그대로 가마 속 백열에 태웁니다.",
      "그녀가 빚어낸 도자기들은 정형적인 둥근 균형을 맞추지 않습니다. 자연의 해안선처럼 흐르는 일그러진 비대칭의 선에는, 흙과 마주했던 일주일간의 긴 호흡이 우아한 골짜기로 남아 있습니다.",
      "실제 사용하는 식기류는 전부 천연 조개껍데기 가루와 소나무 장작을 태워 얻은 재에서 채취한 친환경 무독성 자연 유약만을 발라 구우며, 사용할수록 자연스러운 세월의 햇빛이 태닝되어 부드러운 다갈색으로 숙성됩니다."
    ]
  },
  hyun: {
    title: "목공예가 이현",
    badge: "Woodwork",
    subtitle: "Reclaimed Timber & Meditative Grain",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGAiK34jmzkuMVytcvTwWUsryjTCgl96jJTT-6qyENAQpSjQ-Y-lEoR3mjbwGfBoBLxpPPJkgHOHn6PI9NdJ3HL7pwhc4A0JnStUHNMwFCOBXcY8J_tr82jAPSuUWns4qRWeXou9WZpRpRLKJFR1vD_Oumwh0Lqr8gYyx7pbH6oeGE5GVqmmm30F-3ixWN279vxRlo9doixpgWQB19zRaHxu4MJCwhtTzwjmw3zcZTfgIQekA2LmxunMJLbbTWAp74fDJaGIwA9QMH",
    quote: "새 나무를 베는 것은 수천 년을 견딘 숲의 수명을 훼손하는 일입니다. 저는 허물어져 가는 한옥과 낡은 기왓장을 받치던 백 년 묵은 느티나무와 참나무 고재를 기다려 비로소 면을 다듬어 냅니다.",
    paragraphs: [
      "이현 작가의 목재들은 전국 각지 사찰의 무너진 서까래나 대갓집의 대들보 밑동에서 오랜 시간 주춤하며 건조된 '죽은 고재'를 마냥 정성스레 수집하는 것에서부터 작업이 도래합니다.",
      "기계 대패를 사용하지 않고 손대패질을 반복하며, 나무 고유의 수분 통로와 옹이 구멍을 실크 같은 매끄러운 굴곡으로 매만집니다. 손가락 끝에 닿는 어떠한 모서리에도 뾰족한 각을 주지 않는 그의 오가닉한 테이퍼드 원목 식기 트레이와 스툴은 오랫동안 만지고 싶은 편안함을 줍니다.",
      "가구 마감에는 인공적인 우레탄 가니쉬를 전면 배제하며 오직 천연 호두 기름과 벌꿀에서 얻은 밀랍만을 얇게 수십 번 덧바르고 볕 좋은 그늘에 말리는 전통 방식을 사수합니다."
    ]
  },
  sumin: {
    title: "섬유예술가 박수민",
    badge: "Textiles",
    subtitle: "Organic Fibers & Botanical Stains",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6qZM7OsZbs9iDJP4SP9uU8PdaMWalBPal6e5rREieq1SSyf94SyxrDmFANssEkYoENbAHExje2eLrPnkphA265SK66Q8US3d8wV0RrwN5QK8Y_DF9lOO-RoahdJ20BJSLl5n9OaqSZaLXbkU9L0DC67Gp9k5WACbRHt4FEP1OevHbMcxlsaBOYRtP_kgiFHpz24HRsxLkdDwaIBPhSjf4rbz_HI3f4pWVnVe28MEyC3QNMcdPJUNZ4Tph-sMyl5SCM02KlKOmZ2Lw",
    quote: "한 가닥의 씨실이 가느다란 결을 가질 때, 우리는 하나의 옷감을 뛰어넘은 마음의 영토를 발견합니다.",
    paragraphs: [
      "박수민 작가는 계절의 온도를 섬유에 전사하여 손실된 오가닉한 촉각을 복원하는 텍스처 타피스트리 공학을 전개합니다. 면, 마, 견 등의 거친 국산 천연 원사를 한 올씩 손물레로 감습니다.",
      "염료 역시 자연에서 찾아냅니다. 초가을 성북동 산자락에서 지천으로 돋아나는 치자 가루, 생쑥, 홍차가루 및 수확하고 남은 상수리나무의 껍질을 뭉근한 무쇠솥에 이틀 내내 끓여 아련하고 은밀한 대지의 연베이지와 카키색, 황토색 실을 구현해 냅니다.",
      "그녀의 미니 베틀 클래스는 단순한 도안을 흉내내는 과정이 아닙니다. 자신의 기억 속 마음을 치유해 준 유년 시절 바람의 풍경을 오가닉한 주름과 비정형 레이어로 손수 직조하며 깊은 치유와 선의 호흡을 나누어 가집니다."
    ]
  }
};

// Journal Archive Database
interface JournalDetail {
  title: string;
  badge: string;
  date: string;
  paragraphs: string[];
}

const JOURNAL_DATABASE: Record<string, JournalDetail> = {
  "1": {
    title: "흙의 호흡, 옹기가 품은 계절들",
    badge: "VOLUME 1. CLAY HOME",
    date: "May 12, 2026",
    paragraphs: [
      "가을의 찬 서리가 채 가시기도 전, 우리는 구워진 옹기그릇이 뿜어내는 수증기 같은 따뜻한 흙의 습기를 사랑한다. 인위적으로 표면을 고르게 깎지 않아 미세한 공기 구멍을 가지고 있는 분청사기 유약의 특성과, 그것이 수십 번의 겨울을 보내며 발효되도록 보듬는 성스러운 항아리들의 이야기를 들여다본다.",
      "우리가 매일 마시는 차가 흙잔에 담길 때, 그 미세한 기공들은 물의 무거움을 낮추고 찻잎 본연의 떫은 가시를 유화시킨다. 자연은 그 자체로 결점투성이인 동시에, 그렇기 때문에 다른 연약한 존재들을 품어 안을 수 있는 놀라운 완력의 성질을 가지고 있다.",
      "쉽게 일그러지는 플라스틱 도자기와 플라스크의 화학 유약 속에서, 흙과 마주하며 손에 지푸라기를 감아 보듬는 도예가들의 호흡은 그 자체로 고대 종교적 의식과 결을 같이한다. 서두르지 않는 삶의 가장 듬직한 은유를 옹기와 찻대접에서 마주한다."
    ]
  },
  "2": {
    title: "나무의 결 속에서 찾은 영속성",
    badge: "VOLUME 2. SLOW WOOD",
    date: "April 24, 2026",
    paragraphs: [
      "오래된 한옥의 대들보와 기둥으로 사용되었던 고재(古材)들은 단순히 자르고 깎는 무기물 나무가 아니다. 그들은 백 년의 비바람, 인간의 향기, 계절의 한파를 이미 나이테의 잔주름 속에 각인해 둔 훌륭한 역사서다. 이현 목수가 고재 원목 블록을 매만지며 깨닫는 목가적인 사색에 관한 수필.",
      "느티나무 나뭇결은 인위적으로 평평하게 편 시트지와 다르게 높낮이가 있다. 손가락 끝을 가져다 대면, 여름에 자란 무른 살과 겨울의 한파를 견딘 단단한 살의 이음새가 자잘한 계단처럼 나지막히 손끝에 전해진다.",
      "집안에 놓인 앤틱 가구 하나가 내뿜는 향은 소나무 왁스의 훈훈함이라기보다, 어쩌면 그 그늘진 사찰 마당에서 오고 갔던 이름 모를 노보살들의 발걸음 소리지도 모른다. 고재 가구를 소유하는 일은 오래된 도서관의 책 한 권을 입적해 함께 호흡하는 것이다."
    ]
  },
  "3": {
    title: "서두르지 않는 손길, 가느다란 직조의 실선",
    badge: "VOLUME 3. WEAVING YARN",
    date: "March 09, 2026",
    paragraphs: [
      "씨실과 날실이 하나로 모여 마침내 하나의 밀도 높은 면을 구성하기까지는 무수히 정직한 손가락의 마디질이 선행되어야만 한다. 박수민의 베틀 앞에 있으면, 온 세상의 소음은 음소거되고 규칙적인 나무 북의 '착, 착' 비벼지는 소리만이 온 밤을 지탱한다. 손가락 끝으로 고독과 질감을 짜내는 타미스트리의 예술.",
      "염색물을 들여 마당 가느다란 대나무 줄에 널어놓은 무지의 베이지 실타래들이 바람에 물결칠 때 가을의 낙엽 냄새가 물씬 번진다. 치자 열매의 붉은 노랑, 생쑥의 회색 섞인 올리브, 홍찻잎의 잔잔한 회갈색.",
      "자연적인 삶은 모든 것이 소박하게 무뎌지는 대신 촉매와 인공의 피로를 떨쳐내는 순전한 회복을 의미한다. 대지 위의 한 올 한 올 감겨 자란 원사들은 우리의 마음속에 흩어져 버린 날것의 엉킨 생각들을 평온의 직조 위로 고요히 정리해 준다."
    ]
  }
};

// Start the Static Dom System
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initDrawer();
  initTheme();
  initMakerModal();
  initJournalModal();
  initBookingForm();
  initCartEvent();
});

// 1. TABS SYSTEM FOR EDITORIAL FEEL
function initTabs() {
  const tabButtons = document.querySelectorAll<HTMLButtonElement>(".nav-tab-btn, .mobile-nav-btn, .mobile-bottom-btn");
  const tabSections = document.querySelectorAll<HTMLElement>(".tab-content");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetTabId = button.getAttribute("data-target");
      if (!targetTabId) return;

      // Switch Active Section
      let activeSection: HTMLElement | null = null;
      tabSections.forEach(section => {
        if (section.id === targetTabId) {
          section.style.display = "block";
          activeSection = section;
          // Trigger slight layout reflow for animation
          setTimeout(() => {
            section.classList.add("active");
          }, 20);
        } else {
          section.classList.remove("active");
          section.style.display = "none";
        }
      });

      // Synchronize All Buttons (Desktop Header, Mobile Sidebar, Mobile Footer)
      tabButtons.forEach(btn => {
        const btnTarget = btn.getAttribute("data-target");
        if (btnTarget === targetTabId) {
          // Add active class state
          btn.classList.remove("text-on-surface-variant", "font-medium");
          btn.classList.add("text-primary", "font-bold");
          
          if (btn.classList.contains("nav-tab-btn")) {
            btn.classList.add("border-primary");
            btn.classList.remove("border-transparent");
          }
          if (btn.classList.contains("mobile-nav-btn")) {
            btn.classList.add("bg-surface-container");
          }
        } else {
          // Restore idle status
          btn.classList.add("text-on-surface-variant");
          btn.classList.remove("text-primary", "font-bold");

          if (btn.classList.contains("nav-tab-btn")) {
            btn.classList.remove("border-primary");
            btn.classList.add("border-transparent");
          }
          if (btn.classList.contains("mobile-nav-btn")) {
            btn.classList.remove("bg-surface-container");
          }
        }
      });

      // Scroll smoothly to top when switching tab
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      // Close mobile navigation sidebar when clicking list items
      closeDrawer();
    });
  });
}

// 2. MOBILE DRAWER NAVIGATION
function initDrawer() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("close-drawer-btn");
  const overlay = document.getElementById("mobile-drawer-overlay");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBody = document.getElementById("mobile-drawer-body");

  if (menuBtn && closeBtn && overlay && drawer && drawerBody) {
    menuBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);
  }
}

function openDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const drawerBody = document.getElementById("mobile-drawer-body");
  const overlay = document.getElementById("mobile-drawer-overlay");

  if (drawer && drawerBody && overlay) {
    drawer.classList.remove("pointer-events-none");
    overlay.style.opacity = "1";
    overlay.classList.remove("pointer-events-none");
    drawerBody.style.transform = "translateX(0)";
  }
}

function closeDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const drawerBody = document.getElementById("mobile-drawer-body");
  const overlay = document.getElementById("mobile-drawer-overlay");

  if (drawer && drawerBody && overlay) {
    drawerBody.style.transform = "translateX(-100%)";
    overlay.style.opacity = "0";
    overlay.classList.add("pointer-events-none");
    setTimeout(() => {
      drawer.classList.add("pointer-events-none");
    }, 300);
  }
}

// 3. THEME TOGGLE (DARK MODE)
function initTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const darkIcon = document.querySelector<HTMLElement>(".dark-icon");
  const lightIcon = document.querySelector<HTMLElement>(".light-icon");

  if (!themeToggleBtn) return;

  // Read saved client theme state
  const isDarkMode = localStorage.getItem("theme") === "dark";
  if (isDarkMode) {
    document.documentElement.classList.add("dark");
    if (darkIcon) darkIcon.classList.add("hidden");
    if (lightIcon) lightIcon.classList.remove("hidden");
  } else {
    document.documentElement.classList.remove("dark");
    if (darkIcon) darkIcon.classList.remove("hidden");
    if (lightIcon) lightIcon.classList.add("hidden");
  }

  themeToggleBtn.addEventListener("click", () => {
    const isNowDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isNowDark ? "dark" : "light");

    if (isNowDark) {
      if (darkIcon) darkIcon.classList.add("hidden");
      if (lightIcon) lightIcon.classList.remove("hidden");
    } else {
      if (darkIcon) darkIcon.classList.remove("hidden");
      if (lightIcon) lightIcon.classList.add("hidden");
    }
  });
}

// 4. MAKER STORY MODAL DETAIL EXPOSURE
function initMakerModal() {
  const openButtons = document.querySelectorAll(".open-story-btn");
  const modal = document.getElementById("maker-story-modal");
  const overlay = document.getElementById("maker-modal-overlay");
  const modalBody = document.getElementById("maker-modal-body");
  const closeBtn = document.getElementById("close-maker-modal-btn");

  if (!modal || !overlay || !modalBody || !closeBtn) return;

  // Image references inside template modal
  const mBadge = document.getElementById("maker-modal-badge");
  const mImg = document.getElementById("maker-modal-img") as HTMLImageElement;
  const mTitle = document.getElementById("maker-modal-title");
  const mSub = document.getElementById("maker-modal-sub");
  const mDesc = document.getElementById("maker-modal-desc");
  const mQuote = document.getElementById("maker-modal-quote");

  openButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-maker");
      if (!key || !MAKERS_DATABASE[key]) return;

      const data = MAKERS_DATABASE[key];

      // Insert dynamic data
      if (mBadge) mBadge.innerText = data.badge;
      if (mImg) mImg.src = data.imageUrl;
      if (mTitle) mTitle.innerText = data.title;
      if (mSub) mSub.innerText = data.subtitle;
      if (mQuote) mQuote.innerText = `"${data.quote}"`;

      if (mDesc) {
        mDesc.innerHTML = data.paragraphs
          .map(para => `<p class="leading-relaxed text-justify mb-4">${para}</p>`)
          .join("");
      }

      // Show modal smoothly
      modal.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");

      setTimeout(() => {
        modalBody.classList.remove("scale-95", "opacity-0");
        modalBody.classList.add("scale-100", "opacity-100");
      }, 50);
    });
  });

  const closeModal = () => {
    modalBody.classList.remove("scale-100", "opacity-100");
    modalBody.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }, 300);
  };

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);
}

// 5. JOURNAL ARTICLES READER MODAL WITH INTERACTION
function initJournalModal() {
  const openButtons = document.querySelectorAll(".read-journal-btn");
  const modal = document.getElementById("journal-reader-modal");
  const overlay = document.getElementById("journal-modal-overlay");
  const modalBody = document.getElementById("journal-modal-body");
  const closeBtn = document.getElementById("close-journal-modal-btn");
  const nextBtn = document.getElementById("next-journal-nav-btn");

  if (!modal || !overlay || !modalBody || !closeBtn || !nextBtn) return;

  const jBadge = document.getElementById("journal-modal-badge");
  const jTitle = document.getElementById("journal-modal-title");
  const jDate = document.getElementById("journal-modal-date");
  const jContent = document.getElementById("journal-modal-content");

  let currentJournalId = "1";

  const loadJournal = (id: string) => {
    if (!JOURNAL_DATABASE[id]) return;
    currentJournalId = id;
    const data = JOURNAL_DATABASE[id];

    if (jBadge) jBadge.innerText = data.badge;
    if (jTitle) jTitle.innerText = data.title;
    if (jDate) jDate.innerText = data.date;

    if (jContent) {
      jContent.innerHTML = data.paragraphs
        .map(
          p =>
            `<p class="text-[#3e2e21] text-base leading-relaxed text-justify mb-5 first-letter:text-2xl first-letter:font-bold first-letter:text-[#9f402d]">${p}</p>`
        )
        .join("");
    }
  };

  openButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-journal");
      if (!id) return;

      loadJournal(id);

      modal.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");

      setTimeout(() => {
        modalBody.classList.remove("scale-95", "opacity-0");
        modalBody.classList.add("scale-100", "opacity-100");
      }, 50);
    });
  });

  const closeModal = () => {
    modalBody.classList.remove("scale-100", "opacity-100");
    modalBody.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }, 300);
  };

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);

  // Next article pagination loop slider
  nextBtn.addEventListener("click", () => {
    let nextId = (parseInt(currentJournalId, 10) + 1).toString();
    if (!JOURNAL_DATABASE[nextId]) {
      nextId = "1"; // Loop back to article 1
    }

    // Modal slide animation ripple
    modalBody.classList.add("opacity-0", "translate-x-4");
    setTimeout(() => {
      loadJournal(nextId);
      modalBody.classList.remove("translate-x-4");
      modalBody.classList.add("-translate-x-4");
      
      setTimeout(() => {
        modalBody.classList.remove("-translate-x-4", "opacity-0");
      }, 50);
    }, 200);
  });
}

// 6. CLASS RESERVE SIGNUP INTERACTION
function initBookingForm() {
  const form = document.getElementById("booking-form") as HTMLFormElement;
  const successModal = document.getElementById("form-success-modal");
  const closeSuccessBtn = document.getElementById("close-success-btn");

  if (!form || !successModal || !closeSuccessBtn) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Trigger local aesthetic success dialog modal
    successModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");

    // Clear Form Inputs properly
    form.reset();
  });

  closeSuccessBtn.addEventListener("click", () => {
    successModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  });
}

// 7. Micro UI shopping bag simple simulation
function initCartEvent() {
  const cartBtn = document.getElementById("cart-btn");
  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      alert("한정수량 '시간의 결 컬렉션' 장바구니에 찻판 1세트가 담겨있습니다. 결제는 장인 수제 포장 및 편지 보정 관계로 atelier 오프라인 수령 시에 일체의 카드/현금 가용 가능합니다.");
    });
  }

  // Click on the title logo to go home instantly
  const logos = document.querySelectorAll(".logo-class");
  logos.forEach(logo => {
    logo.addEventListener("click", () => {
      const homeTab = document.querySelector<HTMLButtonElement>("[data-target='tab-home']");
      if (homeTab) homeTab.click();
    });
  });
}
