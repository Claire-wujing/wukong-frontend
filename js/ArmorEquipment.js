// 披挂装备组件
const ArmorEquipment = {
    template: `
        <div class="armor-container">
            <!-- 左侧：披挂装备展示 -->
            <div class="armor-equipment">
                <h3>装备列表</h3>
                <div class="equipment-grid">
                    <equipment-item 
                        v-for="(equip, index) in equipmentList" 
                        :key="index"
                        :equipment="equip"
                        :equipped="equippedItems.includes(equip.name)"
                        @toggle-equip="toggleEquipment"
                    ></equipment-item>
                </div>
            </div>

            <!-- 右侧：悟空图片和属性值 -->
            <div style="flex: 1.5; display: flex; gap: 20px;">
                <!-- 悟空图片 -->
                <div style="flex: 1;">
                    <img src="imgs/wukong.png" alt="悟空" style="width: 100%; max-width: 350px;">
                </div>

                <!-- 属性值 -->
                <div
                    style="flex: 1; color: #d8c8a8; font-size: 18px; display: flex; flex-direction: column; justify-content: center;">
                    <h3 class="detail-title"
                        style="color: #b5862e; font-size: 24px; margin-bottom: 20px; text-align: left;">属性值</h3>
                    <div style="text-align: left; line-height: 2;">
                        <p>生命值：<span style="color: #b5862e;">{{ stats.health }}</span></p>
                        <p>攻击力：<span style="color: #b5862e;">{{ stats.attack }}</span></p>
                        <p>防御力：<span style="color: #b5862e;">{{ stats.defense }}</span></p>
                        <p>灵力值：<span style="color: #b5862e;">{{ stats.magic }}</span></p>
                        <p>暴击率：<span style="color: #b5862e;">{{ stats.critical }}%</span></p>
                        <p>闪避率：<span style="color: #b5862e;">{{ stats.dodge }}%</span></p>
                    </div>
                </div>
            </div>
        </div>
    `,
    components: {
        EquipmentItem
    },
    data() {
        return {
            equipmentList: [
                {
                    name: '金刚杵',
                    rarity: '史诗',
                    image: 'imgs/armor-1.png',
                    stats: { attack: 15, health: 5 }
                },
                {
                    name: '罗汉头',
                    rarity: '凡品',
                    image: 'imgs/armor-3.png',
                    stats: { defense: 8, health: 10 }
                },
                {
                    name: '狼头头盔',
                    rarity: '上品',
                    image: 'imgs/armor-4.png',
                    stats: { defense: 12, critical: 5 }
                },
                {
                    name: '锦斓袈裟',
                    rarity: '神珍',
                    image: 'imgs/armor-5.png',
                    stats: { defense: 20, health: 15, magic: 10 }
                },
                {
                    name: '云靴',
                    rarity: '神珍',
                    image: 'imgs/armor-7.png',
                    stats: { dodge: 15, health: 8 }
                }
            ],
            equippedItems: [],
            baseStats: {
                health: '★★★★★',
                attack: '★★★★☆',
                defense: '★★★☆☆',
                magic: '★★★★★',
                critical: '★★★☆☆',
                dodge: '★★★★☆'
            }
        };
    },
    computed: {
        stats() {
            // 根据装备计算属性加成
            const equippedStats = this.equippedItems.reduce((acc, itemName) => {
                const equip = this.equipmentList.find(e => e.name === itemName);
                if (equip && equip.stats) {
                    Object.keys(equip.stats).forEach(stat => {
                        acc[stat] = (acc[stat] || 0) + equip.stats[stat];
                    });
                }
                return acc;
            }, {});

            // 应用加成到基础属性
            return {
                health: this.applyStatBonus(this.baseStats.health, equippedStats.health || 0),
                attack: this.applyStatBonus(this.baseStats.attack, equippedStats.attack || 0),
                defense: this.applyStatBonus(this.baseStats.defense, equippedStats.defense || 0),
                magic: this.applyStatBonus(this.baseStats.magic, equippedStats.magic || 0),
                critical: this.calculatePercentage(this.baseStats.critical, equippedStats.critical || 0),
                dodge: this.calculatePercentage(this.baseStats.dodge, equippedStats.dodge || 0)
            };
        }
    },
    methods: {
        toggleEquipment(equipment) {
            const index = this.equippedItems.indexOf(equipment.name);
            if (index > -1) {
                // 卸下装备
                this.equippedItems.splice(index, 1);
            } else {
                // 装备物品（限制同类型装备只能装备一个）
                const equipType = this.getEquipmentType(equipment.name);
                this.equippedItems = this.equippedItems.filter(item => 
                    this.getEquipmentType(item) !== equipType
                );
                this.equippedItems.push(equipment.name);
            }
        },
        getEquipmentType(itemName) {
            // 简单的装备类型判断
            if (itemName.includes('杵')) return 'weapon';
            if (itemName.includes('头')) return 'helmet';
            if (itemName.includes('袈裟')) return 'armor';
            if (itemName.includes('靴')) return 'boots';
            return 'other';
        },
        applyStatBonus(baseStat, bonus) {
            // 将星级转换为数值进行计算
            const starValue = (baseStat.match(/★/g) || []).length;
            const halfStar = baseStat.includes('☆') ? 0.5 : 0;
            const totalValue = starValue + halfStar + (bonus / 10);
            
            // 转换回星级显示
            const fullStars = Math.floor(totalValue);
            const hasHalfStar = totalValue % 1 >= 0.5;
            
            return '★'.repeat(fullStars) + (hasHalfStar ? '☆' : '');
        },
        calculatePercentage(baseStat, bonus) {
            const baseValue = (baseStat.match(/★/g) || []).length * 10;
            const totalValue = baseValue + bonus;
            return `${Math.min(totalValue, 100)}%`;
        }
    }
};