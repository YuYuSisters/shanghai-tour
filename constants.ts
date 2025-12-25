
import { TripDay, ChecklistItem } from './types';

export const CHECKLIST_DATA: ChecklistItem[] = [
  { id: '1', category: '필수 서류', title: '여권 유효기간 확인', description: '만료일이 6개월 이상 남았는지 확인', completed: true },
  { id: '2', category: '필수 서류', title: '중국 비자 발급 (관광)', description: '별지 비자 또는 도착 비자 신청하기', completed: false, link: '#' },
  { id: '3', category: '결제 및 필수 앱', title: '알리페이 (Alipay) 설치 및 카드 등록', description: '트래블로그/월렛 카드 등록 권장', completed: true },
  { id: '4', category: '결제 및 필수 앱', title: 'eSIM 또는 로밍 신청', description: '데이터 차단 없는 요금제 확인', completed: true },
  { id: '5', category: '결제 및 필수 앱', title: '고덕지도 (Amap) 설치', description: '중국 여행 시 구글맵 대신 사용', completed: false, isEssential: true },
  { id: '6', category: '예약', title: '왕복 항공권 예약', description: '인천-푸동 / 김포-홍차오 확인', completed: false },
  { id: '7', category: '예약', title: '숙소 예약 (4박 5일)', description: '난징동루 또는 인민광장 근처 추천', completed: false }
];

