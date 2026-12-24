var content = new Vue({
    el: "#content",
    data: {
        windowWidth: window.innerWidth,
        // 工作經歷手風琴：記錄哪幾筆已展開（現職固定展開）
        expOpen: {},

        tab: [true, false],

        uiDesign: [
            {link:"https://apps.apple.com/tw/app/id1672219618",tit:"永豐金證券-大戶豐APP",img:"dawhoFeng.webp",website:"https://apps.apple.com/tw/app/id1672219618",behance:""},
            {link:"https://apps.apple.com/tw/app/id6479990131",tit:"台北富邦銀行-Fubon+ 行動銀行APP",img:"fubonPlus.webp",website:"https://apps.apple.com/tw/app/id6479990131",behance:""},
            {
                link: `https://www.behance.net/gallery/207095973/APP-Light-version`,
                tit: `凱基證券下單APP Light version提案`,
                img: `lightKgiApp.webp`,
                website: ``,
                behance: `https://www.behance.net/gallery/207095973/APP-Light-version`,
            },
            {
                link: 'https://www.behance.net/gallery/204840059/-e()',
                tit: `凱基證券-e智慧改版(智慧下單介面)`,
                img: `eWisdom.webp`,
                website: '',
                behance: `https://www.behance.net/gallery/204840059/-e()`,
            },
            {
                link: `https://kevin262666.github.io/kgi/deliveryAcc/index.html`,
                tit: `凱基證券分戶帳專區改版`,
                img: `deliveryAcc.webp`,
                website: `https://kevin262666.github.io/kgi/deliveryAcc/index.html`,
                behance: `https://www.behance.net/gallery/207096491/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/etrade-remake/signIn.html`,
                tit: `EC國民e帳戶`,
                img: `etrade-remake.webp`,
                website: `https://kevin262666.github.io/franklin/etrade-remake/signIn.html`,
                behance: `https://www.behance.net/gallery/154738505/-e`,
            },
            {
                link: `https://www.behance.net/gallery/66637683/Settour-New-web-proposal`,
                tit: `東南旅遊新EC提案`,
                img: `settourProposal.webp`,
                website: ``,
                behance: `https://www.behance.net/gallery/66637683/Settour-New-web-proposal`,
            },
            {
                link: `https://kevin262666.github.io/ftft/onlineAccountOpen/`,
                tit: `富蘭克林華美投信-線上開戶`,
                img: `ftOnlineAccountOpen.webp`,
                website: `https://kevin262666.github.io/ftft/onlineAccountOpen/`,
                behance: `https://www.behance.net/gallery/70426239/Franklin-Q4-`,
            },
            {
                link: `https://kevin262666.github.io/soho/zimedia/`,
                tit: `字媒體Zimedia`,
                img: `zimedia.webp`,
                website: `https://kevin262666.github.io/soho/zimedia/`,
                behance: `https://www.behance.net/gallery/66293219/Zimedia`,
            },
        ],

        marketing: [
            {
                link: `https://kevin262666.github.io/franklin/C2018_10_Q4_1641/`,
                tit: `多空策略基金`,
                img: `C2018_10_Q4_1641.webp`,
                website: `https://kevin262666.github.io/franklin/C2018_10_Q4_1641/`,
                behance: `https://www.behance.net/gallery/71122151/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/ftft/C2018_11_raiders/`,
                tit: `中國市場 研習攻略`,
                img: `C2018_11_raiders.webp`,
                website: `https://kevin262666.github.io/ftft/C2018_11_raiders/`,
                behance: `https://www.behance.net/gallery/72027353/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2018_11_thanksgiving/`,
                tit: `寵愛粉絲感恩節特別企劃`,
                img: `C2018_11_thanksgiving.webp`,
                website: `https://kevin262666.github.io/franklin/C2018_11_thanksgiving/`,
                behance: ``,
            },
            {
                link: `https://kevin262666.github.io/franklin/signup/`,
                tit: `網銀開戶推展`,
                img: `signup.webp`,
                website: `https://kevin262666.github.io/franklin/signup/`,
                behance: `https://www.behance.net/gallery/97750835/_`,
            },

            {
                link: `https://kevin262666.github.io/franklin/season-offers/`,
                tit: `2023年旗艦級基金活動網頁`,
                img: `season-offers.webp`,
                website: `https://kevin262666.github.io/franklin/season-offers/`,
                behance: `https://www.behance.net/gallery/160459325/-2023`,
            },
            {
                link: `https://kevin262666.github.io/franklin/girlpower/`,
                tit: `女力投資網頁`,
                img: `girlpower.webp`,
                website: `https://kevin262666.github.io/franklin/girlpower/`,
                behance: `https://www.behance.net/gallery/144075003/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/swift/`,
                tit: `投資策略SWIFT`,
                img: `swift.webp`,
                website: `https://kevin262666.github.io/franklin/swift/`,
                behance: `https://www.behance.net/gallery/141494551/-SWIFT`,
            },
            {
                link: `https://kevin262666.github.io/franklin/legg-mason/`,
                tit: `美盛官網`,
                img: `legg-mason.webp`,
                website: `https://kevin262666.github.io/franklin/legg-mason/`,
                behance: `https://www.behance.net/gallery/122477929/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/income-fund/`,
                tit: `投資攻略`,
                img: `income-fund.webp`,
                website: `https://kevin262666.github.io/franklin/income-fund/`,
                behance: `https://www.behance.net/gallery/121536213/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/newAIRobo/`,
                tit: `國民理財機器人`,
                img: `newAIRobo.webp`,
                website: `https://kevin262666.github.io/franklin/newAIRobo/`,
                behance: `https://www.behance.net/gallery/100135119/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/strategic-income-fund/`,
                tit: `精選收益基金`,
                img: `strategic-income-fund.webp`,
                website: `https://kevin262666.github.io/franklin/strategic-income-fund/`,
                behance: `https://www.behance.net/gallery/87983549/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/rsp/`,
                tit: `投資定心丸`,
                img: `rsp.webp`,
                website: `https://kevin262666.github.io/franklin/rsp/`,
                behance: `https://www.behance.net/gallery/94175885/_`,
            },
            {
                link: `https://kevin262666.github.io/franklin/fund-award/`,
                tit: `2020基金獎`,
                img: `fund-award.webp`,
                website: `https://kevin262666.github.io/franklin/fund-award/`,
                behance: `https://www.behance.net/gallery/92251251/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/FT_Retire/survey.html`,
                tit: `退休後的第二人生`,
                img: `FT_Retire.webp`,
                website: `https://kevin262666.github.io/franklin/FT_Retire/survey.html`,
                behance: `https://www.behance.net/gallery/84670845/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2019_07_signup/`,
                tit: `網銀線上開戶`,
                img: `C2019_07_signup.webp`,
                website: `https://kevin262666.github.io/franklin/C2019_07_signup/`,
                behance: `https://www.behance.net/gallery/83086423/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2019_04_Q2/`,
                tit: `2019第二季活動-國民輕鬆省`,
                img: `C2019_04_Q2.webp`,
                website: `https://kevin262666.github.io/franklin/C2019_04_Q2/`,
                behance: `https://www.behance.net/gallery/78198361/Franklin-2019-Q2-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2019_01_howToChoose/`,
                tit: `不知如何選基金？`,
                img: `C2019_01_howToChoose.webp`,
                website: `https://kevin262666.github.io/franklin/C2019_01_howToChoose/`,
                behance: `https://www.behance.net/gallery/75487565/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2018_12_Q4_0799/`,
                tit: `美國機會基金`,
                img: `C2018_12_Q4_0799.webp`,
                website: `https://kevin262666.github.io/franklin/C2018_12_Q4_0799/`,
                behance: `https://www.behance.net/gallery/74828197/Franklin-`,
            },
            {
                link: `https://kevin262666.github.io/franklin/C2018_10_Q4/`,
                tit: `2018第四季活動-理財大補湯`,
                img: `C2018_10_Q4.webp`,
                website: `https://kevin262666.github.io/franklin/C2018_10_Q4/`,
                behance: `https://www.behance.net/gallery/70426239/Franklin-Q4-`,
            },
            {
                link: `https://kevin262666.github.io/ftft/180806-line/`,
                tit: `LINE週週答題搶好康`,
                img: `180806-line.webp`,
                website: `https://kevin262666.github.io/ftft/180806-line/`,
                behance: `https://www.behance.net/gallery/70426555/-LINE-`,
            }
        ],

        experience: [
            {tit:"體驗設計科科長(經理)",company:"永豐金證券 數位金融處 平台發展部",time:"2026/8~至今",jobList:"<ol><li>帶領體驗設計科，建立每週科會與看板式工作管理</li><li>負責大戶豐APP的體驗規劃與UI/UX設計</li><li>參與結構型商品的完整線上流程，涵蓋商品資訊、申購至帳務查詢</li><li>導入全AI設計作業模式，以程式化方式產出可操作的原型</li><li>更新設計作業模式，將舊有做法轉換為與業界接軌的流程，包含繪圖工具由Sketch移轉至Figma</li><li>規劃設計與專案管理的職能分工</li><li>制定網頁設計規範，供外部廠商依循</li><li>每月為永豐金控設計卓越中心月刊撰稿，並向設計團隊與跨部門分享AI與UX實務</li></ol>"},{tit:"副理",company:"台北富邦商業銀行股份有限公司",time:"2025/3~2026/7 1年5個月",jobList:"<ol><li>負責Fubon+行動銀行APP的UI/UX設計</li><li>負責行動銀行投資總覽改版的設計規劃，參與由外部UX顧問主導的跨業務與基金產品單位利害關係人訪談，並與顧問協作完成競品分析</li><li>全產線整併，並維護設計系統與設計主檔案</li><li>撰寫國際設計獎項報獎資料，協助呈現產品亮點；Fubon+其後獲2026金點設計獎標章</li><li>參與全行轉介平台專案，與廠商溝通需求，逐階段檢視設計品質，並向高層提報進度</li></ol>"},
            {
                tit: `設計小組組長(副理)`,
                company: `凱基證券`,
                time: `2023/5~2025/2 1年10個月`,
                jobList: `<ol><li>帶領設計小組，負責工作分派與進度追蹤</li><li>證券APP改版與資產總覽設計</li><li>e智慧(智慧下單介面)與分戶帳專區改版</li><li>開始將AI工具導入設計作業</li><li>跨部門需求溝通</li><li>行銷網頁製作</li></ol>`,
            },
            {
                tit: `負責人`,
                company: `卡普登設計工作室(自營)`,
                time: `2019/7~2023/7 4年1個月`,
                jobList: `<ol><li>YONA寵物凍乾：從零驗證寵物食品MVP，包辦品牌與包裝設計、電商上架與廣告投放</li><li>承接網站設計與切版案</li></ol>`,
            },
            {
                tit: `資深網頁設計師(襄理)`,
                company: `富蘭克林證券投資顧問股份有限公司(吉富集團)`,
                time: `2019/8~2023/4`,
                jobList: `<ol>
                            <li>
                                國民e帳戶改版 + 投顧、投信線上開戶改版 + 壽險專區改版
                                <ul class="tagList">
                                    <li>
                                        制定Web UI Guideline
                                    </li>
                                    <li>
                                        介面與互動設計
                                    </li>
                                    <li>
                                        Mockup(XD) / prototype製作(html、scss、vue)
                                    </li>
                                    <li>
                                        跨部門需求溝通
                                    </li>
                                    <li>
                                        介面優化調整
                                    </li>
                                </ul>
                            </li>
                            <li>
                                新版官網改版
                                <ul class="tagList">
                                    <li>
                                        切版(html、scss、vue)
                                    </li>
                                    <li>
                                        跨部門需求溝通
                                    </li>
                                    <li>
                                        介面優化調整
                                    </li>
                                </ul>
                            </li>
                            <li>
                                行銷活動網站設計切版
                            </li>
                            <li>
                                行銷宣傳物製作
                                <ul class="tagList">
                                    <li>
                                        EDM
                                    </li>
                                    <li>
                                        Banner
                                    </li>
                                    <li>
                                        DM
                                    </li>
                                </ul>
                            </li>
                            <li>
                                舊版網站異動需求
                            </li>
                            <li>
                                APP介面優化(XD繪製)
                            </li>
                            <li>
                                新進員工訓練
                            </li>
                            <li>
                                工作分派及進度追蹤
                            </li>
                        </ol>`,
            },
            {
                tit: `資深網頁設計師`,
                company: `吉立富資訊管理股份有限公司(吉富集團)`,
                time: `2018/7~2019/8 1年2個月`,
                jobList: `<ul class="tagList">
                                <li>
                                    行銷活動網站設計、切版
                                </li>
                                <li>
                                    行銷活動物製作(EDM/Banner/DM)
                                </li>
                                <li>
                                    舊版網站異動需求
                                </li>
                            </ul>`,
            },
            {
                tit: `資深網頁設計師`,
                company: `東南旅行社`,
                time: `2017/2~2018/6 1年5個月`,
                jobList: `<ol>
                            <li>
                                EC網站改版
                                <ul class="tagList">
                                    <li>
                                        制定Web UI Guideline
                                    </li>
                                    <li>
                                        介面與互動設計
                                    </li>
                                    <li>
                                        Mockup(Sketch) / prototype製作(html、scss、jq)
                                    </li>
                                    <li>
                                        code review
                                    </li>
                                    <li>
                                        跨部門需求溝通
                                    </li>
                                    <li>
                                        介面優化調整
                                    </li>
                                </ul>
                            </li>
                            <li>
                                行銷活動網站設計切版
                            </li>
                            <li>
                                行銷宣傳物製作
                                <ul class="tagList">
                                    <li>
                                        EDM
                                    </li>
                                    <li>
                                        Banner
                                    </li>
                                    <li>
                                        DM
                                    </li>
                                </ul>
                            </li>
                            <li>
                                舊版網站異動需求
                            </li>
                        </ol>`,
            },
            {
                tit: `網頁設計師`,
                company: `創世紀資訊股份有限公司`,
                time: `2013/7~2017/2 3年8個月`,
                jobList: `<ol class="tagList">
                            <li>
                                了解客戶需求，規劃並設計網站UI
                            </li>
                            <li>
                                網站前端切版
                            </li>
                            <li>
                                DM文宣設計
                            </li>
                            <li>
                                網站快速套版方案企劃、建置、執行
                            </li>
                            <li>
                                協助公司自營購物平台行銷資料設計
                            </li>
                            <li>
                                新進設計師培訓
                            </li>
                        </ol>`,
            },
        ],
    },
    mounted() {
        this.signature();
        this.showTarget();
        this.topBtn();
        this.parallax();

        window.addEventListener("resize", () => {
            this.windowWidth = window.innerWidth;
        });

        if (window.AOS) {
            AOS.init({ duration: 1000 });
        }
    },
    methods: {
        signature() {
            console.log(
                "%cMade by CaptainWei%c2023/01",
                "color: #fff; border-radius: 5px; background: #1a4f9c; padding: 2px 10px; font-weight: bold;",
                "color: #000; border-radius: 5px; background: #ffde00; padding: 2px 10px; margin: 0px 5px;"
            );
        },
        // 網址帶 ?openInfo=區塊id 時，載入後直接捲到該區塊
        showTarget() {
            const id = new URLSearchParams(location.search).get("openInfo");
            const target = id && document.getElementById(id);
            if (!target) return;
            setTimeout(() => {
                window.scrollTo(0, target.getBoundingClientRect().top + window.pageYOffset);
            }, 500);
        },
        // 捲動超過 100px 才顯示回頂端按鈕
        topBtn() {
            const btn = document.querySelector(".topBtn");
            if (!btn) return;
            const update = () => {
                const show = window.pageYOffset > 100;
                btn.style.transform = show ? "matrix(1, 0, 0, 1, 0, 0)" : "matrix(1, 0, 0, 1, 0, 400)";
                btn.style.opacity = show ? 1 : 0;
            };
            window.addEventListener("scroll", update, { passive: true });
            window.addEventListener("resize", update);
            update();
        },
        // 工作經歷區塊的圖片視差
        parallax() {
            if (!window.ScrollMagic || !window.TweenMax) return;
            const tween = TweenMax.to(".experience-img-img img", 1, {
                top: -100,
                ease: Linear.easeNone,
            });
            new ScrollMagic.Scene({
                triggerElement: ".experience .itemTit",
                duration: 500,
            })
                .setTween(tween)
                .addTo(new ScrollMagic.Controller());
        },
        toggleExp(index) {
            this.$set(this.expOpen, index, !this.expOpen[index]);
            // 區塊高度改變後，讓進場動畫重新計算觸發位置
            this.$nextTick(() => window.AOS && AOS.refresh());
        },
        toggleTab(no) {
            this.tab = this.tab.map((_, index) => index === Number(no));
        },
    },
});
