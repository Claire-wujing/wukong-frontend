// 游记组合式API
const useTravel = () => {
    const travelDetails = [
        {
            title: "影神圖",
            images: [
                {
                    src: "imgs/travel-1.png",
                    title: "影神圖全景",
                    desc: "记录了黑神话悟空中各种妖怪和神仙的图鉴，是游戏中重要的收集要素。"
                },
                {
                    src: "imgs/travel-s1-01.png",
                    title: "妖怪图鉴",
                    desc: "详细描绘了各种妖怪的形态特征和能力介绍。"
                },
                {
                    src: "imgs/travel-s1-02.png",
                    title: "神仙画像",
                    desc: "展现了天庭众神仙的威严形象和背景故事。"
                },
                {
                    src: "imgs/travel-s1-03.png",
                    title: "神仙图鉴",
                    desc: "详细描绘了天庭神仙的形态特征和能力介绍。"
                },
                {
                    src: "imgs/travel-s1-04.png",
                    title: "神仙图鉴",
                    desc: "详细描绘了天庭神仙的形态特征和能力介绍。"
                }
            ]
        },
        {
            title: "水帘洞",
            images: [
                {
                    src: "imgs/travel-2.png",
                    title: "水帘洞入口",
                    desc: "花果山水帘洞，孙悟空的故居，洞口瀑布飞流直下。"
                }
            ]
        },
        {
            title: "烛台",
            images: [
                {
                    src: "imgs/travel-3.png",
                    title: "古老烛台",
                    desc: "古代寺庙中使用的精美烛台，见证了无数历史时刻。"
                }
            ]
        }
    ];

    const showTravelModal = Vue.ref(false);
    const activeTravelIndex = Vue.ref(0);

    const openTravelDetail = (index) => {
        activeTravelIndex.value = index;
        showTravelModal.value = true;
        document.body.style.overflow = 'hidden';
    };

    const closeTravelModal = () => {
        showTravelModal.value = false;
        document.body.style.overflow = 'auto';
    };

    return {
        travelDetails,
        showTravelModal,
        activeTravelIndex,
        openTravelDetail,
        closeTravelModal
    };
};