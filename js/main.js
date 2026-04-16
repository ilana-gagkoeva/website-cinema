import vCarousel from  "./components/v-carousel.js"
import vCarouselSlide from "./components/v-carousel-slide.js"
import vProduct  from "./components/v-product.js"
import vCart  from "./components/v-cart.js"

const App = {
    components: {
        vCarousel,
        vCarouselSlide,
        vProduct,
        vCart
    },
    data() {
        return {
            currentPage: 'home',
            users: [
                { email: 'max@gmail.ru', password: 'max123', name: 'maxim', surname: 'slanov', isAuth: false, isAdmin: true },
            ],
            currentUser: null,
            formEmail: null,
            formPassword: null,
            formName: null,
            formSurName: null,
            products: [
                {name:'Диктатор', image: 'image (1).jpg', id: 0, price: 1212, type: 'Комедия', popular: 1213, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2012-06-14'},
                {name:'Дрянные девчонки', image: 'image (2).jpg', id: 1, price: 112, type: 'Комедия', popular: 21, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2004-08-04'},
                {name:'Голодные игры', image: 'image (3).jpg', id: 2, price: 1222, type: 'Фантастика', popular: 1221, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2022-08-24'},
                {name:'Гарри Поттер', image: 'image (4).jpg', id: 3, price: 1662, type: 'Фантастика', popular: 11, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2022-04-24'},
                {name:'Бизнес предложение', image: 'image (5).jpg', id: 4, price: 12, type: 'Приключения', popular: 1211, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2002-03-24'},
                {name:'Приморская деревня Чачача', image: 'image (6).jpg', id: 5, price: 1712, type: 'Приключения', popular: 121, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2022-03-23'},
                {name:'Фильм 2', image: 'image (7).jpg', id: 6, price: 1712, type: 'Приключения', popular: 1221, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2020-06-22'},
                {name:'Приморская деревня Чачача 2', image: 'image (8).jpg', id: 7, price: 512, type: 'Комедия', popular: 1241, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2022-06-24'},
                {name:'Приморская деревня Чачача 3', image: 'image (9).jpg', id: 8, price: 7712, type: 'Фантастика', popular: 1261, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2011-06-24'},
                {name:'Приморская деревня Чачача 4', image: 'image (10).jpg', id: 9, price: 9712, type: 'Комедия', popular: 1281, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2013-06-24'},
                {name:'Приморская деревня Чачача 5', image: 'image (11).jpg', id: 10, price: 1812, type: 'Приключения', popular: 91, max: 10, count: 1, desc: 'Краткое описание фильма', date: '2000-06-24'},
            ],
            cart: [],
            // выбранный тип сортировки
            sortType: 'цене',
            // выбранная категория
            filterType: 'Все',
            // отображение блока с сортировкой
            isSortMenuEnable: false,
            visibleSlide: 0,
            direction: 'left',
            currentProduct: null,
            errors: [],
            zakaz: []
        }

    },
    methods: {
        addUser() {
            const newUser = {
                email: this.formEmail,
                password: this.formPassword,
                name: this.formName,
                surname: this.formSurName,
                isAuth: true,
                isAdmin: false
            }
            const index = this.users.findIndex(element => element.email === newUser.email && element.password === newUser.password)
            if (!this.formEmail && !this.formPassword) {
                this.errors.push('Нужно заполнить поля')
             }
           
            else if (!this.formPassword) {
                this.errors.push('need to enter password')
            }
            else if (!this.formEmail) {
                this.errors.push('need to enter email')
            }
            else if (!(index === -1)) {
                this.errors.push('you already registered')
            }
            else if (!this.validateEmail(this.formEmail)) {
                this.errors.push('wrong email fromat')
            }
            
            else if (!this.errors.length) {
                this.users.push(newUser)
                this.currentUser = newUser
                this.formEmail = ''
                this.formName = ''
                this.formPassword = ''
                this.formSurName = ''
                this.currentPage = 'home'

            }


        },
        removeErr() {
            this.errors = []
        },
        removeUser() {
            // const index = this.users.findIndex(element => element.email === this.currentUser.email && element.password === this.currentUser.password)
            // if (!(index === -1)) {
            //     // this.users.splice(index)
                this.currentUser = null
                this.currentPage = 'home'

            // }

        },
        oform() {
            this.zakaz.push(...this.cart)
            this.cart = []
        },
        validateEmail(email) {
            var re = /\S+@\S+\.\S+/;
            return re.test(email);
        },
        loginUser() {
            const newUser = {
                email: this.formEmail,
                password: this.formPassword,
                isAuth: false
            }
            const index = this.users.findIndex(element => element.email === newUser.email && element.password === newUser.password)
        
             if (!this.formEmail && !this.formPassword) {
                this.errors.push('Нужно заполнить поля')
             }
            else if (!this.formEmail) {
                this.errors.push('need to enter email')
            }
            else if (!this.formPassword) {
                this.errors.push('need to enter password')
            }
            else if (!this.validateEmail(this.formEmail)) {
                this.errors.push('wrong email fromat')
            }
           
            else if (index === -1) {
                this.errors.push('this user not found')

            }
            else if (!this.errors.length) {
            
            
                this.currentUser = this.users[index]
                 
                this.formEmail = ''
                this.formName = ''
                this.formPassword = ''
                this.formSurName = ''
                this.currentPage = 'home'
            }

        },
      
        detail(product) {
            this.currentPage = 'detail'
            this.currentProduct = product


        },
        next() {
            if (this.visibleSlide >= 4)
            {
                this.visibleSlide = 0
                console.log(this.visibleSlide)

            }
            else {
                this.visibleSlide++
                console.log(this.visibleSlide)
            }
            this.direction = 'left'
        },
        prev() {
            if (this.visibleSlide <= 0)
            {
                this.visibleSlide = 4
                console.log(this.visibleSlide)

            }
            else {
                this.visibleSlide--
                console.log(this.visibleSlide)

            }
            this.direction = 'right'
        },
        addToCart(product) {
            // постоянная переменная индекс в которой с помощью метода findIndex проверяем добавлен ли уже 
            // элемент в корзину. если такого элемента нет, метод вернет -1
            const index = this.cart.findIndex(el => el.id === product.id)
            if (index === -1) {
              // если элемент еще не был добавлен, добавляем его в корзину
              this.cart.push(product)
              let notif = document.querySelector('.notification')
              notif.style.display = "block"
            }
            else {
              // иначе, увеличиваем количество
              this.cart[index].count++
              let notif = document.querySelector('.notification')
              notif.style.display = "block"
            }
           

     
      
          },
          close() {
            let notif = document.querySelector('.notification')
            notif.style.display = "none"
        }
        ,
        close2() {
            let notif2 = document.querySelector('.notification2')
            notif2.style.display = "none"
            this.currentPage = 'home'

        },
          // удаление из корзины по айди
          removeFromCart(id) {
            // функция фильтр удаляет элементы не соответствующие условию
            this.cart = this.cart.filter(e => e.id !== id)
          }
          ,
           // функция для сортировки 
    filter() {
        let output = this.products;
        // если выбрали какую-то категорию (не все) фильтруем наш массив по данному полю
        if (this.filterType != 'Все') output = output.filter(item => this.filterType === item.type);
        // если сортировка по цене, с помощью метода sort фильтруем по полю price. метод сорт циклом проходится по массиву, в переменную а записывает один элемент, а в б следующий за ним. возвращает положительное, отрицательное число или ноль. затем располагает элементы относительно нуля. -2 -1 0 1 2 примерно так. за счет этого и происходит сортировка по величине
        if (this.sortType === 'цене') output = output.sort((a, b) => b.price - a.price);
        else if (this.sortType === 'популярности') output = output.sort((a, b) => b.popular - a.popular);
        else if (this.sortType === 'названию') output = output.sort((a, b) => a.name > b.name ? 1 : -1);
        return output;
      }

    },
    computed: {
        filteredList() {
            return this.products.sort((a, b)=> Date.parse(a.date) > Date.parse(b.date) ? -1:1)

        },
        cartPrice() {
            return this.cart.reduce((total, el) => {
                return total + el.price * el.count
            }, 0)
        },
        isAuth() {
            if (!this.currentUser) {
                return false
            }
            else {
                return true
            }
        },
        isAdmin() {
            if (!this.currentUser.isAdmin) {
                console.log(this.currentUser);
                return false
            }
            else {
                return true
            }
        },
        hasErr() {
            return !!this.errors.length
        }

    }
}
Vue.createApp(App).mount('#app')