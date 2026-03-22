// 灵韵值蒙层Mixin
const auraOverlayMixin = {
    data() {
        return {
            showAuraOverlay: false,
            auraOverlayTimeout: null
        };
    },
    methods: {
        // 显示灵韵值蒙层
        showAuraEffect() {
            this.showAuraOverlay = true;
            const overlay = document.getElementById('aura-overlay');
            if (overlay) {
                overlay.classList.add('aura-overlay-active');
            }

            // 清除之前的定时器
            if (this.auraOverlayTimeout) {
                clearTimeout(this.auraOverlayTimeout);
            }

            // 2秒后隐藏蒙层
            this.auraOverlayTimeout = setTimeout(() => {
                this.hideAuraEffect();
            }, 2000);
        },

        // 隐藏灵韵值蒙层
        hideAuraEffect() {
            this.showAuraOverlay = false;
            const overlay = document.getElementById('aura-overlay');
            if (overlay) {
                overlay.classList.remove('aura-overlay-active');
            }
        }
    },
    watch: {
        // 监听灵韵值变化，触发蒙层效果
        aura(newVal, oldVal) {
            console.log(`灵韵值变化：${oldVal} → ${newVal}`);
            
            // 灵韵值增加时显示效果
            if (newVal > oldVal) {
                this.showAuraEffect();
            }
            
            // 扩展：灵韵值低于阈值时提示
            if (newVal < 50) {
                alert('警告：灵韵值过低，建议补充！');
            }
        }
    },
    beforeUnmount() {
        // 组件销毁前清除定时器
        if (this.auraOverlayTimeout) {
            clearTimeout(this.auraOverlayTimeout);
        }
    }
};