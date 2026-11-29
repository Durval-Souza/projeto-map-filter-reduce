const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonDiscount = document.querySelector(".button-discount")
const buttonTotalValue = document.querySelector(".total-value")
const buttonFilterVegan = document.querySelector(".filter-vegan")

let myLi = ''

function formatCurrency(value) {
    return newValue = value.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'BRL',
    })
}

function showAll(producstArray) {
    myLi = ''

    producstArray.forEach(product => {

        myLi += `
            <li>
                <img src=${product.src}>
                <p class="item-name">${product.name}</p>
                <p class="item-price"> ${formatCurrency(product.price)}</p>
            </li>
        `
    })

    list.innerHTML = myLi
}

function discount() {

    const discount = menuOptions.map( (product) => ({
        ...product,
        price: product.price * 0.9,
    }))
    
    showAll(discount)
}

function totalValue() {
    const totalValueCalculate = menuOptions.reduce((acc, product) => {
        return acc + product.price
    }, 0)

    list.innerHTML = `<li>
                <p class="item-price">A soma do valor de todos os produtos no cardápio é de: ${formatCurrency(totalValueCalculate)}</p>
                </li>`
}

function filterItens() {
    const veganItens = menuOptions.filter(product => product.vegan)
    showAll(veganItens)
}


buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonDiscount.addEventListener('click', discount)
buttonTotalValue.addEventListener('click', totalValue)
buttonFilterVegan.addEventListener('click', filterItens)

