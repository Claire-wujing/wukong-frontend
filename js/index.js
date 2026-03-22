// 1. 创建Vue应用实例
const { createApp } = Vue;
const app = createApp({
    // 2. 定义响应式数据
    data() {
        return {
            // 功能菜单数据
            menus: ['修行', '披挂', '行囊', '游记', '设置'],
            // 当前选中菜单索引（默认选中"修行"）
            activeMenuIndex: 0,
            // 资源数据（灵韵、灵光点）
            aura: 120, // 灵韵值
            reiki: 85, // 灵光点

            // 行囊数据（4.1.3）
            bags: [
                {
                    name: '用品',
                    icon: 'imgs/bag-icon-1.png',
                    goods: [
                        {
                            name: '缩地表符',
                            desc: '传送道具',
                            summary: '就地使个缩地法，解尸肉身，出了元神，在上一个土地庙还魂复生',
                            amount: 3,
                            image: 'imgs/goods-1.png'
                        },
                        {
                            name: '倍力丸',
                            desc: '攻杀丹药',
                            level: '上品',
                            summary: '服用后较长时间内，少许增加击率',
                            amount: 2,
                            image: 'imgs/goods-2.png'
                        },
                        {
                            name: '哥窑葫芦',
                            desc: '恢复丹药',
                            level: '仙品',
                            summary: '恢复效果减半，但饮酒后一定时间内增加攻击造成的伤害，适合追求高伤害输出的战斗场景',
                            amount: 5,
                            image: 'imgs/goods-3.png'
                        },
                        {
                            name: '斑点釉葫芦',
                            desc: '耐寒丹药',
                            level: '特品',
                            summary: '饮酒后一定时间内，寒冻不侵，并提升气力上限，适合寒冷环境或需要增加耐力的场合',
                            amount: 4,
                            image: 'imgs/goods-4.png'
                        },
                        {
                            name: '青瓷葫芦',
                            desc: '回血丹药',
                            level: '凡品',
                            summary: '恢复效果减半，但饮酒后基础回血葫芦，无特殊效果，可在申猴处消耗珞珈香藤升阶，提升饮酒次数与恢复效果一定时间内增加攻击造成的伤害，适合追求高伤害输出的战斗场景',
                            amount: 1,
                            image: 'imgs/goods-5.png'
                        }
                    ]
                },
                { name: '材料', icon: 'imgs/bag-icon-2.png',
                 goods: [
                    
                    { 
                        name: '金刚杵',
                        desc: '武器',
                        summary: '攻击力提升',
                        amount: 1,
                        image: 'imgs/armor-1.png'
                    },
                    { 
                        name: '罗汉头',
                        desc: '穿戴',
                        summary: '防御力提升',
                        amount: 1,
                        image: 'imgs/armor-3.png'
                    },
                    { 
                        name: '狼头头盔',
                        desc: '头盔',
                        summary: '防御力提升',
                        amount: 1,
                        image: 'imgs/armor-4.png'
                    },
                    { 
                        name: '锦斓袈裟',
                        desc: '胸甲',
                        summary: '防御力提升',
                        amount: 2,
                        image: 'imgs/armor-5.png'
                    },
                    { 
                        name: '云靴',
                        desc: '靴子',
                        summary: '提升奔跑速度',
                        amount: 1,
                        image: 'imgs/armor-7.png'
                    },
                    
                 ] },
                { name: '葫中物', icon: 'imgs/bag-icon-3.png', goods: [] },
                { name: '药材', icon: 'imgs/bag-icon-4.png', goods: [] },
                { name: '要紧事', icon: 'imgs/bag-icon-5.png', goods: [] }
            ],
            // 当前选中的行囊分类索引
            bagsIndex: 0,
            // 当前选中的物品索引
            activeGoodsIndex: -1,

            // 设置页面表单数据（4.1.5）
            settings: {
                quality: 'high',    // 画质等级：low/medium/high/ultra
                sound: 75,          // 音效音量：0-100
                fullscreen: true,   // 全屏模式：true/false
                sensitivity: 10     // 鼠标灵敏度：1-20
            },
            // 游记页面数据
            showTravelModal: false,
            activeTravelIndex: 0,
            travelDetails: [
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
            ]
        };
    },

    // 3. 计算属性（4.1.4：计算行囊物品总数）
    computed: {
        // 当前选中分类的物品列表
        currentBagGoods() {
            return this.bags[this.bagsIndex].goods || [];
        },

        // 当前选中的物品详情
        currentGoods() {
            const goodsList = this.currentBagGoods;
            return this.activeGoodsIndex >= 0 && this.activeGoodsIndex < goodsList.length
                ? goodsList[this.activeGoodsIndex]
                : null;
        },

        // 计算所有行囊物品总数（非空物品）
        totalGoodsCount() {
            let count = 0;
            this.bags.forEach(bag => {
                bag.goods.forEach(goods => {
                    count += goods.amount > 0 ? goods.amount : 0;
                });
            });
            return count;
        }
    },

    // 4. 方法（事件响应、数据处理）
    methods: {
        // 4.1.2：菜单鼠标移入事件（切换选中菜单）
        menuEnter(index) {
            this.activeMenuIndex = index;
        },

        // 4.1.6：菜单点击事件（可扩展：如保存当前页面状态）
        menuClick(index) {
            console.log(`选中菜单：${this.menus[index]}`);
            // 扩展：如切换到行囊时默认选中第一个分类
            if (index === 2 && this.bagsIndex !== 0) {
                this.bagsIndex = 0;
                this.activeGoodsIndex = -1;
            }
        },

        // 处理AD键导航逻辑
        handleNavigation(key) {
            const menuCount = this.menus.length;
            if (key === 'a' || key === 'ArrowLeft') {
                // 左移：循环到最后一个菜单
                this.activeMenuIndex = (this.activeMenuIndex - 1 + menuCount) % menuCount;
                this.menuClick(this.activeMenuIndex); // 触发点击事件同步状态
            } else if (key === 'd' || key === 'ArrowRight') {
                // 右移：循环到第一个菜单
                this.activeMenuIndex = (this.activeMenuIndex + 1) % menuCount;
                this.menuClick(this.activeMenuIndex); // 触发点击事件同步状态
            }
        },

        // 4.1.3：行囊分类点击事件（切换物品分类）
        onClickBagType(index) {
            this.bagsIndex = index;
            this.activeGoodsIndex = -1; // 切换分类时清空选中物品
        },

        // 4.1.3：物品鼠标移入事件（显示物品详情）
        onBagGoodsEnter(index) {
            this.activeGoodsIndex = index;
        },

        // 4.1.3：物品点击事件（可扩展：如使用物品）
        onBagGoodsClick(goods) {
            if (goods.amount > 0) {
                alert(`使用物品：${goods.name}`);
                // 扩展：使用物品后减少数量
                // goods.amount--;
            } else {
                alert(`物品【${goods.name}】数量不足`);
            }
        },

        // 4.1.5：音效音量更新（可扩展：实时调整音效）
        updateSound() {
            console.log(`当前音效音量：${this.settings.sound}%`);
            // 扩展：调用音频API调整音量
        },

        // 4.1.5：保存设置（模拟保存逻辑）
        saveSettings() {
            alert('设置保存成功！');
            console.log('当前设置：', this.settings);
            // 扩展：可通过Axios发送请求保存到后端
        },

        // 4.1.3：计算空白物品格数量（补全12个格子）
        getEmptyGoodsSlots() {
            const currentCount = this.currentBagGoods.length;
            const totalSlots = 12; // 行囊最大格子数
            return currentCount < totalSlots 
                ? Array.from({ length: totalSlots - currentCount }) 
                : [];
        },
        // 打开游记详情模态框
    openTravelDetail(index) {
        this.activeTravelIndex = index;
        this.showTravelModal = true;
        // 防止背景滚动
        document.body.style.overflow = 'hidden';
    },
    
    // 关闭游记详情模态框
    closeTravelModal() {
        this.showTravelModal = false;
        // 恢复背景滚动
        document.body.style.overflow = 'auto';
    }
    },

    // 5. 监听数据变化（4.1.4：监听灵韵/灵光点变化）
    watch: {
        // 监听灵韵值变化
        aura(newVal, oldVal) {
            console.log(`灵韵值变化：${oldVal} → ${newVal}`);
            // 扩展：灵韵值低于阈值时提示
            if (newVal < 50) {
                alert('警告：灵韵值过低，建议补充！');
            }
        },

        // 监听灵光点变化
        reiki(newVal, oldVal) {
            console.log(`灵光点变化：${oldVal} → ${newVal}`);
        }
    },

    // 新增：挂载时绑定键盘事件
    mounted() {
        // 监听全局键盘按下事件
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            // 仅响应A、D键和左右箭头键，避免影响输入框等元素
            if (['a', 'd', 'arrowleft', 'arrowright'].includes(key)) {
                e.preventDefault(); // 阻止默认行为（如页面滚动）
                this.handleNavigation(key);
            }
        });
    }
});

// 6. 挂载Vue应用到根节点
app.mount('#root');