export const TRIP_DAYS: TripDay[] = [
  {
    id: 1,
    title: '상하이 도착',
    theme: '기술과 역사의 첫 만남',
    description: '상하이의 과거와 현재가 교차하는 첫날. 세계에서 가장 빠른 기차를 타고 도심으로 이동해 황푸강의 야경까지 즐겨보세요.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCexFHF3H2AsopH8AuvaAywHajJQP5XzMXkeckCKamesqMxXKjA09LBLlxbK0dChL7eUhGba8eMom0JMpAylqkotRXyHAl_HwyMDqTUqnRXuE8sRfcqQuJ4TynDrrzqu_DG0rntiwmIHimwFOYAzFRvAamXxwJwIxMKzF2lM9e69a7RVh9E_n50TkiyU--yRsjelqq9DwAjCzR508nvbJWDA9Cs_10EwK0z7LWjE5WXOv49efLrJOeMn_YFURAivjLemctEuQB0V2Uz',
    activities: [
      { time: '10:00 AM', title: '푸동 국제공항 & 자기부상열차', duration: '1시간 30분', description: '시속 430km의 속도로 공항에서 시내까지 단 8분 만에 이동합니다. 미래 도시 상하이의 첫인상을 강렬하게 남겨보세요.', category: 'Transport', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR0cCe2kpleHuinmWeqDQCL_b11E_iqeUUUz0UvZanGhpjIjme2pEKyZ3caNv4J8BSSLckQEmk4gSxq_fNNXDxYJwflMYM79DjFKOMNnil7DpmwzIrmkgLj2QvMgNeMrtgiWMQJDcV2YeupnW_GYvluAdvgyiAjz0_zBtL14DcW5bUEIr1HKXp5AU2Ocn9XR1opD-iWMjBJICoLHdykl3ROEvgAflctYFW8ddkF3nySHmGWbGj0y1CEvDkSK0Afo3z6hQnpReAicG1' },
      { time: '11:30 AM', title: '호텔 체크인', duration: '45분', location: '와이탄 인근 호텔', description: '짐을 풀고 가벼운 복장으로 갈아입으세요.', category: 'Stay' },
      { time: '01:00 PM', title: '난징동루 보행가', duration: '2시간', description: '상하이 최대의 번화가. 아이러브상하이 지오다노 앞에서 인증샷은 필수입니다.', category: 'Shopping', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoIt5YwqWZdDrwtUeqFH2t6lekXEDYeeJ9az1cHj-oOjBjUIC7Oo7DNNJiNoDdZgtiemTvCbqV1X5B-4iHC5aK2vL-bnIcMKbfEAIuzLMFEjUaKzonm_YFOBsI3mGVc8xZQHzpNbXA4SUqRTobSZ1TGKFRPE9rBZiuXlSV99m9Ezdqyk3OO3WGoHYstSF7KCdfKy0nd5r2cZA0kPR1i3ehkdkV4TgpOHI8DN85zFZIfKxDEbHYD8ZB184sgePn9XFMM9rIhTZSr0Gn' },
      { time: '06:00 PM', title: '와이탄 야경 감상', duration: '2시간', description: '황푸강 너머 동방명주와 마천루들이 빚어내는 환상적인 스카이라인.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD78DuP2C2ZDkqaTszRugz7CraXu-zTJmKB7oyR8BPmU9f-ICXNnmNnnE7EidRd07gPbcwKgq34ZBOTlnM_BHqjEANOz1ZaUYaJEVYnNDEeuq5Ebjt_Hlp7n09SM_mew-xJtQD5aiUJzApAQ_k3wkR64gqQaO2r6rxCcIO30Cz4S5_QPSPupReirVwogT9cxqjgUOQGmhiU9NhL-K_YqbDFJ_hhhxMxEY9yVsnagynJA0E_wxvBMgp1g6CSdsqxVhqurENQrdzOgmYr', highlight: true }
    ]
  },
  {
    id: 2,
    title: '상하이의 과거: 예원 & 와이탄',
    theme: '고전의 미학과 수직의 미래주의',
    description: '과거와 미래가 공존하는 상하이의 매력을 발견하세요.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAg1R9odRYojRFPSxJq8bJn2KCNfCoBRBlReriob29jt8CxaK_aELx51Ol-RxLj37UwayNzOPqS_7YGUGQ0eaE0W4DGmunYhWxc5E7M4JbHdwLycicn4j47YEGVdhz7aT7jmXS7i2slWsmnUNqHjKyA9u5hi4B7zSM0XPlmc0IrepSxCFsCOe-uxl2tRcUlatO8lpDoqUqUGz3LJvH5MSdRcYt2Je2NLxqFrZbmrtUWcJChcsqsjFeW9HHXJm4gWj4CPbmC5u91dHwc',
    activities: [
      { time: '10:00 AM', title: '예원 (Yuyuan Garden)', duration: '1시간 30분', description: '명나라 시대의 개인 정원으로, 중국 전통 조경의 정수를 느낄 수 있는 곳입니다.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBitQC_2xD8DXGOp2K-V4AZ8yRIhLfu2HUAxXCBsNB3uZY0N1pT3D46RQVIXvsG-EKBZuKcf2qeZoNj_HxgA8psU7wPF1CTCTShZHo-DbBDe-BSDGuUH7VZC8qd3NFUzjkJWHKnvyM12H2DjQ4-sboJ8yh4-SCGHLv5fE9tAPqSuIZ4hWI5Wns-go9phHR5g_z0D9a3hU59xkUmfP82KsBES3WV-1Y1InSCbOMi670x2knF6jLXmASYVb31OwpzHSuHmuXeVhw8Qbuj' },
      { time: '11:30 AM', title: '호심정 (Huxinting)', duration: '1시간', description: '예원 연못 중앙에 위치한 가장 오래된 찻집에서 차 한잔의 여유를 즐기세요.', category: 'Food', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDX546U4KnovbjbGcA_tEURHZthCa0F2xVSDXFSZStHM2R3-02-3l8FIPtyvCgW6dy1v2Ev4jXW_UQj3vltjsWmbTI2NWJHydjNTx-Fhq9EAxVtOdQRzZ532ppW8pbqEQyeWz5gWn7RV0iVMrKrNmoqntHiPB3-QX8q1jRbYDqWzwJea-3V_w2dx2yB1_MEgB9InLqrjsKku8tnACnh8W9n3zwEO-MaNzqDFxrP5vdPevCHGdWuAA3rLPL7T6V0vIdmkmN4oUGBBN-O' },
      { time: '02:00 PM', title: '상하이 타워 & 동방명주', duration: '2시간', description: '세계에서 두 번째로 높은 빌딩 전망대와 상하이의 랜드마크를 방문합니다.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ32Wdtp17PGHZSgG17LqckgrwuKpEUzfq5y3c_QK4FXf-12WuXWsmsphkHvTHc4VzeBIfQKO9AopXELfOay0p5vtTQVQ7ThWKp7oAJTFZdVHmpvbIc42r_m3dRFLTQ5sSdvFWWLUllPevvfcm2aRwwpRkjo2AmPWw4zq7gETqIEPR7mhPgQfYqay4hKHnKfK3M4LIpqTGe_W_BmcQMZBEduaHOpAB9L7eVF4yWnmGIAxnz2C6hH6Mrv_8MThha7f8bX7bQIZZKUdI' },
      { time: '07:00 PM', title: '황푸강 유람선 (Huangpu River Cruise)', duration: '1.5시간', description: '화려한 와이탄의 야경을 강 위에서 감상하는 최고의 경험.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOhXFTtAY5w1axERikNwL4in9mUeXae0qz6HnLzqiRNBqZTCcw2pOaJrrYQdwiODZt419iOGotL94P7XIXGp9tgIDxb-9q2fUsDvoVbm95I0Uhe-SUsZxuVdspPzgEWc9jRpvUd9-ooE_btGWSh0oQzxYkdt237pqJeetVXJZAGln1ITgiWLJ5dOPJqtbSmTmqfIpzVtcJVGPkd8S9-bi7DzIgs6Gcal961ki9fruf5Laaecf3fuSzvelR4XcjOLRSZeUpFJNck6mw', highlight: true }
    ]
  },
  {
    id: 3,
    title: '현대적 매력: 디즈니랜드',
    theme: '글로벌 엔터테인먼트와 예술의 절정',
    description: '상하이의 현대적인 매력을 느낄 수 있는 하루입니다. 디즈니의 마법과 서커스의 예술을 경험하세요.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDngvFou6Wj1u1Rgqm8Bb99W0vthoYl-bc7X9LT8Ih041xhImFESFInGIqWVRmjlb5KDotNaBMXCueUI-Is_sgfUnwL7T5PZVX-djTAyKZlMXoK0nJC-wtxJiAyUB7Q18B35z-MmqGQRLi8I8lHDuYqy3A9En5YYVNSz7fwPtLytp9bHNPXMFbm_9NxsET6p1Q-gzEhRJZRITG-hACzMhcxY1CrfI_XtqDzOswcGjS1Sn8D6f_m_gz60p9kC-WmFl9Kc_AUIkuDkcqz',
    stats: { distance: '32km', steps: '18,000보', budget: '¥ 850' },
    activities: [
      { time: '09:00 AM', title: '상하이 디즈니 리조트', duration: '8시간', description: '아시아 최대 규모의 테마파크. 트론(TRON) 라이트사이클 파워런과 캐리비안의 해적은 필수 코스입니다.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC600CyiEJBTolo9dxaQPTtfP68j8_QoDwNGM3lCMtSLm-Ki-a3aS3HCTQ2uV14Vb0Z6kcM7zqiikDEwgCqfZQ6d1loXbUnd1oT9IuD_uy7WB2M2jsGC5jQuuIb8OLMqhfx2gnwVojjflOFG9LrK5JRKuiqrskGV1bHFC-bX3wrtxtG_BTUmmRW2HimSmou2fSnJ868p2EJBqmFMEE25zcAHFbLHNhmFMDkMDA8eUN8kB8gmJzfTXK-aIAAh4_BO9zx2w1xjVoLGvPG' },
      { time: '19:30 PM', title: 'ERA 서커스 - 시공의 여정', duration: '90분', description: '상하이의 과거와 미래를 넘나드는 화려한 멀티미디어 서커스 쇼.', category: 'Culture', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP-lD6HdQs-robngPjuWXONd6nO_ADQ6MpNFQ0k9LkRKZMbIis-CtHMIuE8B09B6Z-WP_9MueajsVH4nHQf4rAiVjGVXzk6eAmYQrCT9brFR6JcEi1QARK6x4L3h7N22NxBdNu8d--elzAGdguTRTtc9G0EySHYTVMiRz8SJ4a_HqtgSLRRzd-aRoEh_aezA0vtfDLBog-45MzUk5dc2CheA9a2OJVhFPnNoR1VRZsBJrt3QkJUOO3_pZqufu1-TbVKC8nIUZwqvw_', highlight: true }
    ]
  },
  {
    id: 4,
    title: '스마트 시티의 현재와 미래',
    theme: '기술과 패션의 중심지',
    description: '상하이의 최첨단 기술과 미래 도시 계획을 엿볼 수 있는 하루입니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlVgMlBbvhKZfYXygVjKjm-ASIcW4lMJ_26oFgvXiwMXn1UJbH9mZfdXNRNp4KV8lLDB-7Z7BK5UC587heOYc1AJ-4PynV0Mt-V2_FcdD0MRyU_6uJz11QsSrOCU0DoAnDUfJhC3qUayCqIcHORSSsJwirqLiqS8ETAoSwnigx5NngLu_zQXzAkCudD6FmCHSQS_OMtJvz-5KPPRr5gH7fOvIagptrsospSW7YZxThI_mxX4g3_3TIyfpKByv1UudtgLQLswhMlt8W',
    activities: [
      { time: '10:00 AM', title: '화웨이 플래그십 스토어', duration: '1시간', description: '난징동루에서 최신 스마트 기기와 혁신적인 미래 기술을 직접 체험해보세요.', category: 'Shopping', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAtwqnACITiiJwVolYyEkWwumB4yHbYihtnK_IwRHp5qOlPjneAK3ngyhT3mEh2zyi2NcPtZTyBChDP16PnUKe4W5mtYZkEZ7DX2aKC18iny0uegSu4VBlWmzmYXPB-nVjM3Y691z4Pp3BkfN6-m-Yido6ijXMTQUnnI2PlOVdLoLInMuj9Ky6uEDs11ZOyfBsBK5eYTQw7DypCVokitduCaN7y7e_rXVAgGDdQIizXUu1feNndytKPhmYj8Im43zSs0gxqPjKi4qL' },
      { time: '11:30 AM', title: '스타벅스 리저브 로스터리', duration: '1.5시간', description: '세계 최대 규모의 몰입형 커피 원더랜드에서 특별한 커피 경험을 즐기세요.', category: 'Food', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd5Bh-ILYV5GUBqwVU55yspyzmfDpkqK6dTsoVT3Mxipj85tv14yhwS0b3Lz_LhoWXsiX59qgDVTHf9Vghp6YC71Q46XxyrQaMAsH-mIv61ZJBKa0Z8AkAKiNCq71DW-5i3rAVsTEbKUHKuqZrJcNIUf7ctFcjZDOq3_GiR-OdSXKGkHs9Sw2QTy9y05-oDXvQ3h4nYwbO6vrVqCYs5sH5vDWdRYnLybt0QiWWXB57PJVUWnnLJ3rx4gk6WFUUB5nwVrM4gLNL0rua' },
      { time: '02:00 PM', title: '상하이 도시계획 전시관', duration: '2시간', description: '상하이의 과거, 현재, 미래를 아우르는 거대한 도시 모형을 관람하세요.', category: 'Museum', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrt-afn5_vtNY0tnPCk8A5Z-XE7dP2qYxvqt3BDITrkca7ieHkQh4zJaBWuWU8r3qa04Vo-umzr7-OklSzdgRt51-6ZRLeaBkkSdWLNJHwZHEA9klm5aKojjw-6FL9Z0lWeVtCv-2SrtkfwtDmbY1vRGAcynMW32T6_JeAysmAD90jrfsNOByJMScBW8gsovoaFAHYr2GGaqRSoblfXpV85653_tRMSmza5IcAc_Nawsaic4AoacW0D6diNq0WHxYjjuGwqKa8Wm3S' }
    ]
  },
  {
    id: 5,
    title: '아쉬움을 달래는 마지막 여정',
    theme: '문화 예술과 작별 인사',
    description: '마지막까지 상하이의 매력을 가득 담아 출국을 준비합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHDDm_6hPzEZQMO3ztHJ4kVMKzvm1JaryJiBtticvwMspgjJVlVhy-NuOZMjUwH-B0F8doGm6infeDNCuPurqD5l-177tiWUVprFC44_fdw0cIhdt4wmwzf8viloJh9Q5qrm8hLz2lE5v8yI461utfSmWtD4AAAIUdDPt5FL5jygMy7ZdpMR7c5t6AxllVgin787DAwzRXJ84kd-nRalf-RLK59_tsgY6gY_c7iIkw4wj4sQV4Q-ZwT3Jdpi8gZq94Hrt6udNRtgCb',
    activities: [
      { time: '09:00 AM', title: '상하이 박물관', duration: '3시간', description: '중국 고대 청동기, 도자기 등 국보급 문화재를 소장한 세계적인 박물관.', category: 'Museum', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6Y1U_uoV-EIWKevJr-_VySNAcMTToWjr4xqmuW5cG_NSSZrK_MbN23pDYpq3hByrBltFjhfKRsEpsTV5rf1iFkX8zLDrMOyZ3VEKWpmKXJ9vmhxwSOGmdtcMKPdJVqPot03s18CDIMQ0bhCoELaUqZcjydSOMNJNBXn_qpCkzWxdP6c99p58ZNTJ8Py1eDhgfFXYegp4dILLfwV7UmBmvTvDYkMZBBuQOlA5H6adGXpuJUSi6kBx2exXuv960Yw0RbqPPuZZLfzcO' },
      { time: '13:30 PM', title: '공항 이동 (자기부상열차)', duration: '1시간', description: '최고 시속 430km/h로 푸동 공항으로 이동.', category: 'Transport', highlight: true },
      { time: '17:30 PM', title: '인천행 비행기 탑승 (KE898)', duration: '2시간', description: '즐거웠던 상하이 여행을 마무리하고 귀국합니다.', category: 'Transport' }
    ]
  }
];
