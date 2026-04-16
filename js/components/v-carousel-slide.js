export default {
    template: ` 
    <transition :name="direction">
    <div  class="carousel-slide">
<slot></slot>

</div>
</transition>
`
    ,
    props: {
        direction: String



    },

}