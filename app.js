const BASE_URL = "https://books-api.y55.ir"

const ul = document.getElementById("ul")
const titleInput = document.getElementById("title-input")
const capacityInput = document.getElementById("capacity-input")
const form = document.getElementById("form")
const submitBtn = document.getElementById("submit-btn")
const formDivBtn = document.getElementById("form-div-btn")

// let targetId = null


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
            headers: {"Content-Type": "application/json"},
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
        const response = await fetch(BASE_URL + "/api/rooms/" + id, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: title,
                capacity: Number(capacity),
                id: id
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
        })

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }


    } catch (error) {
        console.log(error)
    }
}

renderList().then()

// Add Event Listeners ####################################

form.addEventListener("submit", event => {

    event.preventDefault()
    postRooms(titleInput.value, capacityInput.value).then(() => {
        titleInput.value = ""
        capacityInput.value = null
        renderList().then()
    })

})


function clearFormData(saveBtn, cancelBtn) {
    saveBtn.replaceWith(submitBtn)
    cancelBtn.remove()
    titleInput.value = ""
    capacityInput.value = null
}

ul.addEventListener("click", async event => {
    if (!(event.target instanceof Element)) return;

    const btn = event.target.closest("button")

    if (!btn || !ul.contains(btn)) return;

    const li = btn.closest("li")
    const id = li.dataset.id
    console.log(id)

    if (btn.dataset.action === "delete") {
        await deleteRoom(id)
        await renderList()
    }

    if (btn.dataset.action === "edit") {

        const saveBtn = document.createElement("button")
        saveBtn.textContent = "تایید تغییرات"
        saveBtn.dataset.action = "save"
        saveBtn.className = "btn submit-btn"
        saveBtn.type = "button"

        titleInput.value = li.children[1].innerText
        capacityInput.value = li.children[2].innerText

        const cancelBtn = document.createElement("button")
        cancelBtn.className = "btn btn-delete"
        cancelBtn.innerText = "انصراف"
        cancelBtn.type = "button"

        submitBtn.replaceWith(saveBtn)
        formDivBtn.append(cancelBtn)

        // cancel the process
        cancelBtn.addEventListener("click", event => {
            clearFormData(saveBtn, cancelBtn)
        })

        // change the process
        saveBtn.addEventListener("click", async event => {
            await putRooms(titleInput.value, capacityInput.value, id)
            clearFormData(saveBtn, cancelBtn)
            await renderList()
        })
    }
})
