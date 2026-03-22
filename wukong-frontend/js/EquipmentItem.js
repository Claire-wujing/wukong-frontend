// 装备项组件
const EquipmentItem = {
    template: `
        <div class="equipment-item-component" :class="{ equipped: isEquipped }" @click="toggleEquip">
            <img :src="equipment.image" :alt="equipment.name">
            <div style="color: #f0e6d2; font-size: 16px;">{{ equipment.name }}</div>
            <div style="color: #b5862e; font-size: 14px;">{{ equipment.rarity }}</div>
            <div style="color: #00ffcc; font-size: 12px; margin-top: 5px;">
                {{ isEquipped ? '已装备' : '点击装备' }}
            </div>
        </div>
    `,
    props: {
        equipment: {
            type: Object,
            required: true
        },
        equipped: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        isEquipped() {
            return this.equipped;
        }
    },
    methods: {
        toggleEquip() {
            this.$emit('toggle-equip', this.equipment);
        }
    }
};