



function createCard(student) {

    const card = document.createElement("div");
    card.className = "id-card";
card.innerHTML = `
<div class="card-top">
    <h2>GHSS NILAMBUR</h2>

    <div class="photo-box">
        <img src="${student.photo || 'profile.png'}" alt="Photo">
    </div>
</div>

<div class="card-body">

    <div class="field">
        <label>Name</label>
        <input type="text" value="${student.name}" disabled>
    </div>

    <div class="field">
        <label>Class</label>
        <input type="text" value="${student.class}" disabled>
    </div>

    <div class="field">
        <label>Roll No</label>
        <input type="text" value="${student.rollno}" disabled>
    </div>

    <div class="field">
        <label>Phone</label>
        <input type="text" value="${student.phone}" disabled>
    </div>

    <div class="buttons">
        <button class="edit">EDIT</button>
        <button class="save">SAVE</button>
        <button class="delete">DELETE</button>
    </div>

</div>
`;

    const inputs = card.querySelectorAll("input");

    const editBtn = card.querySelector(".edit");
    const saveBtn = card.querySelector(".save");
    const deleteBtn = card.querySelector(".delete");

    editBtn.onclick = () => {
        inputs.forEach(input => input.disabled = false);
    };

    saveBtn.onclick = async () => {

        const studentData = {
            name: inputs[0].value,
            class: inputs[1].value,
            rollno: inputs[2].value,
            phone: inputs[3].value,
            photo: student.photo
        };

        const res = await fetch(`http://localhost:3000/students/${student._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });

        const result = await res.json();

        alert(result.message);

        inputs.forEach(input => input.disabled = true);
    };

    deleteBtn.onclick = async () => {

        if (!confirm("Delete this student?")) return;

        await fetch(`http://localhost:3000/students/${student._id}`, {
            method: "DELETE"
        });

        loadStudents();
    };

    container.appendChild(card);
}




const container = document.getElementById("cardContainer");

async function loadStudents() {
    try {
        const res = await fetch("http://localhost:3000/students");
        const students = await res.json();

        container.innerHTML = "";

        students.forEach(student => {
            createCard(student);
        });

    } catch (err) {
        console.log(err);
    }
}

loadStudents();