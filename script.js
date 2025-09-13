var popupoverlay = document.querySelector('.popupoverlay')
var popupbox = document.querySelector('.popupbox')
var addpopup = document.getElementById('add-popup')

addpopup.addEventListener('click', function(){
    popupoverlay.style.display = 'block'
    popupbox.style.display = 'block'
})

var cancel = document.getElementById('cancel')
cancel.addEventListener('click', function(event){
    event.preventDefault()
    popupoverlay.style.display = 'none'
    popupbox.style.display = 'none'
})

var container = document.querySelector('.container')
var title = document.getElementById('title')
var author = document.getElementById('author')
var description = document.getElementById('description')
var addbook = document.getElementById('add-book')

addbook.addEventListener('click', function(event){
    event.preventDefault()

    var div = document.createElement("div")
    div.setAttribute('class', 'boxcontainer')
    div.innerHTML = `<h2>${title.value}</h2>
            <h3>${author.value}</h3>
            <p>${description.value}</p>
            <button onclick='deletebook(event)'>Delete</button>`
    container.append(div)
    popupoverlay.style.display = 'none'
    popupbox.style.display = 'none'

})

function deletebook(event){
    event.target.parentElement.remove()
}