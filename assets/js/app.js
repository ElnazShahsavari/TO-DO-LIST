// variable
let btn = document.querySelector('#btn')
let list = document.querySelector('.list')
let inp = document.querySelector('.inp')

// add button
btn.addEventListener('click', function () {
    let inpVal = inp.value

    // creat item in list
    let item = document.createElement('li')
    item.classList.add('my-text', 'my-border', 'my-bg2', 'p-4', 'rounded-3', 'm-3')
    item.textContent = inpVal
    list.append(item)

    // remove button
    let remo = document.createElement('button')
    let trash = document.createElement('i')
    remo.classList.add('h-100', 'me-3', 'px-3', 'py-2', 'my-text', 'my-border', 'rounded-3', 'my-bg')
    trash.classList.add('bi' , 'bi-trash')
    item.prepend(remo)
    remo.append(trash)

    // remove button
    remo.addEventListener('click', function () {
        item.remove()
    })

    // clean the value
    inp.value = ''
})

