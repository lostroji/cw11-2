const BASE_URL = "https://books-api.y55.ir"

const ul = document.getElementById("ul")
const titleInput = document.getElementById("title-input")
const capacityInput = document.getElementById("capacity-input")
const form = document.getElementById("form")
const submitBtn = document.getElementById("submit-btn")
let targetId = null


async function getRooms() {

    try {
        const response = await fetch(BASE_URL + "/api/rooms")

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }

        const data = await response.json()

        return data.items

    } catch (error) {
        console.log(error)
    }
}


async function renderList() {


    const dataSet = await getRooms()
    ul.replaceChildren()

    dataSet.forEach(item => {
        const li = document.createElement("li")
        li.className = "li-style"
        li.dataset.id = item.id

        const editBtn = document.createElement("button")
        editBtn.innerText = "ویرایش"
        editBtn.className = "btn btn-edit"
        editBtn.dataset.action = "edit"

        const deleteBtn = document.createElement("button")
        deleteBtn.innerText = "حذف"
        deleteBtn.className = "btn btn-delete"
        deleteBtn.dataset.action = "delete"


        const btnDiv = document.createElement("div")
        btnDiv.className = "btn-div"
        btnDiv.append(editBtn, deleteBtn)

        const titleP = document.createElement("p")
        titleP.innerText = item.title
        const capacityP = document.createElement("p")
        capacityP.innerText = item.capacity
        const idSpan = document.createElement("span")
        idSpan.innerText = item.id

        li.append(idSpan, titleP, capacityP, btnDiv)
        ul.append(li)
    })
}



async function postRooms(title, capacity) {

    try {
        const response = await fetch(BASE_URL + "/api/rooms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title,
                capacity: capacity
            })
        })

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }


    } catch (error) {
        console.log(error)
    }
}
async function putRooms(title, capacity, id) {

    try {
        const response = await fetch(BASE_URL + "/api/rooms/" + targetId, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title,
                capacity: capacity,
                id: targetId
            })
        })

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }


    } catch (error) {
        console.log(error)
    }
}
async function deleteRoom(id) {

    try {
        const response = await fetch(BASE_URL + "/api/rooms/" + id, {
            method: "DELETE",
            // headers: { "Content-Type": "application/json" },
            
        })

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }


    } catch (error) {
        console.log(error)
    }

}




// Add Event Listeners 
// ####################################
// ###################################

form.addEventListener("submit", event => {
    if(submitBtn.dataset.action === "submit"){
        event.preventDefault()
        postRooms(titleInput.value, capacityInput.value).then( () => {
            titleInput.value = ""
            capacityInput.value = null
            renderList()
        })
    }
    else if(submitBtn.dataset.action === "edit"){
        event.preventDefault()
        putRooms(titleInput.value, capacityInput.value, targetId).then( () => {
            titleInput.value = ""
            capacityInput.value = null
            renderList()
            targetId = null
            submitBtn.dataset.action = "submit"
            submitBtn.textContent = "ثبت"
        })
    }
    else{
        throw new Error("Submit Button Error: illegal action")
    }
})

ul.addEventListener("click", event => {
    if(!(event.target instanceof Element)) return;

    const btn = event.target.closest("button")
    
    if(!btn || !ul.contains(btn)) return;

    const li = btn.closest("li")
    const id  = li.dataset.id
    console.log(id)

    if(btn.dataset.action === "delete"){
        deleteRoom(id)
        renderList()
    }

    if(btn.dataset.action === "edit"){

        // putRooms(title, capacity, id)
        submitBtn.textContent = "ویرایش"
        submitBtn.dataset.action = "edit"
        titleInput.value = li.children[1].innerText
        capacityInput.value = li.children[2].innerText
        targetId = id
        
    }

})

renderList()

// postRooms("blah", 3)
