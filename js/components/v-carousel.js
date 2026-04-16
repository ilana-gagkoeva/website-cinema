export default {
    template: `
<div class="carousel">
<slot></slot>
<button @click="next" class="next">
next

</button>
<button @click="prev" class="prev">

prev
</button>
</div>`,
    methods: {
        next() {
            this.$emit('next')
        },
        prev() {
            this.$emit('prev')
        }
    }

}