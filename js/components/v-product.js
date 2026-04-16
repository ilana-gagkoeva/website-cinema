export default {
  template: `
  <div class="product__item" >
  <img :src="'./assets/media/images/' + product.image" >
  <span>{{product.name}}</span>
  <span>{{product.price}}</span>
  <div v-show="product.count >= product.max">Нет в наличии</div>
  
  <button @click="add(product)">добавить</button>
  <button @click="$emit('detail', product)" >Подробнее</button>
</div>
  
  `,
  props: {
    product: Object,

  },
  methods: {
    add(product) {
      this.$emit('add', {
        ...product,
  
      })
      product.count++
      console.log(product.max);
      console.log(product.count)
    }
  }
}

