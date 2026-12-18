const BASE_URL = "https://books-api.y55.ir"

const ul = document.getElementById("ul")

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

    dataSet.forEach(item => {
        const li = document.createElement("li")
        li.className = "li-style"
        const editBtn = document.createElement("button")
        editBtn.innerText = "ویرایش"
        editBtn.className = "btn btn-edit"
        const deleteBtn = document.createElement("button")
        deleteBtn.innerText = "حذف"
        deleteBtn.className = "btn btn-delete"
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

renderList()

// postRooms("blah", 3)
