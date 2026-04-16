export default {
  template: `
  <slot></slot>
  <div class="cart__list" v-for="product in basket" :key="product.id"> 

 
  <div class="cart__item">
  <img :src="'./assets/media/images/' + product.image" >
    <span>
  {{product.name}}
    </span>
    <span>
{{product.price * product.count}}
    </span>
    <div class="cart-switcher">
  <button @click="product.count > 1? product.count--:product.count = 1">-</button>
  <p>{{product.count}}</p>
  <button @click="product.count++">+</button>
</div>
   
    <a href="" @click.prevent="$emit('remove', product.id)">удалить</a>
  </div>
</div>
  
  `,
  props: {
    basket: Array
  }

}